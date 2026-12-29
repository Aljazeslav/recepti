# Zbirka receptov

Spletna aplikacija za zbiranje, iskanje in deljenje preprostih receptov. Uporabnik lahko brska po receptih, jih filtrira po kategoriji, si ogleda podrobnosti posameznega recepta in doda svojega.

Projekt je trenutno v fazi izdelave uporabniškega vmesnika (frontend). Podatki so testni in še niso povezani z bazo.

## Ciljni uporabniki

- dijaki in študenti, ki iščejo hitre in poceni recepte,
- začetniki v kuhinji,
- vsi, ki želijo svoje recepte shraniti na enem mestu in jih deliti z drugimi.

## Načrtovane funkcionalnosti

- pregled vseh receptov v obliki kartic,
- iskanje receptov po nazivu in filtriranje po kategoriji,
- prikaz podrobnosti recepta (sestavine, postopek, čas priprave),
- dodajanje in urejanje receptov,
- registracija in prijava uporabnikov,
- shranjevanje podatkov v bazo (v nadaljevanju).

## Strani

| Pot | Stran |
|---|---|
| `/` | Domača stran z izbranimi recepti |
| `/recepti` | Seznam receptov z iskanjem in filtrom |
| `/recepti/:id` | Podrobnosti posameznega recepta |
| `/dodaj` | Obrazec za dodajanje oziroma urejanje recepta |
| `/prijava` | Prijava |
| `/registracija` | Registracija |
| `*` | Stran 404 za neobstoječe naslove |

## Tehnologije

- [React](https://react.dev) in [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) za usmerjanje
- CSS s spremenljivkami, pristop mobile-first

## Struktura projekta

```
src/
├── assets/       slike in ikone
├── components/   ponovno uporabne komponente
├── data/         testni podatki
├── layouts/      skupna postavitev (glava, noga)
└── pages/        strani aplikacije
```

## Namestitev in zagon

Potrebuješ nameščen [Node.js](https://nodejs.org) (različica LTS).

```bash
git clone https://github.com/Aljazeslav/recepti.git
cd recepti
npm install
npm run dev
```

Aplikacija se odpre na naslovu `http://localhost:5173`.

Drugi ukazi:

```bash
npm run lint    # preveri kodo
npm run build   # izdela produkcijsko različico v mapo dist
```
