import { StorageService } from "../../Storage";
import type { DiaryEntryData } from "../../types";
import "./stats.css";

export class StatsPage {
  constructor(private root: HTMLElement) {}

  render(): void {
    this.root.replaceChildren();

    const entries = StorageService.getAll();

    const page = document.createElement("section");
    page.className = "page stats-page";

    const title = document.createElement("h2");
    title.textContent = "Štatistiky";

    const statsGrid = this.createStatsGrid(entries);
    const chartCard = this.createChartCard(entries);

    page.append(title, statsGrid, chartCard);
    this.root.appendChild(page);
  }

  private createStatsGrid(entries: DiaryEntryData[]): HTMLElement {
    const grid = document.createElement("section");
    grid.className = "stats-grid";

    const average = this.getAverageScore(entries);
    const topTrigger = this.getTopTrigger(entries.flatMap((entry) => entry.triggers));

    grid.append(
      this.createStatCard(String(entries.length), "záznamov"),
      this.createStatCard(`${average}/10`, "priemerné score"),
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

  private createChartCard(entries: DiaryEntryData[]): HTMLElement {
    const card = document.createElement("section");
    card.className = "chart-card";

    const title = document.createElement("h3");
    title.textContent = "Vývoj ekzému";

    const svg = this.createSvgChart(entries);

    card.append(title, svg);

    return card;
  }

  private createSvgChart(entries: DiaryEntryData[]): SVGSVGElement {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");

    svg.setAttribute("viewBox", "0 0 360 150");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Graf vývoja ekzému");

    const axisX = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axisX.setAttribute("x1", "25");
    axisX.setAttribute("y1", "125");
    axisX.setAttribute("x2", "335");
    axisX.setAttribute("y2", "125");

    const axisY = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axisY.setAttribute("x1", "25");
    axisY.setAttribute("y1", "20");
    axisY.setAttribute("x2", "25");
    axisY.setAttribute("y2", "125");

    svg.append(axisX, axisY);

    if (entries.length === 0) {
      const emptyText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      emptyText.setAttribute("x", "70");
      emptyText.setAttribute("y", "80");
      emptyText.textContent = "Zatiaľ nie sú dáta";
      svg.appendChild(emptyText);
      return svg;
    }

    const visibleEntries = [...entries].slice(0, 7).reverse();

const chartWidth = 300;
const chartHeight = 90;
const startX = 35;
const startY = 125;
const stepX =
  visibleEntries.length > 1 ? chartWidth / (visibleEntries.length - 1) : 0;

const points = visibleEntries
  .map((entry, index) => {
    const score = (entry.itchLevel + entry.rednessLevel) / 2;
    const x = startX + index * stepX;
    const y = startY - (score / 10) * chartHeight;

    return `${x},${y}`;
  })
  .join(" ");

const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
polyline.setAttribute("points", points);
svg.appendChild(polyline);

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

  private getAverageScore(entries: DiaryEntryData[]): number {
    if (entries.length === 0) return 0;

    return Math.round(
      entries.reduce((sum, entry) => sum + entry.itchLevel + entry.rednessLevel, 0) /
        (entries.length * 2)
    );
  }

  private getTopTrigger(triggers: string[]): string {
    if (triggers.length === 0) return "žiadny";

    const counts: Record<string, number> = {};

    triggers.forEach((trigger) => {
      counts[trigger] = (counts[trigger] || 0) + 1;
    });

    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }
}