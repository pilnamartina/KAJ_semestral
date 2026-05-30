import "./input.css";

// Typy vstupov podporované v Input
type InputType =
  | "text"
  | "date"
  | "range"
  | "file"
  | "search"
  | "number";

  // Rozhranie pro možnosti konfigurácie vstupu
interface InputOptions {
  id: string;
  label: string;
  type?: InputType;
  value?: string;
  placeholder?: string;
  required?: boolean;
  autofocus?: boolean;
  min?: string;
  max?: string;
  accept?: string;
  onInput?: (value: string, input: HTMLInputElement) => void;
  onChange?: (input: HTMLInputElement) => void;
}

// Trieda na vytvorenie znovupoužiteľného vstupného poľa
export class Input {
  constructor(private options: InputOptions) {}

  // Vytvorí a vráti vstupné pole s popisom
  render(): HTMLLabelElement {
    const wrapper = document.createElement("label");
    wrapper.className = "app-input";

    const label = document.createElement("span");
    label.className = "app-input-label";
    label.textContent = this.options.label;

    const input = document.createElement("input");

    input.id = this.options.id;
    input.type = this.options.type || "text";

    if (this.options.value !== undefined) {
      input.value = this.options.value;
    }

    if (this.options.placeholder) {
      input.placeholder = this.options.placeholder;
    }

    if (this.options.required) {
      input.required = true;
    }

    if (this.options.autofocus) {
      input.autofocus = true;
    }

    if (this.options.min) {
      input.min = this.options.min;
    }

    if (this.options.max) {
      input.max = this.options.max;
    }

    if (this.options.accept) {
      input.accept = this.options.accept;
    }

    // Registrácia udalosti pri zadávaní hodnoty
    if (this.options.onInput) {
      input.addEventListener("input", () => {
        this.options.onInput?.(input.value, input);
      });
    }

    // Registrácia udalosti pri zmene hodnoty
    if (this.options.onChange) {
      input.addEventListener("change", () => {
        this.options.onChange?.(input);
      });
    }

    wrapper.append(label, input);

    return wrapper;
  }
}