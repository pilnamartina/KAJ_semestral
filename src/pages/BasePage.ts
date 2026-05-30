// Abstraktná základná trieda pre všetky stránky aplikácie
export abstract class BasePage {
  constructor(protected root: HTMLElement) {}

  // Vymaže aktuálny obsah koreňového elementu
  protected clearRoot(): void {
    this.root.replaceChildren();
  }

  // Vytvorí základ stránky
  protected createPage(className?: string): HTMLElement {
    const page = document.createElement("section");
    page.className = className ? `page ${className}` : "page";
    return page;
  }

   // Vytvorí nadpis stránky
  protected createTitle(text: string): HTMLHeadingElement {
    const title = document.createElement("h2");
    title.textContent = text;
    return title;
  }

  
  // Metóda, ktorú musí implementovať každá konkrétna stránka
  abstract render(): void;
}