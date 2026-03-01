# HCC ABRUD - Liceul Teoretic Abrud

Website profesional pentru Liceul Teoretic "HCC ABRUD" Abrud, Alba.

## 📋 Descripție Proiect

Proiectul ATESTAT2 este o refacere completă și modernizare a website-ului liceului cu accent pe:
- **Cod curat și eficient** - CSS consolidat, HTML semantic
- **Layout responsive** - Funcționează pe desktop, tablet și mobil
- **Header/Footer fix** - Mereu vizibile, fără spații goale
- **Animații moderne** - Efecte smooth și plăcute
- **Navigare ușoară** - Grid de navigare pe pagina principală

## 📁 Structura Proiectului

```
ATESTAT2/
├── index.html                 # Pagina principală cu grid de navigare
├── css/
│   └── styles.css            # CSS consolidat (770+ linii cu media queries)
├── images/
│   ├── mail.png              # Iconiță email
│   ├── location.png          # Iconiță locație
│   └── web.png               # Iconiță web
├── pages/
│   ├── A1_elev.html          # Birou Executiv clasa A1 (24 membri)
│   ├── personal.html         # Personal didactic (24 membri)
│   ├── conducere.html        # Conducerea școlii (2 directori)
│   ├── consiliul.html        # Consiliul Elevilor (12 membri)
│   ├── contact.html          # Pagina de contact cu 3 carduri
│   ├── despre.html           # Informații despre liceul
│   ├── elevi.html            # Pagina pentru elevi
│   ├── galerie.html          # Galerie foto (8 placeholder-uri)
│   ├── noutati.html          # Noutăți și anunțuri (8 articole)
│   ├── avizier.html          # Avizier cu informații importante (8 anunțuri)
│   ├── olimpiciiNostri.html  # Realizări și performanțe ale elevilor
│   ├── ofertaEducationala.html # Programe și oferă educațională
│   ├── ROSE.html             # Platformă online de învățare
│   └── deInteres.html        # Resurse și link-uri utile
└── script.js                 # JavaScript pentru funcționalități
```

## 🎨 Design & Culori

| Culoare | Cod | Utilizare |
|---------|-----|-----------|
| Purple Dark | #32213A | Background, text principal |
| Purple Light | #B3B1D1 | Borders, accente |
| Gray | #52405a | Text secondary |
| Light | #ededed | Text light, contrast |

## ⚙️ Caracteristici Tehnice

### CSS
- **CSS Variables** - Ușor de customizat tema
- **Flexbox & Grid** - Layout modern și responsive
- **Animații** - 4 animații principale (fadeInUp, fadeIn, slideDown, slideUp)
- **Media Queries** - 3 breakpoint-uri (1024px, 768px, 480px)
- **Box Shadows & Transitions** - Efecte smooth pe hover

### HTML
- **Semantic HTML5** - header, main, footer, article, section
- **Mobile Viewport** - Meta viewport pentru responsive design
- **Google Fonts** - Font "Inter" pentru tipografie profesională

### JavaScript
- **Menu Toggle** - Deschidere/Închidere meniu
- **Event Listeners** - Click outside, ESC key, links
- **Event Propagation** - stopPropagation și preventDefault

## 📱 Responsive Design

Proiectul funcționează pe toate dimensiunile de ecran:
- **Desktop** (1024px+) - Grid complet 4 coloane
- **Tablet** (768px-1024px) - Grid 2-3 coloane
- **Mobile** (320px-768px) - Grid 1-2 coloane, font mai mic

## 🚀 Pagini Principale

| Pagină | Descriere | Conținut |
|--------|-----------|----------|
| index.html | Pagina principală | 14 carduri de navigare |
| personal.html | Personal didactic | Grid 4x6 (24 membri) |
| conducere.html | Conducerea școlii | 2 carduri mari + descriere |
| consiliul.html | Consiliul Elevilor | Grid 4x3 (12 membri) |
| A1_elev.html | Birou Executiv A1 | Grid 4x6 (24 membri) |
| contact.html | Contact | 3 carduri (email, telefon, adresă) |
| despre.html | Despre liceul | 6 secțiuni informative |
| galerie.html | Galerie foto | 8 placeholder-uri foto |
| noutati.html | Noutăți | 8 articole cu dată |
| avizier.html | Avizier | 8 anunțuri importante |
| elevi.html | Pentru elevi | Info consiliu și activități |
| olimpiciiNostri.html | Olimpici | 7 secțiuni cu performanțe |
| ofertaEducationala.html | Ofertă | 5 secțiuni programe |
| ROSE.html | Platformă online | 7 secțiuni suport |
| deInteres.html | Resurse utile | 8 secțiuni cu link-uri |

## 🎯 Animații Implementate

```css
@keyframes fadeInUp    /* Fade in cu slide up */
@keyframes fadeIn      /* Simple fade in */
@keyframes slideDown   /* Slide din top */
@keyframes slideUp     /* Slide către top */
```

Hovere pe carduri:
- Translate Y (-8px în sus)
- Box shadow mai mare
- Scale pe icoane (1.1x)
- Transform pe text

## 🔒 Header/Footer Fix

- **Header** - Position fixed, top: 0, z-index: 1000, height: 90px
- **Footer** - Position fixed, bottom: 0, z-index: 999, height: 110px
- **Main** - padding-top: 110px, padding-bottom: 120px
- **Result** - Fără spații goale, conținut dinamic

## 🛠️ Optimization

- Consolidat 6 CSS files → 1 file (styles.css)
- Reusable classes (.card, .nav-card, .description-box, etc.)
- DRY (Don't Repeat Yourself) principle
- Minimal inline styles
- Efficient selectors

## 📞 Informații Contact

**Liceul Teoretic "HCC ABRUD"**
- Tel: 0258 780 623
- Email: hcc.abrud@yahoo.com
- Adresă: Str. Republicii, nr. 18, 515100, Abrud, Alba
- Coordonate GPS: 46.265200, 23.082662

## 🎓 Note Implementare

### Buguri Rezolvate în Refactoring
✅ Header/footer se afișau inconstant
✅ Spații goale intre header și conținut
✅ Inconsistență styling între pagini
✅ Layout issues pe mobile
✅ Animații care creeau layout shifts
✅ Responsivitate defectuoasă pe tableta

### Îmbunătățiri Aduse
✅ Cod mai curat cu CSS variables
✅ Header și footer fix mereu vizibile
✅ Conținut dinamic se adaptează
✅ Animații moderne fără bugs
✅ Design responsive profesional
✅ Performance optimizat
✅ Semantic HTML5
✅ Accesibilitate îmbunătățită

## 👨‍💻 Tehnologii Utilizate

- **HTML5** - Semantic markup
- **CSS3** - Modern styling, Grid, Flexbox, Animations
- **JavaScript (Vanilla)** - Event handling
- **Google Fonts** - Inter font family
- **Responsive Design** - Mobile-first approach

## 📄 Licență

Proiect educațional pentru Liceul Teoretic "HCC ABRUD"

---

**Versiune:** 2.0 (Refactoring ATESTAT2)
**Data:** Decembrie 2024
**Status:** ✅ Complet și funcțional
