import type { DiaryEntryData } from "./types";

const STORAGE_KEY = "eczema-diary-data";

export class StorageService {
  static getAll(): DiaryEntryData[] {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      const demo = this.demoData();
      this.saveAll(demo);
      return demo;
    }

    try {
      return JSON.parse(raw) as DiaryEntryData[];
    } catch {
      return [];
    }
  }

  static saveAll(entries: DiaryEntryData[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }

  static add(entry: DiaryEntryData): void {
    const entries = this.getAll();
    entries.unshift(entry);
    this.saveAll(entries);
  }

  static delete(id: string): void {
    const filtered = this.getAll().filter((entry) => entry.id !== id);
    this.saveAll(filtered);
  }

  private static demoData(): DiaryEntryData[] {
    return [
      {
        id: crypto.randomUUID(),
        date: "2026-05-24",
        itchLevel: 2,
        rednessLevel: 3,
        mood: "happy",
        areas: ["hands"],
        triggers: ["počasie"],
        creams: "Hydratačný krém",
        note: "Dnes bola pokožka pokojná.",
        createdAt: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        date: "2026-05-23",
        itchLevel: 6,
        rednessLevel: 5,
        mood: "tired",
        areas: ["arms", "hands"],
        triggers: ["stres", "potenie"],
        creams: "Bariérový krém",
        note: "Večer sa objavilo svrbenie.",
        createdAt: new Date().toISOString()
      }
    ];
  }
}