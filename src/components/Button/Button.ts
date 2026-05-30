import "./button.css";

// Typ vzhľadu tlačidla
type ButtonVariant = "primary" | "delete" | "nav";

// Rozhranie pre možnosti tlačidla
interface ButtonOptions {
  text: string;
  variant?: ButtonVariant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

export class Button {
  constructor(private options: ButtonOptions) {}

  render(): HTMLButtonElement {
    const button = document.createElement("button");

    button.type = this.options.type || "button";
    // Nastavenie triedy pre vzhľad tlačidla
    button.className = `app-button ${this.options.variant || "primary"} ${this.options.className || ""}`;
    // Nastavenie textu tlačidla  
    button.textContent = this.options.text;

    if (this.options.onClick) {
      button.addEventListener("click", this.options.onClick);
    }

    return button;
  }
}