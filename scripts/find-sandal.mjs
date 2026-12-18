const re = /(\d+)-large_default\/([^"'\s?]+\.jpg)/g;
for (let page = 1; page <= 6; page++) {
  const url =
    "https://theleatherpoint.pk/2024/35-sandals" +
    (page > 1 ? `?page=${page}` : "");
  const h = await (await fetch(url)).text();
  let m;
  while ((m = re.exec(h))) {
    const slug = m[2].replace(/\.jpg$/, "");
    if (/2705|2707/.test(slug)) console.log("p" + page, slug, m[1]);
  }
}