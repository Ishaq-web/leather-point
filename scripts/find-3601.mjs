const re = /(\d+)-large_default\/([^"'\s?]+\.jpg)/g;
for (let page = 1; page <= 10; page++) {
  const url =
    "https://theleatherpoint.pk/2024/19-men-s-leather-wallets" +
    (page > 1 ? `?page=${page}` : "");
  const h = await (await fetch(url)).text();
  if (!h.includes("3601")) continue;
  let m;
  while ((m = re.exec(h))) {
    const slug = m[2].replace(/\.jpg$/, "");
    if (slug.includes("3601")) console.log("p" + page, slug, m[1]);
  }
}