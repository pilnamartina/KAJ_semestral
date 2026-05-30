import "./style.css";
import "./WebComponents";
import { Router, type Route } from "./Router";
import { HomePage } from "./pages/Home/HomePage";
import { FormPage } from "./pages/Form/FormPage";
import { StatsPage } from "./pages/Stats/StatsPage";
import { Navbar } from "./components/Navbar/Navbar";
import { ConnectionStatus } from "./components/Connection/Connection";

// Hlavný element aplikácie
const app = document.querySelector("#app") as HTMLElement;

// Vytvorenie základnej HTML štruktúry aplikácie
app.innerHTML = `
  <div class="phone">
    <header class="topbar">
      <h1>Eczema Diary</h1>
    </header>

    <div id="navbarRoot"></div>
    <main id="pageRoot"></main>
  </div>
`;

// Elementy, do ktorých sa vykresľuje navigácia a obsah stránky
const pageRoot = document.querySelector("#pageRoot") as HTMLElement;
const navbarRoot = document.querySelector("#navbarRoot") as HTMLElement;

// Inicializácia routera a priradenie stránok ku konkrétnym cestám
const router = new Router(pageRoot, {
  home: () => new HomePage(pageRoot, (route) => router.navigate(route)).render(),
  new: () => new FormPage(pageRoot, (route) => router.navigate(route)).render(),
  stats: () => new StatsPage(pageRoot).render()
});

// Zobrazenie stavu internetového pripojenia
const connectionStatus = new ConnectionStatus();
document.querySelector(".topbar")?.after(connectionStatus.render());

// Vykreslenie navigačného panela podľa aktuálnej stránky
function renderNavbar(): void {
  navbarRoot.replaceChildren();

  const navbar = new Navbar({
    activeRoute: router.currentPage,
    onNavigate: (route) => router.navigate(route as Route),
    items: [
      { label: "Home", route: "home" },
      { label: "New", route: "new" },
      { label: "Stats", route: "stats" }
    ]
  });

  navbarRoot.appendChild(navbar.render());
}

// Pri zmene stránky sa znovu vykreslí navigácia
router.onChange = renderNavbar;

// Počiatočné vykreslenie navigácie a aktuálnej stránky
renderNavbar();
router.render();