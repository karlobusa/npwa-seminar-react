# Katalog dalmatinskih vina

Radna aplikacija objedinjuje React Uvod 2, Router/Class i košaricu. Koristi React 19, react-router-dom i Parcel 2. Priloženi primjeri Router/Class i ContextPortal koriste react-router-dom 6, dok tekstualno pojašnjenje spominje @reach/router. Ova aplikacija koristi react-router-dom 7 i postojeći React 19. Details ostaje klasna komponenta.

## Pokretanje

Potrebni su Node.js 22, npm i Mockoon. Možeš koristiti Mockoon Desktop ili CLI.

1. U ovoj mapi pokreni `npm ci`.
2. U Mockoonu uvezi `mock-api.json` kao Mockoon data file. Odaberi uvezeno okruženje i pokreni ga na portu 3001. Ako je datoteka promijenjena, ponovno je uvezi.
3. Otvori `http://127.0.0.1:3001/vrste` i provjeri JSON odgovor.
4. U ovoj mapi pokreni `npm run dev`.
5. Otvori `http://localhost:5173`.

Mockoon se može pokrenuti i iz drugog terminala naredbom `npx @mockoon/cli@9.10.0 start --data ./mock-api.json`. Prvo pokretanje može preuzeti CLI paket. Ako Mockoon već radi na portu 3001, koristi postojeći proces.

Mockoon i Parcel trebaju raditi istodobno. Poruka o nedostupnim vrstama ili vinima znači da treba provjeriti mock servis i njegov port.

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

## Provjera i izgradnja

Pokreni `npm run lint` i `npm run build`. Parcel sprema izgradnju u `dist/`. Produkcijski poslužitelj treba vraćati `index.html` za React rute. Za obranu koristi razvojni poslužitelj.

Prva verzija Uvoda 1 spremljena je zasebno u predajnom ZIP-u. Aktualne izmjene radne aplikacije nisu automatski prenesene u postojeće predajne ZIP-ove.
