import "./new-diary.css";

// Konfigurácia tlačidla na vytvorenie nového záznamu
interface NewDiaryButtonOptions {
  onClick: () => void;
}

// Trieda vytvárajúca tlačidlo pre pridanie nového denníkového záznamu
export class NewDiaryButton {
  constructor(private options: NewDiaryButtonOptions) {}

  render(): HTMLButtonElement {
    const button = document.createElement("button");
    button.className = "new-diary";
    button.type = "button";

    const text = document.createElement("span");
    text.textContent = "Write a New diary..";

    const icon = document.createElement("span");
    icon.className = "pencil";
    icon.textContent = "✏️";

    button.append(text, icon);

    // Registrácia udalosti kliknutia
    button.addEventListener("click", this.options.onClick);

    return button;
  }
}