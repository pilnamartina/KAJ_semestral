import "./new-diary.css";

interface NewDiaryButtonOptions {
  onClick: () => void;
}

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

    button.addEventListener("click", this.options.onClick);

    return button;
  }
}