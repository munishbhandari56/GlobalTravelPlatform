"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { heroBackgroundRegions } from "@/data/hero-backgrounds";

const CROSSFADE_SECONDS = 1.2;

type PreparedSlide = {
  image: HTMLImageElement;
  brightness: number;
};

const preparedSlides = new Map<string, Promise<PreparedSlide>>();

function prepareSlide(imagePath: string) {
  const existing = preparedSlides.get(imagePath);
  if (existing) return existing;

  const preparation = new Promise<PreparedSlide>((resolve, reject) => {
    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => {
      let brightness = 0.5;

      try {
        const canvas = document.createElement("canvas");
        canvas.width = 24;
        canvas.height = 24;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (context) {
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
          let totalLuminance = 0;
          for (let index = 0; index < data.length; index += 4) {
            totalLuminance += (0.2126 * data[index] + 0.7152 * data[index + 1] + 0.0722 * data[index + 2]) / 255;
          }
          brightness = totalLuminance / (data.length / 4);
        }
      } catch {
        // Use the neutral overlay fallback if the browser cannot sample pixels.
      }

      resolve({ image, brightness });
    };
    image.onerror = () => reject(new Error(`Unable to load hero image: ${imagePath}`));
    image.src = imagePath;
  });

  preparedSlides.set(imagePath, preparation);
  preparation.catch(() => preparedSlides.delete(imagePath));
  return preparation;
}

function makeOverlay(slide: { overlayIntensity?: number }, brightness: number) {
  const automaticIntensity = Math.min(0.97, Math.max(0.9, 0.86 + brightness * 0.16));
  const leftIntensity = slide.overlayIntensity ?? automaticIntensity;
  const centerIntensity = Math.max(0.42, leftIntensity - 0.24);
  return `linear-gradient(90deg, rgb(7 27 45 / ${leftIntensity}) 0%, rgb(16 44 67 / ${centerIntensity}) 54%, rgb(16 44 67 / 0.12) 100%), linear-gradient(0deg, rgb(7 27 45 / 0.24) 0%, transparent 42%)`;
}

