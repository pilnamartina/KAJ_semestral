import "./button.css";

type ButtonVariant = "primary" | "danger" | "nav";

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
    button.className = `app-button ${this.options.variant || "primary"} ${this.options.className || ""}`;
    button.textContent = this.options.text;

    if (this.options.onClick) {
      button.addEventListener("click", this.options.onClick);
    }

    return button;
  }
}