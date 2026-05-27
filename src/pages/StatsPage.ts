import { StorageService } from "../Storage";

export class StatsPage {
  private root: HTMLElement;

  constructor(root: HTMLElement) {
    this.root = root;
  }

  render(): void {
    const entries = StorageService.getAll();

    const average = entries.length
      ? Math.round(
          entries.reduce((sum, entry) => sum + entry.itchLevel + entry.rednessLevel, 0) /
            (entries.length * 2)
        )
      : 0;

    const triggers = entries.flatMap((entry) => entry.triggers);
    const topTrigger = this.getTopTrigger(triggers);

    this.root.innerHTML = `
      <section class="page">
        <h2>Štatistiky</h2>

        <section class="stats-grid">
          <article>
            <strong>${entries.length}</strong>
            <span>záznamov</span>
          </article>

          <article>
            <strong>${average}/10</strong>
            <span>priemerné score</span>
          </article>

          <article>
            <strong>${topTrigger}</strong>
            <span>najčastejší spúšťač</span>
          </article>
        </section>

        <section class="chart-card">
          <h3>Vývoj ekzému</h3>

          <svg viewBox="0 0 360 150" role="img" aria-label="Graf vývoja ekzému">
            <line x1="25" y1="125" x2="335" y2="125"></line>
            <line x1="25" y1="20" x2="25" y2="125"></line>
            ${this.createSvg(entries)}
          </svg>
        </section>

        <section class="media-card">
          <h3>Relax pri svrbení</h3>
          <p>Krátke audio ako ukážka použitia HTML5 media prvku.</p>

          <audio controls>
            <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3" type="audio/mpeg" />
            Tvoj prehliadač nepodporuje audio.
          </audio>
        </section>
      </section>
    `;
  }

  private getTopTrigger(triggers: string[]): string {
    if (triggers.length === 0) return "žiadny";

    const counts: Record<string, number> = {};

    triggers.forEach((trigger) => {
      counts[trigger] = (counts[trigger] || 0) + 1;
    });

    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }

  private createSvg(entries: ReturnType<typeof StorageService.getAll>): string {
    if (entries.length === 0) {
      return `<text x="70" y="80">Zatiaľ nie sú dáta</text>`;
    }

    const reversed = [...entries].reverse();

    const points = reversed
      .map((entry, index) => {
        const score = (entry.itchLevel + entry.rednessLevel) / 2;
        const x = 40 + index * 55;
        const y = 125 - score * 9;
        return `${x},${y}`;
      })
      .join(" ");

    const circles = reversed
      .map((entry, index) => {
        const score = (entry.itchLevel + entry.rednessLevel) / 2;
        const x = 40 + index * 55;
        const y = 125 - score * 9;

        return `<circle cx="${x}" cy="${y}" r="6"></circle>`;
      })
      .join("");

    return `
      <polyline points="${points}"></polyline>
      ${circles}
    `;
  }
}