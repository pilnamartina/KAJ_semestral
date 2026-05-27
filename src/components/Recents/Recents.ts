import { DiaryEntry } from "../../DiaryEntry";
import type { DiaryEntryData } from "../../types";
import "./recents.css";

interface RecentsOptions {
  entries: DiaryEntryData[];
  onOpen: (entry: DiaryEntry) => void;
}

export class Recents {
  private entries: DiaryEntry[];

  constructor(private options: RecentsOptions) {
    this.entries = options.entries.map((entry) => new DiaryEntry(entry));
  }

  render(): HTMLElement {
    const section = document.createElement("section");
    section.className = "recents";

    section.innerHTML = `
      <h2>Recents</h2>
      <section class="cards"></section>
    `;

    const cards = section.querySelector(".cards") as HTMLElement;

    this.entries.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "diary-card";

      card.innerHTML = `
        <span class="card-icon">${entry.icon}</span>
        <div>
          <h3>${this.formatDate(entry.date)}</h3>
          <p>${entry.status}</p>
        </div>
        <span class="arrow">›</span>
      `;

      card.addEventListener("click", () => this.options.onOpen(entry));
      cards.appendChild(card);
    });

    return section;
  }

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

  private formatDate(value: string): string {
    return new Intl.DateTimeFormat("sk-SK", {
      weekday: "long",
      day: "numeric",
      month: "long"
    }).format(new Date(value));
  }
}