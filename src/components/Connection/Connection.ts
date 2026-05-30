import "./connection.css";

// Zobrazí aktuálny stav pripojenia (online/offline) a aktualizuje sa pri zmene stavu
export class ConnectionStatus {
  private element: HTMLParagraphElement;
  private intervalId?: number;

  // Vytvorí element pre zobrazenie stavu pripojenia a nastaví event listenery pre online/offline udalosti
  constructor() {
    this.element = document.createElement("p");
    this.element.className = "connection-status";

    // Aktualizuje stav pripojenia pri načítaní komponentu
    window.addEventListener("online", () => this.update());
    window.addEventListener("offline", () => this.update());

    // Nastaví interval pre pravidelnú aktualizáciu stavu pripojenia každú sekundu
    this.intervalId = window.setInterval(() => {
      this.update();
    }, 1000);

    this.update();
}

  render(): HTMLParagraphElement {
    return this.element;
  }

  // Aktualizuje text a štýl elementu na základe aktuálneho stavu pripojenia
  private update(): void {
    const isOnline = navigator.onLine;

    this.element.textContent = isOnline ? "🟢 Online" : "🔴 Offline";

    this.element.classList.toggle("online", isOnline);
    this.element.classList.toggle("offline", !isOnline);
  }
}