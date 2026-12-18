import fs from "fs";

const pages = [
  "https://theleatherpoint.pk/2024/265-casual-shoes",
  "https://theleatherpoint.pk/2024/266-dress-shoes",
  "https://theleatherpoint.pk/2024/267-leather-laces-shoes",
  "https://theleatherpoint.pk/2024/268-leather-slippers",
  "https://theleatherpoint.pk/2024/269-sandals",
  "https://theleatherpoint.pk/2024/270-leather-chappals",
  "https://theleatherpoint.pk/2024/271-peshawari-chappals",
  "https://theleatherpoint.pk/2024/28-laptop-bags",
  "https://theleatherpoint.pk/2024/29-ladies-bags",
  "https://theleatherpoint.pk/2024/30-leather-file-bags",
  "https://theleatherpoint.pk/2024/21-hot-sale?page=2",
  "https://theleatherpoint.pk/2024/21-hot-sale?page=3",
];

const re = /(\d+)-large_default\/([^"'\s?]+\.jpg)/g;

for (const url of pages) {
  const res = await fetch(url);
  const h = await res.text();
  const seen = new Set();
  console.log("\n#", url, "status", res.status);
  let m;
  while ((m = re.exec(h))) {
    const slug = m[2].replace(/\.jpg$/, "");
    const key = `${m[1]}:${slug}`;
    if (!seen.has(key)) {
      seen.add(key);
      console.log(key);
    }
  }
}