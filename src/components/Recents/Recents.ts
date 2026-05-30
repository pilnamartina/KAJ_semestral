import { DiaryEntry } from "../../DiaryEntry";
import type { DiaryEntryData } from "../../types";
import "./recents.css";

// Knižnica dayjs pre formátovanie a čas
import dayjs from "dayjs";
import "dayjs/locale/sk";
dayjs.locale("sk");
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

// Rozhranie pre možnosti komponentu Recents
interface RecentsOptions {
  entries: DiaryEntryData[];
  onOpen: (entry: DiaryEntry) => void;
}

// Typ pre ikonku podla stavu z formulara
type IconType = "low" | "medium" | "high";

// Trieda zobrazujúca posledné denníkové záznamy
export class Recents {
  private entries: DiaryEntry[];

  constructor(private options: RecentsOptions) {
    // Premena dát na objekty DiaryEntry
    this.entries = options.entries.map((entry) => new DiaryEntry(entry));
  }

  render(): HTMLElement {
    const section = document.createElement("section");
    section.className = "recents";

    const title = document.createElement("h2");
    title.textContent = "Recents";

    const cards = document.createElement("section");
    cards.className = "cards";

    // Vytvorenie karty pre každý záznam
    this.entries.forEach((entry) => {
      const card = this.createCard(entry);
      cards.appendChild(card);
    });

    section.append(title, cards);

    return section;
  }

  // Vyfiltruje záznamy podľa vyhľadávaného textu
  update(entries: DiaryEntryData[], query: string): HTMLElement {
    const filtered = entries.filter((entry) => {
      const text = `${entry.date} ${entry.note} ${entry.triggers.join(" ")} ${entry.creams}`.toLowerCase();
      return text.includes(query.toLowerCase());
    });

    return new Recents({
      entries: filtered,
      onOpen: this.options.onOpen
    }).render();
  }

  // Vytvorí jednu kartu denníkového záznamu
  private createCard(entry: DiaryEntry): HTMLElement {
    const card = document.createElement("article");
    card.className = "diary-card";

    const icon = this.createIcon(entry.iconType);

    const content = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = this.formatDate(entry.date);

    const status = document.createElement("p");
    status.textContent = entry.status;

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "›";

    card.append(icon, content, arrow);

    // Otvorí detail záznamu
    card.addEventListener("click", () => {
      this.options.onOpen(entry);
    });

    // Relatívny dátum, napr. „pred 3 dňami“
    const relativeDate = document.createElement("small");
    relativeDate.textContent = dayjs(entry.date).fromNow();

    content.append(title, relativeDate, status);

    return card;
  }

  // Vytvorí SVG ikonku podľa typu záznamu
  private createIcon(type: IconType): SVGSVGElement {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");

    svg.setAttribute("viewBox", "0 0 64 64");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("card-svg-icon", `card-svg-icon-${type}`);

    for (let i = 0; i < 6; i++) {
      const petal = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");

      petal.setAttribute("cx", "32");
      petal.setAttribute("cy", "14");
      petal.setAttribute("rx", "8");
      petal.setAttribute("ry", "14");
      petal.setAttribute("transform", `rotate(${i * 60} 32 32)`);
      petal.classList.add("svg-petal");

      svg.appendChild(petal);
    }

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");

    circle.setAttribute("cx", "32");
    circle.setAttribute("cy", "32");
    circle.setAttribute("r", "10");
    circle.classList.add("svg-center");

    svg.appendChild(circle);

    if (type === "high") {
      const mark = document.createElementNS("http://www.w3.org/2000/svg", "text");

      mark.setAttribute("x", "32");
      mark.setAttribute("y", "39");
      mark.setAttribute("text-anchor", "middle");
      mark.classList.add("svg-mark");
      mark.textContent = "!";

      svg.appendChild(mark);
    }

    return svg;
  }

  // formátuje dátum
  private formatDate(value: string): string {
  return dayjs(value).format("dddd D. MMMM");
  }
}