import Image from "next/image";
import { Mountain } from "lucide-react";
import { photoCredits, type DestinationPhoto } from "@/data/destinations";
import { PhotoCreditsDisclosure } from "@/components/photo-credits-disclosure";

export function getPhoto(
  photoKey: string | undefined,
  photoOverrides: Record<string, DestinationPhoto> = {},
): DestinationPhoto | undefined {
  if (!photoKey) return undefined;

  const databasePhoto = photoOverrides[photoKey];
  const bundledPhoto = photoCredits[photoKey];

  if (databasePhoto?.imageUrl) {
    return { ...bundledPhoto, ...databasePhoto, imageUrl: databasePhoto.imageUrl };
  }

  return bundledPhoto ?? databasePhoto;
}

type PhotoFrameProps = {
  photoKey?: string;
  alt: string;
  photoOverrides?: Record<string, DestinationPhoto>;
  priority?: boolean;
  className?: string;
  imageUrlOverride?: string;
  imageCreditsOverride?: Partial<DestinationPhoto> | null;
  showCredits?: boolean;
};

export function PhotoFrame({
  photoKey,
  alt,
  photoOverrides = {},
  priority = false,
  className = "",
  imageUrlOverride,
  imageCreditsOverride,
  showCredits = true,
}: PhotoFrameProps) {
  const photo = getPhoto(photoKey, photoOverrides);
  const imageUrl = imageUrlOverride ?? photo?.imageUrl;
  const photoForDisclosure = imageUrlOverride !== undefined
    ? imageCreditsOverride ?? { destination: alt, imageUrl: imageUrlOverride }
    : photo;

  return (
    <div className="min-w-0">
      <div className={"relative overflow-hidden bg-sage " + className}>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 1100px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 px-6 text-center text-forest" role="img" aria-label={"Photograph needed: " + alt}>
            <Mountain size={28} aria-hidden="true" />
            <span className="max-w-sm text-sm font-semibold">{photo?.missingReason ?? "A verified photograph for " + alt + " is still needed."}</span>
          </div>
        )}
      </div>
      {showCredits && (
        <PhotoCreditsDisclosure
          photo={photoForDisclosure}
          destinationName={alt}
          imageAvailable={Boolean(imageUrl)}
          className="px-3 py-1"
        />
      )}
    </div>
  );
}
