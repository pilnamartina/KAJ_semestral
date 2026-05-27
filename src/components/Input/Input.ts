import "./input.css";

type InputType =
  | "text"
  | "date"
  | "range"
  | "file"
  | "search"
  | "number";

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

export class Input {
  constructor(private options: InputOptions) {}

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

    if (this.options.onInput) {
      input.addEventListener("input", () => {
        this.options.onInput?.(input.value, input);
      });
    }

    if (this.options.onChange) {
      input.addEventListener("change", () => {
        this.options.onChange?.(input);
      });
    }

    wrapper.append(label, input);

    return wrapper;
  }
}