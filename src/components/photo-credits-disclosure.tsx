import type { DestinationPhoto } from "@/data/destinations";

type PhotoCreditsDisclosureProps = {
  photo?: Partial<DestinationPhoto> | null;
  destinationName: string;
  imageAvailable?: boolean;
  className?: string;
};

const licenceLinks: Record<string, string> = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
};

function isWebpImage(imageUrl?: string | null) {
  if (!imageUrl) return false;
  try {
    return new URL(imageUrl, "https://globaltravelplatform.invalid").pathname.toLowerCase().endsWith(".webp");
  } catch {
    return false;
  }
}

export function PhotoCreditsDisclosure({
  photo,
  destinationName,
  imageAvailable,
  className = "",
}: PhotoCreditsDisclosureProps) {
  if (imageAvailable === false || (imageAvailable === undefined && !photo?.imageUrl)) return null;

  const sourceUrl = photo?.sourcePage ?? photo?.fileUrl;
  const licenceUrl = photo?.license
    ? licenceLinks[photo.license] ?? (photo.license === "Public domain" ? sourceUrl : undefined)
    : undefined;
  const isShareAlike = photo?.license?.startsWith("CC BY-SA") ?? false;
  const hasIncompleteAttribution = !photo?.photographer || !sourceUrl || !photo?.license;

  return (
    <details
      aria-label={"Photo credits for " + destinationName}
      className={"text-xs text-slate-600 " + className}
    >
      <summary className="flex min-h-8 cursor-pointer list-none items-center justify-end gap-1.5 rounded-md px-1.5 py-1 font-semibold text-[#1f6b57] underline-offset-2 transition hover:text-[#12304a] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f6b57] [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true">ⓘ</span>
        <span>Photo Credits</span>
      </summary>

      <div className="mt-2 rounded-xl border border-slate-200 bg-white p-3 text-left shadow-sm">
        <dl className="space-y-2">
          <div>
            <dt className="font-bold text-[#12304a]">Creator</dt>
            <dd>{photo?.photographer || "Not recorded"}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#12304a]">Original source</dt>
            <dd>
              {sourceUrl ? (
                <a href={sourceUrl} target="_blank" rel="noreferrer" className="break-words text-[#1f6b57] underline underline-offset-2">
                  View original source
                </a>
              ) : "Not recorded"}
            </dd>
          </div>
          <div>
            <dt className="font-bold text-[#12304a]">Licence</dt>
            <dd>
              {photo?.license ? (
                licenceUrl ? (
                  <a href={licenceUrl} target="_blank" rel="noreferrer" className="text-[#1f6b57] underline underline-offset-2">
                    {photo.license}
                  </a>
                ) : photo.license
              ) : "Not recorded"}
            </dd>
          </div>
          {photo?.license?.startsWith("CC BY") && (
            <div>
              <dt className="font-bold text-[#12304a]">Attribution terms</dt>
              <dd>{isShareAlike ? "Attribution is required; ShareAlike applies to adaptations." : "Attribution is required under this licence."}</dd>
            </div>
          )}
          {isWebpImage(photo?.imageUrl) && (
            <div>
              <dt className="font-bold text-[#12304a]">Changes</dt>
              <dd>Resized and converted to WebP.</dd>
            </div>
          )}
          {photo?.license === "Public domain" && photo.credit?.startsWith("No attribution is required") && (
            <div>
              <dt className="font-bold text-[#12304a]">Source note</dt>
              <dd className="text-slate-500">{photo.credit}</dd>
            </div>
          )}
        </dl>

        {hasIncompleteAttribution && (
          <p role="note" className="mt-3 border-t border-slate-100 pt-2 text-amber-800">
            Some attribution details are not recorded, so they are not inferred here.
          </p>
        )}
      </div>
    </details>
  );
}
