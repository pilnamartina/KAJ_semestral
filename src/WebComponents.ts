import "./web-components.css";

// Vlastný web komponent zobrazujúci skóre ekzému
class EczemaBadge extends HTMLElement {
  
  // Atribúty, pri ktorých sa má komponent automaticky aktualizovať
  static get attr(): string[] {
    return ["score"];
  }

  // Vykreslenie komponentu po vložení do DOM
  connectedCallback(): void {
    this.render();
  }

  // Aktualizácia komponentu pri zmene atribútu
  attributeChangedCallback(): void {
    this.render();
  }

  // Vytvorenie obsahu komponentu podľa aktuálneho skóre
  private render(): void {
    const score = Number(this.getAttribute("score") || "0");

    const badge = document.createElement("span");
    badge.className = `eczema-badge ${this.getSeverityClass(score)}`;
    badge.textContent = `Eczema score: ${score}/10 – ${this.getSeverityText(score)}`;

    this.replaceChildren(badge);
  }

  // Určenie textového označenia závažnosti
  private getSeverityText(score: number): string {
    if (score <= 3) return "nízke";
    if (score <= 6) return "stredné";
    return "vysoké";
  }

  // Určenie CSS triedy podľa závažnosti
  private getSeverityClass(score: number): string {
    if (score <= 3) return "eczema-badge-low";
    if (score <= 6) return "eczema-badge-medium";
    return "eczema-badge-high";
  }
}


// Registrácia vlastného HTML elementu <eczema-badge>
customElements.define("eczema-badge", EczemaBadge);