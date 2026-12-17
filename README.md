# Katalog dalmatinskih vina

Radna aplikacija objedinjuje React Uvod 2, Router/Class i košaricu. Koristi React 19, react-router-dom i Parcel 2. Priloženi primjeri Router/Class i ContextPortal koriste react-router-dom 6, dok tekstualno pojašnjenje spominje @reach/router. Ova aplikacija koristi react-router-dom 7 i postojeći React 19. Details ostaje klasna komponenta.

## Pokretanje Express seminara

Potrebni su Node.js 22 i npm. Za Express seminar koristi se stvarni katalog vina iz `server/vina.json`.

Otvori dva terminala u korijenu repozitorija. Zaustavi Mockoon kako bi port 3001 bio slobodan.

Prvi terminal pokreće Express:

```bash
cd server
npm ci
npm start
```

Drugi terminal pokreće React:

```bash
npm ci
npm run dev
```

Otvori http://localhost:5173. Oba procesa trebaju raditi istodobno. Pri sljedećem pokretanju možeš preskočiti instalaciju ovisnosti.

## Pokretanje React seminara s Mockoonom

Za ponavljanje prve provjere zaustavi Express i pokreni Mockoon s konfiguracijom `mock-api.json` na portu 3001.

```bash
npx --package @mockoon/cli@9.10.0 -- mockoon-cli start --data ./mock-api.json
```

U drugom terminalu iz korijena repozitorija pokreni `npm run dev`.

## Express API

| Metoda | Putanja | Odgovor |
|---|---|---|
| GET | `/vrste` | Vrste vina |
| GET | `/vrste/:vrsta/sorte` | Sorte odabrane vrste |
| GET | `/vina` | Sva vina s detaljima |

API je dostupan na http://127.0.0.1:3001. Primjeri provjere:

```bash
curl -i http://127.0.0.1:3001/vrste
curl -i http://127.0.0.1:3001/vrste/bijelo/sorte
curl -i http://127.0.0.1:3001/vina
```

Vrste i sorte izvode se iz zapisa o vinima. React koristi iste putanje s Mockoonom i Expressom.

## Izvori podataka

Zapisi u `server/vina.json` preuzeti su iz javnog kataloga Mive. Cijene i berbe odgovaraju dostupnim kataloškim zapisima za boce od 0,75 l.

- [Grgić Pošip](https://www.miva.com.hr/catalog/product-238)
- [Zure Grk](https://www.miva.com.hr/asortiman/proizvod-2558)
- [Grgić Plavac mali](https://www.miva.com.hr/asortiman/proizvod-239)
- [Testament Babić](https://www.miva.com.hr/asortiman/proizvod-855)

## Provjera rada

- Promijeni vrstu vina i provjeri da se promijene ponuđene sorte.
- Odaberi sortu i klikni „Prikaži vina”. Ponovi s drugom sortom.
- Gumb „Detalji” otvara zasebnu rutu `/vina/:id` s klasnom komponentom.
- Dodaj vino u košaricu. „Ne” zatvara Portal modal, a „Da” otvara `/kosarica`.
- Dodaj isto vino ponovno i provjeri povećanje količine.
- Otvori nepostojeći ID i provjeri poruku da vino nije pronađeno.

Košarica koristi Context i čuva se tijekom navigacije. Ponovno učitavanje cijele stranice prazni React stanje.

## Kod

- `src/App.jsx` prikazuje filter, dohvaća podatke i definira rute i Context Provider košarice.
- `src/useDropdown.jsx` sadrži prilagođeni hook za select kontrole.
- `src/Rezultati.jsx` prikazuje filtrirana vina i gumbe za detalje.
- `src/Details.jsx` sadrži klasnu komponentu i dohvat detalja.
- `src/Kosarica.jsx` prikazuje stavke iz Contexta.
- `src/Modal.jsx` prikazuje potvrdu kroz Portal u elementu `#modal` iz `index.html`.
- `src/kosaricaContext.js` definira zajednički kontekst.
- `mock-api.json` sadrži Mockoon okruženje i primjere podataka.
- `server/app.js` učitava katalog, definira middleware i tri GET rute.
- `server/vina.json` sadrži stvarne podatke o vinima.
- `server/package.json` i `server/package-lock.json` definiraju poslužiteljske ovisnosti.

## Provjera i izgradnja

Iz korijena repozitorija pokreni `npx eslint src` za provjeru React koda, `node --check server/app.js` za provjeru sintakse Expressa i `npm run build` za izgradnju klijenta. Parcel sprema izgradnju u `dist/`. Produkcijski poslužitelj treba vraćati `index.html` za React rute. Za obranu koristi razvojni poslužitelj.

Prva verzija Uvoda 1 spremljena je zasebno u predajnom ZIP-u. Aktualne izmjene radne aplikacije nisu automatski prenesene u postojeće predajne ZIP-ove.
