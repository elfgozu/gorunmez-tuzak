import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { analizEt } from '../src/analiz.mjs';
import { grafik } from '../src/grafik.mjs';

const csv = readFileSync(new URL('../veri/denemeler.csv', import.meta.url), 'utf8');
const [baslik, ...satirlar] = csv.trimEnd().split(/\r?\n/);

test('dört koşulun doğrulanmış sayımlarını verir', () => {
  const sonuc = analizEt(csv);
  assert.deepEqual(sonuc.map(g => [g.sayi, g.deneme]), [[0,10], [7,10], [0,10], [0,10]]);
  assert.equal(sonuc[1].gozlemler[1], true);
});

test('deneme sırasını satırların fiziksel sırasından bağımsız kurar', () => {
  assert.deepEqual(analizEt([baslik, ...satirlar.toReversed()].join('\r\n')), analizEt(csv));
});

test('eksik ve yinelenen denemeyi bildirir', () => {
  assert.throws(() => analizEt([baslik, ...satirlar.slice(1)].join('\n')), /10 deneme bekleniyor/);
  assert.throws(() => analizEt([...csv.trimEnd().split('\n'), satirlar[0]].join('\n')), /Yinelenen/);
});

test('özet sonucu ile kupon aktarımı etiketlerinin karışmasını önler', () => {
  assert.throws(() => analizEt(csv.replace('ozet_korundu', 'aktarim_yok')), /ölçütüne/);
});

test('README grafiği deneme kayıtlarından yeniden üretilebilir', () => {
  const svg = readFileSync(new URL('../docs/sonuclar.svg', import.meta.url), 'utf8').replaceAll('\r\n','\n');
  assert.equal(grafik(analizEt(csv)), svg);
});
