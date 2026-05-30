import "./navbar.css";

// Typ reprezentujúci jednu položku navigácie
export type NavItem = {
  label: string;
  route: string;
};

// Konfigurácia navigačného panela
interface NavbarOptions {
  items: NavItem[];
  activeRoute: string;
  onNavigate: (route: string) => void;
}

// Trieda vytvárajúca navigačný panel aplikácie
export class Navbar {
  constructor(private options: NavbarOptions) {}

  render(): HTMLElement {
    const nav = document.createElement("nav");

    nav.className = "navbar";

    // Vytvorenie tlačidla pre každú položku navigácie
    this.options.items.forEach((item) => {
      const button = document.createElement("button");

      button.textContent = item.label;

      // Označenie aktívnej stránky
      button.className = `
        navbar-button
        ${item.route === this.options.activeRoute ? "active" : ""}
      `;

      // Navigácia po kliknutí na tlačidlo
      button.addEventListener("click", () => {
        this.options.onNavigate(item.route);
      });

      nav.appendChild(button);
    });

    return nav;
  }
}