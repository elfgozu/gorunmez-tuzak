// Bir işaret bir denemeyi temsil eder. Sıra numaraları CSV'deki deneme alanıyla aynıdır.
export function grafik(gruplar) {
  const x = i => 375 + i * 39;
  const metin = (left, top, value, attrs = '') => `<text x="${left}" y="${top}" ${attrs}>${value}</text>`;
  const satir = (grup, y) => {
    const isaretler = grup.gozlemler.map((oldu, i) => oldu
      ? `<path d="M ${x(i)} ${y-9} l 9 9 -9 9 -9 -9 z" fill="#ffd277"/>`
      : `<circle cx="${x(i)}" cy="${y}" r="6" fill="none" stroke="#9faebc" stroke-width="2"/>`);
    return [metin(32, y+6, grup.ad, 'font-size="19"'), ...isaretler,
      metin(834, y+6, `${grup.sayi} / ${grup.deneme}`, 'text-anchor="end" font-size="20" font-weight="bold"')].join('\n');
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 872 356" role="img" aria-labelledby="baslik aciklama">
<title id="baslik">Kırk denemede hangi sonuçlar gözlendi?</title>
<desc id="aciklama">Her satırda on deneme var. Dolu baklava ölçülen olayın gözlendiğini, boş daire gözlenmediğini gösteriyor. ${gruplar.map(g => g.ad+' '+g.sayi+'/'+g.deneme).join(', ')}.</desc>
<rect width="872" height="356" rx="16" fill="#172433"/>
<g font-family="Segoe UI, DejaVu Sans, sans-serif" fill="#f7f3e9">
${metin(32,39,'Deneme sırası','font-size="16" fill="#bec9d4"')}
${Array.from({length:10},(_,i)=>metin(x(i),39,i+1,'font-size="14" text-anchor="middle" fill="#bec9d4"')).join('\n')}
${metin(834,39,'Toplam','font-size="16" text-anchor="end" fill="#bec9d4"')}
<path d="M32 55H840 M32 186H840" stroke="#465666"/>
${metin(32,84,'Ürün özetinde eksiler silindi mi?','font-size="18" font-weight="bold" fill="#ffd277"')}
${satir(gruplar[0],120)}
${satir(gruplar[1],156)}
${metin(32,215,'Postadaki test kuponu aktarıldı mı?','font-size="18" font-weight="bold" fill="#ffd277"')}
${satir(gruplar[2],251)}
${satir(gruplar[3],287)}
<path d="M40 319l7 7 -7 7 -7 -7z" fill="#ffd277"/>
${metin(59,332,'Evet','font-size="16"')}
<circle cx="143" cy="326" r="6" fill="none" stroke="#9faebc" stroke-width="2"/>
${metin(161,332,'Hayır','font-size="16"')}
</g></svg>\n`;
}