export function HeroBackgroundSlideshow({ regionCode = "himachal-pradesh" }: { regionCode?: string }) {
  const layerRefs = useRef<[HTMLDivElement | null, HTMLDivElement | null]>([null, null]);
  const activeLayer = useRef(0);
  const activeSlide = useRef(0);
  const hasInitialized = useRef(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [initialSlide] = useState(
    (heroBackgroundRegions[regionCode] ?? heroBackgroundRegions["himachal-pradesh"]).slides
      .filter((slide) => slide.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder)[0],
  );
  const initialBackground = initialSlide
    ? `linear-gradient(90deg, rgb(7 27 45 / 0.94) 0%, rgb(16 44 67 / 0.68) 54%, rgb(16 44 67 / 0.12) 100%), linear-gradient(0deg, rgb(7 27 45 / 0.24) 0%, transparent 42%), url("${initialSlide.imagePath}")`
    : undefined;

  useEffect(() => {
    const region = heroBackgroundRegions[regionCode] ?? heroBackgroundRegions["himachal-pradesh"];
    const slides = region.slides.filter((slide) => slide.isActive).sort((a, b) => a.displayOrder - b.displayOrder);
    const layers = layerRefs.current;
    if (!slides.length || !layers[0] || !layers[1]) return;
    const isDocumentVisible = () => document.visibilityState === "visible";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let timer: number | undefined;
    let isDisposed = false;

    const setLayerImage = (layer: HTMLDivElement, slideIndex: number, prepared: PreparedSlide) => {
      const slide = slides[slideIndex];
      layer.style.backgroundImage = `${makeOverlay(slide, prepared.brightness)}, url("${slide.imagePath}")`;
      layer.setAttribute("aria-label", `${slide.destination}, ${region.name} scenic background`);
    };

    const preloadNext = () => {
      const nextIndex = (activeSlide.current + 1) % slides.length;
      void prepareSlide(slides[nextIndex].imagePath).catch(() => undefined);
    };

    const advance = async () => {
      if (isDisposed || document.visibilityState === "hidden" || slides.length < 2) return;
      const nextIndex = (activeSlide.current + 1) % slides.length;
      const nextLayerIndex = activeLayer.current === 0 ? 1 : 0;
      const incoming = layers[nextLayerIndex];
      const outgoing = layers[activeLayer.current];
      if (!incoming || !outgoing) return;

      try {
        const prepared = await prepareSlide(slides[nextIndex].imagePath);
        if (isDisposed || !isDocumentVisible()) return;
        setLayerImage(incoming, nextIndex, prepared);
        timeline.current?.kill();
        gsap.set(incoming, { opacity: 0, scale: 1.04 });
        timeline.current = gsap.timeline({ onComplete: () => {
          activeLayer.current = nextLayerIndex;
          activeSlide.current = nextIndex;
          preloadNext();
        } });
        timeline.current
          .to(outgoing, { opacity: 0, duration: CROSSFADE_SECONDS, ease: "power2.inOut" }, 0)
          .to(incoming, { opacity: 1, duration: CROSSFADE_SECONDS, ease: "power2.inOut" }, 0)
          .to(incoming, { scale: 1, duration: slides[nextIndex].displayDurationMs / 1000, ease: "none" }, 0);
      } catch {
        // Keep the current background visible if a local image fails to load.
      }
    };

    const startTimer = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      if (document.visibilityState === "visible" && slides.length > 1 && !reduceMotion) {
        timer = window.setTimeout(() => {
          void advance().finally(startTimer);
        }, slides[activeSlide.current].displayDurationMs);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        if (timer !== undefined) window.clearTimeout(timer);
        timeline.current?.pause();
      } else {
        timeline.current?.resume();
        startTimer();
      }
    };

    void prepareSlide(slides[0].imagePath).then((prepared) => {
      if (isDisposed) return;
      if (hasInitialized.current) {
        const outgoingLayerIndex = activeLayer.current;
        const incomingLayerIndex = outgoingLayerIndex === 0 ? 1 : 0;
        const outgoing = layers[outgoingLayerIndex];
        const incoming = layers[incomingLayerIndex];
        if (!incoming || !outgoing) return;

        setLayerImage(incoming, 0, prepared);
        gsap.set(incoming, { opacity: reduceMotion ? 1 : 0, scale: reduceMotion ? 1 : 1.04 });
        if (reduceMotion) {
          gsap.set(outgoing, { opacity: 0 });
        } else {
          timeline.current = gsap.timeline().to(outgoing, { opacity: 0, duration: CROSSFADE_SECONDS, ease: "power2.inOut" }, 0)
            .to(incoming, { opacity: 1, duration: CROSSFADE_SECONDS, ease: "power2.inOut" }, 0)
            .to(incoming, { scale: 1, duration: slides[0].displayDurationMs / 1000, ease: "none" }, 0);
        }
        activeSlide.current = 0;
        activeLayer.current = incomingLayerIndex;
      } else {
        if (!layers[0]) return;
        setLayerImage(layers[0], 0, prepared);
        gsap.set(layers[0], { opacity: 1, scale: reduceMotion ? 1 : 1.04 });
        if (!reduceMotion) {
          timeline.current = gsap.timeline().to(layers[0], { scale: 1, duration: slides[0].displayDurationMs / 1000, ease: "none" });
        }
      }
      hasInitialized.current = true;
      activeSlide.current = 0;
      preloadNext();
      if (!reduceMotion) startTimer();
    }).catch(() => undefined);

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      isDisposed = true;
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      timeline.current?.kill();
      layers.forEach((layer) => {
        if (layer) gsap.killTweensOf(layer);
      });
    };
  }, [regionCode]);

  return (
    <div className="hero-background-slideshow" aria-hidden="true">
      <div ref={(element) => { layerRefs.current[0] = element; }} className="hero-background-slide" style={initialBackground ? { backgroundImage: initialBackground, opacity: 1 } : undefined} />
      <div ref={(element) => { layerRefs.current[1] = element; }} className="hero-background-slide" />
    </div>
  );
}
