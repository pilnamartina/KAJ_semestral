import { DiaryEntry } from "../DiaryEntry";
import { StorageService } from "../Storage";
import type { Route } from "../Router";
import { Recents } from "../components/Recents/Recents";
import { NewDiaryButton } from "../components/NewDiary/NewDiary";
import "./home.css";

export class HomePage {
  private root: HTMLElement;
  private navigate: (route: Route) => void;

  constructor(root: HTMLElement, navigate: (route: Route) => void) {
    this.root = root;
    this.navigate = navigate;
  }

  render(): void {
    const entries = StorageService.getAll();

    this.root.replaceChildren();

    const section = document.createElement("section");
    section.className = "page";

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

    const recentsRoot = document.createElement("div");
    recentsRoot.id = "recentsRoot";

    section.append(searchBox, newDiaryButton, recentsRoot);
    this.root.appendChild(section);

    const renderRecents = (query = ""): void => {
      recentsRoot.replaceChildren();

      const recents = new Recents({
        entries,
        onOpen: (entry) => this.openDetail(entry)
      });

      recentsRoot.appendChild(recents.update(entries, query));
    };

    searchInput.addEventListener("input", () => {
      renderRecents(searchInput.value);
    });

    renderRecents();
  }

  private openDetail(entry: DiaryEntry): void {
    const modal = document.createElement("aside");
    modal.className = "detail-modal";

    const closeButton = document.createElement("button");
    closeButton.className = "close-button";
    closeButton.type = "button";
    closeButton.textContent = "×";

    const title = document.createElement("h2");
    title.textContent = "Detail záznamu";

    const badge = document.createElement("eczema-badge");
    badge.setAttribute("score", String(entry.score));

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

    if (entry.photo) {
      const photo = document.createElement("img");
      photo.className = "skin-photo";
      photo.src = entry.photo;
      photo.alt = "Fotka pokožky";
      modal.appendChild(photo);
    }

    modal.appendChild(deleteButtonRoot);
    document.body.appendChild(modal);

    closeButton.addEventListener("click", () => {
      modal.remove();
    });

    import("../components/Button/Button").then(({ Button }) => {
      const deleteButton = new Button({
        text: "Vymazať záznam",
        variant: "danger",
        onClick: () => {
          const sound = new Audio("/delete.mp3");
          sound.volume = 0.4;
          sound.play();

          StorageService.delete(entry.id);
          modal.remove();
          this.render();
        }
      });

      deleteButtonRoot.appendChild(deleteButton.render());
    });
  }
}