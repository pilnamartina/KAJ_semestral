export type Route = "home" | "new" | "stats";

export class Router {
  private app: HTMLElement;
  private routes: Record<Route, () => void>;

  public currentRoute: Route = "home";
  public onChange?: () => void;

  constructor(app: HTMLElement, routes: Record<Route, () => void>) {
  this.app = app;
  this.routes = routes;

  if (!location.hash) {
    history.replaceState({}, "", "#/home");
  }

  window.addEventListener("popstate", () => this.render());
}

  navigate(route: Route): void {
    history.pushState({}, "", `#/${route}`);
    this.render();
  }

  render(): void {
    const route = this.getRoute();
    this.currentRoute = route;

    this.app.replaceChildren();
    this.routes[route]();

    this.onChange?.();
  }

  private getRoute(): Route {
    const hash = location.hash.replace("#/", "");

    if (hash === "new") return "new";
    if (hash === "stats") return "stats";

    return "home";
  }
}