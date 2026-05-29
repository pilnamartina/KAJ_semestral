export abstract class BasePage {
  constructor(protected root: HTMLElement) {}

  protected clearRoot(): void {
    this.root.replaceChildren();
  }

  protected createPage(className?: string): HTMLElement {
    const page = document.createElement("section");
    page.className = className ? `page ${className}` : "page";
    return page;
  }

  protected createTitle(text: string): HTMLHeadingElement {
    const title = document.createElement("h2");
    title.textContent = text;
    return title;
  }

  abstract render(): void;
}