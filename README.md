# Calculator rate apartament

Aplicație web pentru estimarea unui plan de plată pe 1, 2 sau 3 ani, cu principal egal și rate descrescătoare.

## Formula

- Valoarea finanțată fără TVA = valoarea introdusă fără TVA − avans
- Principal lunar = valoarea finanțată / numărul de luni
- Cost lunar pentru plata eșalonată = soldul fără TVA × 17% / 12
- TVA lunar = (principal + cost lunar) × 21%
- Rata lunară = principal + cost lunar + TVA

Costul total al eșalonării este inclus în valoarea finală fără TVA, apoi se adaugă TVA 21%. Calculatorul este orientativ și comunică separat costul plății eșalonate.

## Rulare locală

Deschide `index.html` cu un server static local. Nu există dependențe de producție.

## Teste și build

```bash
npm test
npm run build
```

## Publicare

Proiectul este pregătit pentru import direct în Vercel. După publicarea repository-ului pe GitHub, selectează repository-ul în Vercel; setările de build sunt deja în `vercel.json`.
