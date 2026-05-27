import "./web-components.css";

class EczemaBadge extends HTMLElement {
  static get observedAttributes(): string[] {
    return ["score"];
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  private render(): void {
    const score = Number(this.getAttribute("score") || "0");

    const badge = document.createElement("span");
    badge.className = `eczema-badge ${this.getSeverityClass(score)}`;
    badge.textContent = `Eczema score: ${score}/10 – ${this.getSeverityText(score)}`;

    this.replaceChildren(badge);
  }

  private getSeverityText(score: number): string {
    if (score <= 3) return "nízke";
    if (score <= 6) return "stredné";
    return "vysoké";
  }

  private getSeverityClass(score: number): string {
    if (score <= 3) return "eczema-badge-low";
    if (score <= 6) return "eczema-badge-medium";
    return "eczema-badge-high";
  }
}

customElements.define("eczema-badge", EczemaBadge);