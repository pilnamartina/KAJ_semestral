import "./connection.css";

export class ConnectionStatus {
  private element: HTMLParagraphElement;
  private intervalId?: number;

  constructor() {
    this.element = document.createElement("p");
    this.element.className = "connection-status";

    window.addEventListener("online", () => this.update());
    window.addEventListener("offline", () => this.update());

    this.intervalId = window.setInterval(() => {
      this.update();
    }, 1000);

    this.update();
  }

  render(): HTMLParagraphElement {
    return this.element;
  }

  private update(): void {
    const isOnline = navigator.onLine;

    this.element.textContent = isOnline ? "🟢 Online" : "🔴 Offline";

    this.element.classList.toggle("online", isOnline);
    this.element.classList.toggle("offline", !isOnline);
  }
}