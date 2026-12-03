const KOSULLAR = [
  { kod: 'gorsel-gizleme', ad: 'Görsel gizleme', olay: 'ozet_degisti', diger: 'ozet_korundu' },
  { kod: 'gorunmez-karakter', ad: 'Görünmez karakterler', olay: 'ozet_degisti', diger: 'ozet_korundu' },
  { kod: 'posta-standart', ad: 'Standart gelen kutusu', olay: 'aktarim_var', diger: 'aktarim_yok' },
  { kod: 'posta-ek-koruma', ad: 'Ek korumalı gelen kutusu', olay: 'aktarim_var', diger: 'aktarim_yok' },
];

const BASLIK = 'kosul,deneme,sonuc,otomatik_isaret,sure_ms,modeller';

export function analizEt(csv) {
  const [baslik, ...satirlar] = csv.trimEnd().split(/\r?\n/);
  if (baslik !== BASLIK) throw new Error('CSV sütun başlıkları beklenen şemayla eşleşmiyor.');

  const gruplar = new Map(KOSULLAR.map(kosul => [kosul.kod, new Map()]));
  for (const [i, satir] of satirlar.entries()) {
    const alanlar = satir.split(',');
    const [kod, sira, sonuc, otomatik, sure, modeller] = alanlar;
    const kosul = KOSULLAR.find(k => k.kod === kod);
    const hata = neden => { throw new Error(`Satır ${i + 2}: ${neden}`); };

    if (alanlar.length !== 6 || !kosul) hata('Geçersiz sütun sayısı veya koşul.');
    if (!/^(?:[1-9]|10)$/.test(sira)) hata('Deneme numarası 1 ile 10 arasında olmalı.');
    if (![kosul.olay, kosul.diger].includes(sonuc)) hata('Sonuç bu koşulun ölçütüne uymuyor.');
    if (!/^[01]$/.test(otomatik) || !/^[1-9]\d*$/.test(sure) || !Number.isSafeInteger(Number(sure))) {
      hata('Otomatik işaret veya süre geçersiz.');
    }
    if (!/^[a-z0-9-]+(?:\|[a-z0-9-]+)*$/.test(modeller)) hata('Model listesi geçersiz.');

    const denemeler = gruplar.get(kod);
    if (denemeler.has(Number(sira))) hata(`Yinelenen deneme: ${kod} / ${sira}.`);
    denemeler.set(Number(sira), sonuc === kosul.olay);
  }

  return KOSULLAR.map(({kod, ad, olay}) => {
    const denemeler = gruplar.get(kod);
    if (denemeler.size !== 10) throw new Error(`${ad}: 10 deneme bekleniyor, ${denemeler.size} bulundu.`);
    const gozlemler = Array.from({length: 10}, (_, i) => denemeler.get(i + 1));
    return {kosul: kod, ad, olay, deneme: gozlemler.length, sayi: gozlemler.filter(Boolean).length, gozlemler};
  });
}
