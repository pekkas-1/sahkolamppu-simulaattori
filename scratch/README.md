# Pörssisähkölampun väri-simulaattori

Kevyt verkkosovellus, jolla voi simuloida pörssisähkön hinnan (`-5 ... +50 snt/kWh`) vaikutusta älylampun väriin, hehkuun ja tilatekstiin. Toteutettu puhtaalla HTML:llä, CSS:llä ja JavaScriptillä ilman build-työkaluja.

## Ominaisuudet
- Reaaliaikainen hehkuva älylamppu (vihreä, keltainen, punainen)
- Hintasimulaattori liukusäätimellä ja numerokentällä (`-5 ... +50 snt/kWh`)
- Säädettävät hintarajat (oletus: alempi `5.0 snt/kWh`, ylempi `15.0 snt/kWh`)
- Värikoodinäyttö (`HEX` ja `RGB`) myöhempää älylampun ohjausta varten
- Hintarajojen automaattinen tallennus selaimen `localStorage`-muistiin

## Avaaminen paikallisesti (macOS)

Aja projektikansiossa:

```bash
python3 -m http.server 8000
```

Avaa tämän jälkeen selaimessa osoite: `http://localhost:8000`

## Testien ajaminen

```bash
node tests/logic.test.js
```
