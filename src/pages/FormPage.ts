import { StorageService } from "../Storage";
import type { DiaryEntryData, Mood, SkinArea } from "../types";
import type { Route } from "../Router";
import { Input } from "../components/Input/Input";
import { Button } from "../components/Button/Button";
import "./form.css";

export class FormPage {
  private root: HTMLElement;
  private navigate: (route: Route) => void;
  private photo?: string;

  constructor(root: HTMLElement, navigate: (route: Route) => void) {
    this.root = root;
    this.navigate = navigate;
  }

  render(): void {
    this.root.replaceChildren();

    const section = document.createElement("section");
    section.className = "page";

    const title = document.createElement("h2");
    title.textContent = "Nový záznam";

    const form = document.createElement("form");
    form.className = "entry-form";
    form.id = "entryForm";

    const today = new Date().toISOString().slice(0, 10);

    form.append(
      new Input({
        id: "date",
        label: "Dátum",
        type: "date",
        value: today,
        required: true,
        autofocus: true
      }).render(),

      new Input({
        id: "itchLevel",
        label: "Svrbenie: 3/10",
        type: "range",
        value: "3",
        min: "1",
        max: "10",
        onInput: (value, input) => {
          const label = input.closest(".app-input")?.querySelector(".app-input-label");
          if (label) label.textContent = `Svrbenie: ${value}/10`;
        }
      }).render(),

      new Input({
        id: "rednessLevel",
        label: "Začervenanie: 3/10",
        type: "range",
        value: "3",
        min: "1",
        max: "10",
        onInput: (value, input) => {
          const label = input.closest(".app-input")?.querySelector(".app-input-label");
          if (label) label.textContent = `Začervenanie: ${value}/10`;
        }
      }).render(),

      this.createCheckboxGroup("Miesta výskytu", "area", [
        ["face", "Tvár"],
        ["hands", "Ruky"],
        ["arms", "Predlaktia"],
        ["legs", "Nohy"],
        ["body", "Telo"]
      ]),

      this.createCheckboxGroup("Možné spúšťače", "trigger", [
        ["stres", "Stres"],
        ["jedlo", "Jedlo"],
        ["počasie", "Počasie"],
        ["kozmetika", "Kozmetika"],
        ["potenie", "Potenie"]
      ]),

      this.createMoodSelect(),

      new Input({
        id: "creams",
        label: "Použité krémy alebo lieky",
        type: "text",
        placeholder: "napr. hydratačný krém"
      }).render(),

      this.createTextarea(),

      new Input({
        id: "photo",
        label: "Fotka pokožky",
        type: "file",
        accept: "image/*",
        onChange: (input) => this.loadPhoto(input)
      }).render(),

      new Button({
        text: "Uložiť záznam",
        variant: "primary",
        type: "submit"
      }).render()
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      this.saveEntry();
    });

    section.append(title, form);
    this.root.appendChild(section);
  }

  private createCheckboxGroup(
    legendText: string,
    name: string,
    options: [string, string][]
  ): HTMLFieldSetElement {
    const fieldset = document.createElement("fieldset");

    const legend = document.createElement("legend");
    legend.textContent = legendText;

    fieldset.appendChild(legend);

    options.forEach(([value, labelText]) => {
      const label = document.createElement("label");
      label.className = "chip";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = name;
      input.value = value;

      label.append(input, document.createTextNode(labelText));
      fieldset.appendChild(label);
    });

    return fieldset;
  }

  private createMoodSelect(): HTMLLabelElement {
    const label = document.createElement("label");
    label.textContent = "Nálada";

    const select = document.createElement("select");
    select.id = "mood";

    const moods: [Mood, string][] = [
      ["happy", "Dobrá"],
      ["ok", "Normálna"],
      ["sad", "Smutná"],
      ["tired", "Unavená"]
    ];

    moods.forEach(([value, text]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = text;

      if (value === "ok") {
        option.selected = true;
      }

      select.appendChild(option);
    });

    label.appendChild(select);

    return label;
  }

  private createTextarea(): HTMLLabelElement {
    const label = document.createElement("label");
    label.textContent = "Poznámka";

    const textarea = document.createElement("textarea");
    textarea.id = "note";
    textarea.required = true;
    textarea.minLength = 3;
    textarea.placeholder = "Ako sa dnes cítila pokožka?";

    label.appendChild(textarea);

    return label;
  }

  private loadPhoto(input: HTMLInputElement): void {
    const file = input.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.photo = String(reader.result);
    };

    reader.readAsDataURL(file);
  }

  private saveEntry(): void {
    const date = this.getInputValue("date");
    const itchLevel = Number(this.getInputValue("itchLevel"));
    const rednessLevel = Number(this.getInputValue("rednessLevel"));
    const mood = this.getSelectValue("mood") as Mood;
    const creams = this.getInputValue("creams");
    const note = this.getTextareaValue("note");

    const areas = this.getCheckedValues("area") as SkinArea[];
    const triggers = this.getCheckedValues("trigger");

    const entry: DiaryEntryData = {
      id: crypto.randomUUID(),
      date,
      itchLevel,
      rednessLevel,
      mood,
      areas,
      triggers,
      creams,
      note,
      photo: this.photo,
      createdAt: new Date().toISOString()
    };

    StorageService.add(entry);
    this.navigate("home");
  }

  private getInputValue(id: string): string {
    return (document.querySelector(`#${id}`) as HTMLInputElement).value;
  }

  private getSelectValue(id: string): string {
    return (document.querySelector(`#${id}`) as HTMLSelectElement).value;
  }

  private getTextareaValue(id: string): string {
    return (document.querySelector(`#${id}`) as HTMLTextAreaElement).value;
  }

  private getCheckedValues(name: string): string[] {
    return Array.from(
      document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)
    ).map((input) => input.value);
  }
}