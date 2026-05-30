import { DiaryEntry } from "../../DiaryEntry";
import { StorageService } from "../../Storage";
import type { Route } from "../../Router";
import { Recents } from "../../components/Recents/Recents";
import { NewDiaryButton } from "../../components/NewDiary/NewDiary";
import { BasePage } from "../BasePage";
import "./home.css";
export class HomePage extends BasePage {

  // Domovská stránka aplikácie
  constructor(root: HTMLElement, private navigate: (route: Route) => void) {
  super(root);
  }

  // Vykreslí domovskú stránku so search boxom, tlačidlom a poslednými záznamami
  render(): void {
    const entries = StorageService.getAll();

    this.clearRoot();

    const section = this.createPage();

    // Vytvorenie vyhľadávacieho poľa
    const searchBox = document.createElement("label");
    searchBox.className = "search-box";

    const searchInput = document.createElement("input");
    searchInput.id = "searchInput";
    searchInput.type = "search";
    searchInput.placeholder = "Search";

    const searchIcon = document.createElement("span");
    searchIcon.textContent = "⌕";

    searchBox.append(searchInput, searchIcon);

    const newDiaryButton = new NewDiaryButton({
      onClick: () => this.navigate("new")
    }).render();

    // Kontajner pre zoznam posledných záznamov
    const recentBoxes = document.createElement("div");
    recentBoxes.id = "recentsRoot";

    section.append(searchBox, newDiaryButton, recentBoxes);
    this.root.appendChild(section);

    // Funkcia na zobrazenie posledných záznamov
    const renderRecents = (query = ""): void => {
      recentBoxes.replaceChildren();

      const recents = new Recents({
        entries,
        onOpen: (entry) => this.openDetail(entry)
      });

      recentBoxes.appendChild(recents.update(entries, query));
    };

    searchInput.addEventListener("input", () => {
      renderRecents(searchInput.value);
    });

    renderRecents();
  }

  // Otvorí detail vybraného záznamu
  private openDetail(entry: DiaryEntry): void {
    const modal = document.createElement("aside");
    modal.className = "detail-modal";

    // Tlačidlo na zatvorenie okna
    const closeButton = document.createElement("button");
    closeButton.className = "close-button";
    closeButton.type = "button";
    closeButton.textContent = "×";

    const title = document.createElement("h2");
    title.textContent = "Detail záznamu";

    // Web komponent zobrazujúci skóre ekzému
    const badge = document.createElement("eczema-badge");
    badge.setAttribute("score", String(entry.score));

    // Textové informácie o zázname
    const date = document.createElement("p");
    date.textContent = `Dátum: ${entry.date}`;

    const areas = document.createElement("p");
    areas.textContent = `Miesta: ${entry.areas.join(", ") || "neuvedené"}`;

    const triggers = document.createElement("p");
    triggers.textContent = `Spúšťače: ${entry.triggers.join(", ") || "žiadne"}`;

    const creams = document.createElement("p");
    creams.textContent = `Krémy: ${entry.creams || "neuvedené"}`;

    const note = document.createElement("p");
    note.textContent = `Poznámka: ${entry.note}`;

    const deleteButtonRoot = document.createElement("div");

    modal.append(
      closeButton,
      title,
      badge,
      date,
      areas,
      triggers,
      creams,
      note
    );

    // Ak má záznam fotku, zobrazí sa v detaile
    if (entry.photo) {
      const photo = document.createElement("img");
      photo.className = "skin-photo";
      photo.src = entry.photo;
      photo.alt = "Fotka pokožky";
      modal.appendChild(photo);
    }

    modal.appendChild(deleteButtonRoot);
    document.body.appendChild(modal);

    // Zatvorenie detailu
    closeButton.addEventListener("click", () => {
      modal.remove();
    });

    // Dynamické načítanie komponentu Button až pri otvorení detailu
    import("../../components/Button/Button").then(({ Button }) => {
      const deleteButton = new Button({
        text: "Vymazať záznam",
        variant: "delete",
        onClick: () => {
          // Zvuk pri vymazaní záznamu
          const sound = new Audio("/delete.mp3");
          sound.volume = 0.4;
          sound.play();

          // Vymazanie záznamu a obnovenie stránky
          StorageService.delete(entry.id);
          modal.remove();
          this.render();
        }
      });

      deleteButtonRoot.appendChild(deleteButton.render());
    });
  }
}