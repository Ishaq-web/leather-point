const re = /(\d+)-large_default\/([^"'\s?]+\.jpg)/g;
for (let page = 1; page <= 4; page++) {
  const url =
    "https://theleatherpoint.pk/2024/23-men-s-long-wallet" +
    (page > 1 ? `?page=${page}` : "");
  const h = await (await fetch(url)).text();
  let m;
  while ((m = re.exec(h))) {
    const slug = m[2].replace(/\.jpg$/, "");
    if (/5509|5512|5514|5510|5526|5501/.test(slug))
      console.log(slug, m[1]);
  }
}