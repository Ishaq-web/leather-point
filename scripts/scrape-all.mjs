const pages = [
  "https://theleatherpoint.pk/2024/25-casual-shoes-",
  "https://theleatherpoint.pk/2024/15-dress-shoes",
  "https://theleatherpoint.pk/2024/24-laces-shoes-",
  "https://theleatherpoint.pk/2024/36-slippers",
  "https://theleatherpoint.pk/2024/35-sandals",
  "https://theleatherpoint.pk/2024/37-chappals",
  "https://theleatherpoint.pk/2024/22-card-holders",
  "https://theleatherpoint.pk/2024/10-leather-belts",
  "https://theleatherpoint.pk/2024/13-Leather-Jackets",
  "https://theleatherpoint.pk/2024/39-ladies-bags",
  "https://theleatherpoint.pk/2024/38-laptop-bags",
  "https://theleatherpoint.pk/2024/3-Leather-Shoes",
];

const re = /(\d+)-large_default\/([^"'\s?]+\.jpg)/g;
const map = {};

for (const url of pages) {
  const res = await fetch(url);
  const h = await res.text();
  let m;
  while ((m = re.exec(h))) {
    const slug = m[2].replace(/\.jpg$/, "");
    if (!map[slug]) map[slug] = new Set();
    map[slug].add(Number(m[1]));
  }
}

const slugs = Object.keys(map).sort();
for (const slug of slugs) {
  const ids = [...map[slug]].sort((a, b) => a - b);
  console.log(`${slug}: ${ids.join(",")}`);
}