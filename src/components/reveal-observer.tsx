"use client";

import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const selector = "main section, main footer";
    const candidates = new WeakSet<Element>();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll(selector).forEach((element) => element.setAttribute("data-reveal-visible", ""));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.removeAttribute("data-reveal-pending");
        entry.target.setAttribute("data-reveal-visible", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });

    const register = (root: ParentNode) => {
      const nodes = [...root.querySelectorAll(selector)];
      if (root instanceof Element && root.matches(selector)) nodes.unshift(root);
      for (const element of nodes) {
        if (candidates.has(element)) continue;
        candidates.add(element);
        if (element.getBoundingClientRect().top >= window.innerHeight * 0.9) {
          element.setAttribute("data-reveal-pending", "");
          observer.observe(element);
        } else {
          element.setAttribute("data-reveal-visible", "");
        }
      }
    };

    register(document);
    const mutations = new MutationObserver((records) => {
      for (const record of records) for (const node of record.addedNodes) if (node instanceof Element) register(node);
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => { mutations.disconnect(); observer.disconnect(); };
  }, []);

  return null;
}
