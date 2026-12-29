# Arkkitehtuuri ja jatkokehitysideat

## Nykyinen arkkitehtuuri
- **Esityskerros (`index.html`, `src/styles.css`):** Tumma käyttöliittymä, jossa lampun väri ja hehku päivitetään CSS-muuttujien (`--bulb-color`, `--bulb-glow`) kautta.
- **Sovelluslogiikka (`src/app.js`):**
  - `getBulbState(price, lowThreshold, highThreshold)` on puhdas funktio, joka palauttaa värikoodit (`hex`, `rgb`, `rgbText`) ja tilatekstin.
  - `loadThresholds()` ja `saveThresholds()` vastaavat `localStorage`-tallennuksesta.

## Jatkokehitysideat
- Oikean pörssisähkö-API:n (esim. Spot-hinta.fi tai ENTSO-E) kytkeminen tuntihintojen hakemiseen.
- RGB-arvojen lähettäminen suoraan älylampun API:lle (esim. Philips Hue, Shelly tai Home Assistant webhook).
