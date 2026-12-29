// Downloads CC0 / public-domain photos from Openverse for the sample products.
// Usage: npm run photos            (all missing)
//        npm run photos -- p3 2    (replace p3 with the 2nd search result)
import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";

// Same order as the sample catalog: p1, p2, ...
const queries = [
  "wireless headphones",
  "mechanical keyboard",
  "smartwatch",
  "power bank",
  "computer mouse",
  "bluetooth speaker",
  "webcam",
  "usb hub",
  "coffee maker",
  "desk lamp",
  "ceramic mugs",
  "electric kettle",
  "clay flower pot",
  "cotton blanket",
  "wall clock",
  "kitchen scale",
  "backpack",
  "walking shoes",
  "hoodie",
  "t-shirt",
  "knit beanie",
  "waist bag",
  "raincoat",
  "sport socks",
];

const MANIFEST = "src/lib/catalog-photos.json";
const SOURCES = "public/catalog/SOURCES.md";
const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
const [only, pick = "1"] = process.argv.slice(2);

// Anonymous clients are rate limited, so requests are spaced out
async function request(url) {
  await sleep(3500);
  const response = await fetch(url, {
    headers: { "User-Agent": "admin-dashboard-portfolio" },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response;
}

for (const [index, query] of queries.entries()) {
  const id = `p${index + 1}`;
  if (only ? id !== only : manifest[id]) continue;
  try {
    const search = new URL("https://api.openverse.org/v1/images/");
    search.search = String(
      new URLSearchParams({ q: query, license: "cc0,pdm", page_size: "20" }),
    );
    const { results } = await (await request(search)).json();
    const photo = results[Number(pick) - 1];
    if (!photo?.thumbnail) throw new Error("no result");
    const image = await request(photo.thumbnail);
    const type = image.headers.get("content-type") ?? "";
    if (!type.startsWith("image/")) throw new Error("not an image");
    const file = `${id}.${type.includes("png") ? "png" : type.includes("webp") ? "webp" : "jpg"}`;
    await writeFile(`public/catalog/${file}`, Buffer.from(await image.arrayBuffer()));
    manifest[id] = file;
    // Saved after every photo, so an interrupted run can simply be repeated
    await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
    await writeFile(
      SOURCES,
      `- ${file}: ${photo.license} ${photo.foreign_landing_url}\n`,
      { flag: "a" },
    );
    console.log(`ok    ${id} ${query}`);
  } catch (error) {
    console.log(`fail  ${id} ${query}: ${error.message}`);
  }
}
