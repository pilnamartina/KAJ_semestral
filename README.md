# Spustenie aplikácie

### 1. Naklonovanie repozitára

```bash
git clone https://gitlab.fel.cvut.cz/pilnama2/kaj.git
```

### 2. Prechod do priečinka projektu

```bash
cd kaj
```

### 3. Inštalácia závislostí

```bash
npm install
```

### 4. Spustenie vývojového servera

```bash
npm run dev
```

### 5. Otvorenie aplikácie

Po úspešnom spustení sa v termináli zobrazí adresa podobná:

```txt
http://localhost:5173
```

Túto adresu otvorte v internetovom prehliadači.

---

# Eczema Diary

Jednostránková webová aplikácia (SPA) vytvorená v **TypeScripte**, určená na zaznamenávanie a sledovanie priebehu atopického ekzému. Používateľ môže vytvárať denníkové záznamy, evidovať príznaky, spúšťače, používané krémy, fotografie pokožky a následne sledovať štatistiky vývoja ochorenia.

---

# Cieľ projektu

Cieľom projektu bolo vytvoriť webovú aplikáciu, ktorá má prsktické využitie pre ľudí s ekzémom.

Aplikácia umožňuje:

- evidenciu denníkových záznamov,
- sledovanie intenzity svrbenia a začervenania,
- zaznamenávanie spúšťačov ekzému,
- nahrávanie fotografie pokožky,
- vyhľadávanie v záznamoch,
- zobrazenie štatistík a grafu vývoja stavu,
- fungovanie bez internetového pripojenia pomocou LocalStorage.

---

# Funkcionalita

## Domovská stránka

- zobrazenie posledných záznamov
- vyhľadávanie v záznamoch
- otvorenie detailu záznamu
- odstránenie záznamu

## Nový záznam

Používateľ môže vyplniť:

- dátum
- intenzitu svrbenia
- intenzitu začervenania
- miesta výskytu ekzému
- možné spúšťače
- náladu
- použité krémy
- poznámku
- fotografiu pokožky

## Štatistiky

- počet záznamov
- priemerné skóre ekzému
- najčastejší spúšťač
- SVG graf vývoja ekzému

## Offline režim

Aplikácia funguje aj bez internetového pripojenia.

Stav pripojenia je zobrazovaný komponentom `ConnectionStatus`.

---

# Vlastná Web Componenta

Projekt obsahuje vlastný HTML element:

```html
<eczema-badge score="7"></eczema-badge>
```

Registrácia:

```ts
customElements.define("eczema-badge", EczemaBadge);
```

Komponent automaticky zobrazuje závažnosť ekzému podľa skóre.

---

# SVG graf

Graf v štatistikách je generovaný dynamicky pomocou JavaScriptu a SVG.

---

# Ukladanie dát

Záznamy sa ukladajú pomocou Local Storage:

```ts
localStorage.setItem(...)
localStorage.getItem(...)
```

Používateľské dáta zostávajú zachované aj po obnovení stránky.

---

# Splnenie hodnotiacich kritérií

| Kritérium | Splnené | Kde je použité |
|------------|----------|----------------|
| Dokumentácia | ✅ | README + komentáre v zdrojovom kóde |
| HTML5 Doctype | ✅ | Vite generuje HTML5 dokument |
| Sémantické značky | ✅ | `section`, `article`, `nav`, ,.... |
| SVG grafika | ✅ | `StatsPage.createSvgChart()`, ... |
| Audio / Video | ✅ | `new Audio("/delete.mp3")` |
| Formulárové prvky | ✅ | `input`, `textarea`, `select`, `required`, `placeholder`, `autofocus` |
| Pokročilé selektory CSS | ✅ | `:hover`, `:focus`, kombinátory |
| CSS3 transformácie | ✅ | style.css, home.css,... |
| CSS animácie / transitions | ✅ | button.css, style.css,... |
| Media Queries | ✅ | mobil a obrazovka |
| Nested CSS | ✅ | style.css |
| OOP prístup | ✅ | `BasePage`, ..., dedičnosť |
| JS framework / knižnica | ✅ | Day.js |
| Pokročilé JS API | ✅ | LocalStorage API, FileReader API |
| Funkčná história | ✅ | `history.pushState()`, `history.replaceState()` |
| Ovládanie médií | ✅ | prehrávanie zvuku pri mazaní |
| Offline aplikácia | ✅ | `navigator.onLine`, LocalStorage |
| JS práca so SVG | ✅ | `StatsPage`, `Recents` |
| Webová komponenta | ✅ | `eczema-badge` |

---

# Možné budúce rozšírenia

- editácia existujúcich záznamov,
- export dát do PDF,
- používateľské účty,
- pokročilé štatistiky a grafy.

---