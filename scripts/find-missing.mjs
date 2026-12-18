const re = /(\d+)-large_default\/([^"'\s?]+\.jpg)/g;

const found = {};

function note(slug, id) {
  if (!found[slug]) found[slug] = new Set();
  found[slug].add(id);
}

for (let page = 1; page <= 8; page++) {
  const url =
    "https://theleatherpoint.pk/2024/19-men-s-leather-wallets" +
    (page > 1 ? `?page=${page}` : "");
  const h = await (await fetch(url)).text();
  let m;
  while ((m = re.exec(h))) {
    note(m[2].replace(/\.jpg$/, ""), m[1]);
  }
}

for (let page = 1; page <= 4; page++) {
  const url =
    "https://theleatherpoint.pk/2024/23-men-s-long-wallet" +
    (page > 1 ? `?page=${page}` : "");
  const h = await (await fetch(url)).text();
  let m;
  while ((m = re.exec(h))) {
    note(m[2].replace(/\.jpg$/, ""), m[1]);
  }
}

for (let page = 1; page <= 8; page++) {
  const url =
    "https://theleatherpoint.pk/2024/3-Leather-Shoes" +
    (page > 1 ? `?page=${page}` : "");
  const h = await (await fetch(url)).text();
  let m;
  while ((m = re.exec(h))) {
    note(m[2].replace(/\.jpg$/, ""), m[1]);
  }
}

for (let page = 1; page <= 6; page++) {
  const url =
    "https://theleatherpoint.pk/2024/36-slippers" +
    (page > 1 ? `?page=${page}` : "");
  const h = await (await fetch(url)).text();
  let m;
  while ((m = re.exec(h))) {
    note(m[2].replace(/\.jpg$/, ""), m[1]);
  }
}

const needles = [
  "3528",
  "3601",
  "3698",
  "3508",
  "3701",
  "3538",
  "3639",
  "3543",
  "3697",
  "3650",
  "3505",
  "3502",
  "519",
  "640",
  "411",
  "359",
  "414",
  "808",
  "802",
  "801",
  "724",
  "2705",
  "904",
  "3696",
  "3695",
  "3694",
  "3702",
  "3700",
  "3699",
  "3601",
  "2705",
  "808",
  "802",
  "801",
];

for (const slug of Object.keys(found).sort()) {
  if (needles.some((n) => slug.includes(n))) {
    console.log(slug, [...found[slug]].join(","));
  }
}