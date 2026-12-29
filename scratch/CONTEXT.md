# CONTEXT.md – Pysyvä projektimuisti

Tämä tiedosto toimii projektin pysyvänä muistina tekoälyavustajille ja kehittäjille.

## 1. Kansiorakenne
- `index.html` – Sovelluksen pääsivu ja käyttöliittymän rakenne.
- `src/app.js` – Sovelluslogiikka, `getBulbState()`-funktio, `localStorage`-tallennus ja DOM-sidonnat.
- `src/styles.css` – Tumman teeman tyylit, responsiivinen asettelu ja lampun hehkuefekti.
- `docs/architecture.md` – Arkkitehtuurikuvaus ja jatkokehitysideat.
- `tests/logic.test.js` – Yksikkötestit hinta -> väri -logiikalle (`node tests/logic.test.js`).
- `.github/workflows/test.yml` – Automaattinen syntaksitarkistus ja testiajo GitHub Actionsissa.

## 2. Käytetyt tekniikat
- Puhdas HTML5, CSS3 (CSS-muuttujat) ja Vanilla JavaScript (ES6+).
- Ei ulkoisia kirjastoja, ei build-vaihetta, ei paketinhallintaa.
- Selaimen `localStorage` hintarajojen pysyvään tallennukseen (`STORAGE_KEY = 'porssisahko_bulb_thresholds_v1'`).

## 3. Toimintalogiikka (hinta -> väri)
Funktio `getBulbState(price, lowThreshold, highThreshold)` tiedostossa `src/app.js`:
- `price < lowThreshold` -> **Vihreä** (`#22C55E`, `RGB(34, 197, 94)`)
- `lowThreshold <= price <= highThreshold` -> **Keltainen** (`#EAB308`, `RGB(234, 179, 8)`)
- `price > highThreshold` -> **Punainen** (`#EF4444`, `RGB(239, 68, 68)`)

## 4. Säännöt, joita ei saa rikkoa tulevissa muutoksissa
1. **Ei build-työkaluja:** Sovelluksen on toimittava suoraan avattuna staattiselta palvelimelta (`python3 -m http.server 8000`) ilman kääntämistä.
2. **Puhdas logiikkafunktio:** `getBulbState` on pidettävä riippumattomana DOM:sta ja selaimen `window`-objektista, jotta `tests/logic.test.js` voi ajaa sen suoraan Node.js:ssä.
3. **CommonJS-yhteensopivuus:** Pidä `src/app.js`:n lopussa oleva `typeof module !== 'undefined' && module.exports` -vienti ja `typeof document !== 'undefined'` -suojaus ennallaan.
4. **Värikoodien johdonmukaisuus:** Älä muuta `HEX`- ja `RGB`-arvoja rikkomatta `tests/logic.test.js`-testejä.
