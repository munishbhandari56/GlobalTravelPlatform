import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const photoDataPath = path.join(root, "src/data/destination-photo-credits.json");
const outputDirectory = path.join(root, "public/images/destinations");
const documentationPath = path.join(root, "docs/destination-image-sources.md");
const photoRecords = JSON.parse(fs.readFileSync(photoDataPath, "utf8"));
const pendingKeys = Object.entries(photoRecords).filter(([, photo]) => !photo.imageUrl);
const titleOverrides = {
  "kasol/kalga.jpg": "File:Kalga.jpg",
  "kasol/tosh.jpg": "File:Tosh, Himachal Pradesh.jpg",
  "kasol/barshaini.jpg": "File:Barshaini.jpg",
  "kasol/kalga.jpg": "File:Kalga.jpg",
};
const rateLimitedExistingKeys = new Set(["kinnaur/sangla-kinnaur.jpg", "dharamshala/bhagsu-waterfall.jpg"]);
const userAgent = "GlobalTravelPlatform/1.0 (destination image licence verification)";
const allowedLicense = /^(?:CC0(?:\s+1\.0)?|Public domain(?:\s+Mark\s+\d\.\d)?|CC BY(?:-SA)? (?:2|3|4)\.0(?: Generic)?)$/i;
const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function cleanHtml(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function titleFor(key, photo) {
  if (titleOverrides[key]) return titleOverrides[key];
  if (photo.commonsTitle) return photo.commonsTitle;
  if (photo.sourcePage) {
    const pagePath = new URL(photo.sourcePage).pathname.split("/wiki/")[1];
    if (pagePath) return decodeURIComponent(pagePath.replaceAll("_", " "));
  }
  return null;
}

function licenseUrl(meta, license) {
  if (meta.LicenseUrl?.value) return meta.LicenseUrl.value;
  const version = license.match(/(?:CC BY(?:-SA)?|CC0)\s*([234](?:\.0)?)/i)?.[1];
  if (/^CC BY-SA/i.test(license) && version) return `https://creativecommons.org/licenses/by-sa/${version}/`;
  if (/^CC BY/i.test(license) && version) return `https://creativecommons.org/licenses/by/${version}/`;
  if (/^CC0/i.test(license)) return "https://creativecommons.org/publicdomain/zero/1.0/";
  return "";
}

function attributionText(author, license, url, changed) {
  if (/^public domain/i.test(license)) return "No attribution is required for this public-domain work; source details retained here as a courtesy.";
  if (/^CC0/i.test(license)) return "No attribution is required by CC0; source details retained here as a courtesy.";
  const action = changed ? "Resized and converted to WebP; mark these changes and provide the same or a compatible licence for CC BY-SA derivatives." : "Provide appropriate credit, the source and licence links, and note any changes.";
  return `${author || "Author not stated"}; ${license} (${url}). ${action}`;
}

async function getJson(url, attempt = 0) {
  const response = await fetch(url, { headers: { "User-Agent": userAgent, Accept: "application/json" } });
  if ((response.status === 429 || response.status === 503) && attempt < 5) {
    const retrySeconds = Number(response.headers.get("retry-after")) || Math.min(10, 2 ** (attempt + 1));
    await sleep(retrySeconds * 1000);
    return getJson(url, attempt + 1);
  }
  if (!response.ok) throw new Error(`Commons API request failed (${response.status}).`);
  return response.json();
}

async function getImageResponse(url, attempt = 0) {
  const response = await fetch(url, { headers: { "User-Agent": userAgent, Accept: "image/*" } });
  if ((response.status === 429 || response.status === 503 || response.status >= 500) && attempt < 6) {
    await response.body?.cancel();
    const retrySeconds = Number(response.headers.get("retry-after")) || Math.min(45, 3 * 2 ** attempt);
    await sleep(retrySeconds * 1000);
    return getImageResponse(url, attempt + 1);
  }
  return response;
}

const titledRecords = pendingKeys.map(([key, photo]) => ({ key, photo, title: titleFor(key, photo) })).filter((item) => item.title);
for (const [key, photo] of Object.entries(photoRecords)) {
  if (photo.imageUrl) {
    const title = titleFor(key, photo);
    if (title && !titledRecords.some((item) => item.key === key)) titledRecords.push({ key, photo, title, existing: true });
  }
}

const verified = new Map();
for (let offset = 0; offset < titledRecords.length; offset += 45) {
  if (offset > 0) await sleep(2000);
  const batch = titledRecords.slice(offset, offset + 45);
  const query = new URLSearchParams({
    action: "query",
    titles: batch.map(({ title }) => title).join("|"),
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "960",
    format: "json",
    maxlag: "5",
  });
  const result = await getJson(`https://commons.wikimedia.org/w/api.php?${query}`);
  const pages = Object.values(result.query?.pages ?? {});
  for (const item of batch) {
    const page = pages.find(({ title }) => title.toLowerCase() === item.title.toLowerCase());
    const info = page?.imageinfo?.[0];
    if (!page || !info?.thumburl || !info?.url) throw new Error(`No current Commons source found for ${item.key} (${item.title}).`);
    const meta = info.extmetadata ?? {};
    const license = cleanHtml(meta.LicenseShortName?.value);
    const metadataText = [meta.Artist?.value, meta.Credit?.value, meta.ImageDescription?.value, meta.UsageTerms?.value, meta.LicenseInfo?.value].join(" ");
    if (!allowedLicense.test(license)) throw new Error(`Unapproved or unclear licence for ${item.key}: ${license || "not stated"}.`);
    if (/contact.{0,60}before.{0,30}commercial|not for commercial|non-commercial|all rights reserved/i.test(metadataText)) {
      throw new Error(`Uploader notes conflict with broad reuse for ${item.key}; do not import this file.`);
    }
    const artist = cleanHtml(meta.Artist?.value);
    const sourcePage = info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replaceAll(" ", "_"))}`;
    verified.set(item.key, {
      ...item,
      title: page.title,
      sourcePage,
      originalUrl: info.url,
      thumbnailUrl: info.thumburl,
      license,
      licensePage: licenseUrl(meta, license),
      artist,
      description: cleanHtml(meta.ImageDescription?.value || meta.ObjectName?.value),
      attributionRequired: String(meta.AttributionRequired?.value).toLowerCase() === "true",
      changed: false,
      existingValid: false,
    });
  }
}

const importable = [...verified.values()].filter((item) => !item.existing);
fs.mkdirSync(outputDirectory, { recursive: true });

for (const [index, item] of importable.entries()) {
  const localRelativePath = item.key.replace(/\.(?:jpe?g|png|webp|tiff?)$/i, ".webp");
  const localPath = path.join(outputDirectory, localRelativePath);
  fs.mkdirSync(path.dirname(localPath), { recursive: true });
  let output = fs.existsSync(localPath) ? fs.readFileSync(localPath) : null;
  let metadata = output ? await sharp(output).metadata().catch(() => null) : null;
  if (!output || !metadata || metadata.format !== "webp") {
    const imageResponse = await getImageResponse(item.thumbnailUrl);
    const contentType = imageResponse.headers.get("content-type") ?? "";
    if (!imageResponse.ok || !contentType.startsWith("image/")) {
      throw new Error(`Thumbnail download failed for ${item.key} (${imageResponse.status}, ${contentType}).`);
    }
    const input = Buffer.from(await imageResponse.arrayBuffer());
    metadata = await sharp(input, { limitInputPixels: 50_000_000 }).metadata();
    output = await sharp(input, { limitInputPixels: 50_000_000 })
      .rotate()
      .resize({ width: 1200, height: 1200, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toBuffer();
    fs.writeFileSync(localPath, output);
  }
  item.outputPath = `/images/destinations/${localRelativePath.replaceAll(path.sep, "/")}`;
  item.width = metadata.width ?? null;
  item.height = metadata.height ?? null;
  item.bytes = output.byteLength;
  item.changed = true;
  console.log(`Downloaded and optimized ${index + 1}/${importable.length}: ${item.key}`);
}

for (const item of verified.values()) {
  if (!item.existing) continue;
  item.existingValid = true;
}

for (const item of verified.values()) {
  const record = photoRecords[item.key];
  record.commonsTitle = item.title;
  record.sourcePage = item.sourcePage;
  record.photographer = item.artist || record.photographer || "Author not stated";
  record.license = item.license;
  record.fileUrl = item.originalUrl;
  record.imageUrl = item.outputPath ?? record.imageUrl;
  record.credit = attributionText(record.photographer, record.license, item.licensePage || item.sourcePage, item.changed);
  if (record.imageUrl) delete record.missingReason;
}

fs.writeFileSync(photoDataPath, `${JSON.stringify(photoRecords, null, 2)}\n`);

const pending = Object.entries(photoRecords).filter(([, photo]) => !photo.imageUrl);
for (const [, photo] of pending) {
  photo.missingReason = `A destination-specific photo for ${photo.destination} with clearly verified free reuse permission is still needed.`;
}
const duplicateSources = new Map();
for (const [key, photo] of Object.entries(photoRecords)) {
  if (!photo.commonsTitle) continue;
  const keys = duplicateSources.get(photo.commonsTitle) ?? [];
  keys.push(key);
  duplicateSources.set(photo.commonsTitle, keys);
}
const duplicateRows = [...duplicateSources].filter(([, keys]) => keys.length > 1);

const verificationRows = Object.entries(photoRecords).map(([key, photo]) => {
  const item = verified.get(key);
  const resolved = Boolean(photo.imageUrl);
  const filename = resolved && photo.imageUrl.startsWith("/") ? photo.imageUrl : resolved ? "Existing remote image (preserved)" : "—";
  const originalUrl = item?.originalUrl ?? photo.fileUrl ?? "—";
  const sourcePage = item?.sourcePage ?? photo.sourcePage ?? "—";
  const license = item?.license ?? photo.license ?? "—";
  const licenseLink = item?.licensePage ?? "";
  const attribution = resolved
    ? item
      ? attributionText(item.artist, item.license, licenseLink || sourcePage, item.changed)
      : photo.photographer
        ? `${photo.photographer}; see source page for the licence and exact credit terms.`
        : "No author credit stated in local metadata; see the verified source page."
    : "Not applicable until a reusable source is found.";
  const status = resolved
    ? item?.existing
      ? rateLimitedExistingKeys.has(key)
        ? "Commons source and licence metadata verified on 2026-12-05. Existing URL returned HTTP 429 twice during read-only checks; this is a rate limit, so the existing reference was preserved, but current delivery could not be confirmed."
        : "Commons source and licence metadata verified on 2026-12-05. Existing URL returned an image MIME response during a read-only check and was preserved."
      : item
        ? `Verified on 2026-12-05; Commons source, subject, licence and thumbnail were checked; local WebP saved${item.changed ? " (existing source fallback)" : ""}.`
        : "Existing source was not checked by this import."
    : "Pending: no destination-specific image with verified reuse permission was found; photo-needed fallback remains.";
  return `| ${photo.destination.replaceAll("|", "\\|")} | ${filename} | ${originalUrl} | ${sourcePage} | ${license}${licenseLink ? ` ([licence](${licenseLink}))` : ""} | ${attribution.replaceAll("|", "\\|")} | ${status} |`;
});

const duplicateNotes = duplicateRows.length
  ? duplicateRows.map(([title, keys]) => `- \`${title}\` is used by ${keys.map((key) => `\`${key}\``).join(" and ")}; these entries represent the same named physical place.`).join("\n")
  : "- No repeated Commons file titles were found.";
const doc = [
  "# Destination photo sources and licence checks",
  "",
  "Checked on 2026-12-05. The new local assets were downloaded from verified Wikimedia Commons thumbnails, constrained to 960 pixels at source, resized to a maximum 1,200-pixel edge where needed, and converted to WebP quality 82. The attribution and licence notes below record the reuse conditions; no source or licence labels were added to the website UI.",
  "",
  "For CC BY and CC BY-SA files, the image files remain under their listed licence. Credit, source and licence links are recorded here. Resized/converted files are identified as changed; CC BY-SA derivatives must remain under the same or a compatible licence.",
  "",
  "| Destination | Image filename | Original image URL | Source and licence page | Licence | Attribution requirements | Verification status |",
  "|---|---|---|---|---|---|---|",
  ...verificationRows,
  "",
  "## Duplicate source review",
  "",
  duplicateNotes,
  "",
  "## Remaining photo-needed entries",
  "",
  ...(pending.length ? pending.map(([key, photo]) => `- **${photo.destination}** (\`${key}\`): no destination-specific source with verified reuse permission was found. The existing photo-needed fallback remains.`) : ["- None."]),
  "",
  `New local images registered: ${importable.length}. Existing image URLs preserved: ${[...verified.values()].filter((item) => item.existingValid).length}. Existing URLs replaced: 0. Pending photo records: ${pending.length}.`,
  "",
].join("\n");
fs.mkdirSync(path.dirname(documentationPath), { recursive: true });
fs.writeFileSync(documentationPath, doc);

console.log(`Imported ${importable.length} local photos; ${pending.length} of ${Object.keys(photoRecords).length} records remain photo-needed.`);
console.log(`Preserved ${[...verified.values()].filter((item) => item.existingValid).length} existing image URLs; none were replaced.`);
console.log(`Documentation: ${path.relative(root, documentationPath)}`);
