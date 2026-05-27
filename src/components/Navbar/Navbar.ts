import "./navbar.css";

export type NavItem = {
  label: string;
  route: string;
};

interface NavbarOptions {
  items: NavItem[];
  activeRoute: string;
  onNavigate: (route: string) => void;
}

export class Navbar {
  constructor(private options: NavbarOptions) {}

  render(): HTMLElement {
    const nav = document.createElement("nav");

    nav.className = "navbar";

    this.options.items.forEach((item) => {
      const button = document.createElement("button");

      button.textContent = item.label;

      button.className = `
        navbar-button
        ${item.route === this.options.activeRoute ? "active" : ""}
      `;

      button.addEventListener("click", () => {
        this.options.onNavigate(item.route);
      });

      nav.appendChild(button);
    });

    return nav;
  }
}