# 🌻 Hjemmeside til chefen — Opsætningsvejledning

Denne guide viser dig trin for trin, hvordan du lægger hjemmesiden op på GitHub Pages (gratis).

---

## Hvad du har fået

| Fil | Hvad den gør |
|-----|-------------|
| `index.html` | Selve hjemmesiden |
| `style.css` | Udseende og farver |
| `script.js` | Login, dato, hilsner og musik |
| `music.mp3` | **DIN sang** (se trin 3) |

---

## Trin 1 — Opret en GitHub-konto (hvis du ikke har én)

1. Gå til **https://github.com**
2. Klik **Sign up** og følg vejledningen
3. Bekræft din e-mail

---

## Trin 2 — Opret et nyt repository

1. Log ind på GitHub
2. Klik på **"+"** øverst til højre → **"New repository"**
3. Giv det et navn, f.eks. `til-chefen`
4. Sæt det til **Public** (kræves for gratis hosting)
5. Klik **"Create repository"**

---

## Trin 3 — Upload filerne

1. Klik på **"uploading an existing file"** (link på den tomme repo-side)
2. Træk og slip disse fire filer ind:
   - `index.html`
   - `style.css`
   - `script.js`
   - Din sang omdøbt til **`music.mp3`** ← VIGTIGT: den skal hedde præcis det
3. Klik **"Commit changes"**

---

## Trin 4 — Slå GitHub Pages til

1. Gå til **Settings** (tandhjul øverst på repository-siden)
2. Scroll ned til **"Pages"** i venstre menu
3. Under **"Source"** → vælg **"Deploy from a branch"**
4. Under **"Branch"** → vælg **main** og **/ (root)**
5. Klik **Save**
6. Vent 1-2 minutter — siden dukker op på:
   `https://DITBRUGERNAVN.github.io/til-chefen/`

---

## Trin 5 — Tilpas koden (valgfrit)

### Skift adgangskode
Åbn `script.js` og find denne linje øverst:
```
const PASSWORD = "venner2024";
```
Skift `venner2024` til din ønskede kode.

### Tilføj flere hilsner
Find dette stykke i `script.js`:
```javascript
const GREETINGS = [
  { text: "...", from: "— Fra os alle" },
  ...
  // ← TILFØJ FLERE HILSNER HER
];
```
Tilføj en ny blok som denne:
```javascript
,{
  text: "Din hilsen her.",
  from: "— Fra X"
}
```

---

## Bemærk om musik

De fleste browsere blokerer automatisk musik, når man åbner en hjemmeside.
Brugeren vil se en knap nederst **"Tryk for at afspille musik"** — ved første klik starter sangen.

---

## Spørgsmål?

Kontakt den person, der lavede hjemmesiden til dig 😊
