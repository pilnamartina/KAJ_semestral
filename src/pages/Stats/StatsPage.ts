import { StorageService } from "../../Storage";
import type { DiaryEntryData } from "../../types";
import { BasePage } from "../BasePage";
import "./stats.css";

// Stránka zobrazujúca štatistiky denníkových záznamov
export class StatsPage extends BasePage {

  // Vykreslí stránku so štatistikami a grafom
  render(): void {
    this.clearRoot();
    const entries = StorageService.getAll();

    const page = this.createPage("stats-page");
    const title = this.createTitle("Štatistiky");

    const statsGrid = this.createStatsGrid(entries);
    const chartCard = this.createChartCard(entries);

    page.append(title, statsGrid, chartCard);
    this.root.appendChild(page);
  }

  // Vytvorí prehľad základných štatistík
  private createStatsGrid(entries: DiaryEntryData[]): HTMLElement {
    const grid = document.createElement("section");
    grid.className = "stats-grid";

    const avg = this.getAverageScore(entries);
    const topTrigger = this.getTopTrigger(entries.flatMap((entry) => entry.triggers));

    grid.append(
      this.createStatCard(String(entries.length), "záznamov"),
      this.createStatCard(`${avg}/10`, "priemerné score"),
      this.createStatCard(topTrigger, "najčastejší spúšťač")
    );

    return grid;
  }

  private createStatCard(value: string, label: string): HTMLElement {
    const article = document.createElement("article");

    const strong = document.createElement("strong");
    strong.textContent = value;

    const span = document.createElement("span");
    span.textContent = label;

    article.append(strong, span);

    return article;
  }

  // Vytvorenie grafu vývoja ekzému
  private createChartCard(entries: DiaryEntryData[]): HTMLElement {
    const card = document.createElement("section");
    card.className = "chart-card";

    const title = document.createElement("h3");
    title.textContent = "Vývoj ekzému";

    const svg = this.createSvgChart(entries);

    card.append(title, svg);

    return card;
  }

  // Vytvorí SVG čiarový graf podľa posledných záznamov
  private createSvgChart(entries: DiaryEntryData[]): SVGSVGElement {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");

    svg.setAttribute("viewBox", "0 0 360 150");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Graf vývoja ekzému");

    // Vytvorenie osi X
    const axisX = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axisX.setAttribute("x1", "25");
    axisX.setAttribute("y1", "125");
    axisX.setAttribute("x2", "335");
    axisX.setAttribute("y2", "125");

    // Vytvorenie osi Y
    const axisY = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axisY.setAttribute("x1", "25");
    axisY.setAttribute("y1", "20");
    axisY.setAttribute("x2", "25");
    axisY.setAttribute("y2", "125");

    svg.append(axisX, axisY);

    // Ak nie sú uložené žiadne záznamy, zobrazí sa text
    if (entries.length === 0) {
      const emptyText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      emptyText.setAttribute("x", "70");
      emptyText.setAttribute("y", "80");
      emptyText.textContent = "Zatiaľ nie sú dáta";
      svg.appendChild(emptyText);
      return svg;
    }

// Zobrazenie maximálne posledných 7 záznamov
const visibleEntries = [...entries].slice(0, 7).reverse();

const chartWidth = 300;
const chartHeight = 90;
const startX = 35;
const startY = 125;

// Výpočet rozostupu bodov na osi X
const stepX = visibleEntries.length > 1 ? chartWidth / (visibleEntries.length - 1) : 0;

// Výpočet súradníc bodov grafu
const points = visibleEntries
  .map((entry, index) => {
    const score = (entry.itchLevel + entry.rednessLevel) / 2;
    const x = startX + index * stepX;
    const y = startY - (score / 10) * chartHeight;

    return `${x},${y}`;
  })
  .join(" ");

// Čiara spájajúca body grafu  
const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
polyline.setAttribute("points", points);
svg.appendChild(polyline);

// Vykreslenie bodov grafu
visibleEntries.forEach((entry, index) => {
  const score = (entry.itchLevel + entry.rednessLevel) / 2;
  const x = startX + index * stepX;
  const y = startY - (score / 10) * chartHeight;

  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  circle.setAttribute("cx", String(x));
  circle.setAttribute("cy", String(y));
  circle.setAttribute("r", "5");

  svg.appendChild(circle);
});

return svg;
  }

  // Vypočíta priemerné skóre zo svrbenia a začervenania
  private getAverageScore(entries: DiaryEntryData[]): number {
    if (entries.length === 0) return 0;

    return Math.round(
      entries.reduce((sum, entry) => sum + entry.itchLevel + entry.rednessLevel, 0) /
        (entries.length * 2)
    );
  }

  // Nájde najčastejšie sa vyskytujúci spúšťač zo všetkých záznamov
  private getTopTrigger(triggers: string[]): string {
    if (triggers.length === 0) return "žiadny";

    const counts: Record<string, number> = {};

    triggers.forEach((trigger) => {
      counts[trigger] = (counts[trigger] || 0) + 1;
    });

    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }
}