// Definícia dostupných ciest aplikácie
export type Route = "home" | "new" | "stats";

// Trieda zabezpečujúca navigáciu medzi stránkami
export class Router {
  private app: HTMLElement;
  private routes: Record<Route, () => void>;

  // Aktuálne zobrazená stránka
  public currentPage: Route = "home";

  // Funkcia volaná pri zmene stránky
  public onChange?: () => void;

  constructor(app: HTMLElement, routes: Record<Route, () => void>) {
  this.app = app;
  this.routes = routes;

  // Nastavenie predvolenej adresy pri prvom spustení
  if (!location.hash) {
    history.replaceState({}, "", "#/home");
  }

  // Reakcia na pohyb v histórii prehliadača
  window.addEventListener("popstate", () => this.render());
  }

  // Prechod na novú stránku
  navigate(route: Route): void {
    history.pushState({}, "", `#/${route}`);
    this.render();
  }

  // Vykreslenie aktuálnej stránky podľa URL adresy
  render(): void {
    const route = this.getRoute();
    this.currentPage = route;

    this.app.replaceChildren();
    this.routes[route]();

    this.onChange?.();
  }

  // Získanie aktuálnej cesty z URL hash
  private getRoute(): Route {
    const hash = location.hash.replace("#/", "");

    if (hash === "new") return "new";
    if (hash === "stats") return "stats";

    return "home";
  }
}