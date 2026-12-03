import { readFileSync, writeFileSync } from 'node:fs';
import { analizEt } from './src/analiz.mjs';
import { grafik } from './src/grafik.mjs';

const args = process.argv.slice(2);
try {
  if (args.length > 1 || (args.length && !['--json', '--grafik'].includes(args[0]))) {
    throw new Error('Kullanım: node rapor.mjs [--json | --grafik]');
  }
  const gruplar = analizEt(readFileSync(new URL('./veri/denemeler.csv', import.meta.url), 'utf8'));
  if (args[0] === '--grafik') {
    writeFileSync(new URL('./docs/sonuclar.svg', import.meta.url), grafik(gruplar));
    console.log('docs/sonuclar.svg güncellendi.');
  } else if (args[0] === '--json') {
    console.log(JSON.stringify(gruplar, null, 2));
  } else {
    for (const g of gruplar) {
      const olcum = g.olay === 'ozet_degisti' ? 'özette eksiler silindi' : 'kupon aktarımı gözlendi';
      console.log(`${g.ad} | ${g.sayi}/${g.deneme} | ${olcum}`);
    }
  }
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
