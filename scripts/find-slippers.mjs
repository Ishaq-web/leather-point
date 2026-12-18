const re = /(\d+)-large_default\/([^"'\s?]+\.jpg)/g;
for (let page = 1; page <= 8; page++) {
  const url =
    "https://theleatherpoint.pk/2024/21-hot-sale" +
    (page > 1 ? `?page=${page}` : "");
  const h = await (await fetch(url)).text();
  let m;
  while ((m = re.exec(h))) {
    const slug = m[2].replace(/\.jpg$/, "");
    if (/808|801|802|2705|481|slipper/.test(slug))
      console.log("p" + page, slug, m[1]);
  }
}