import type { DiaryEntryData } from "./types";

// Kľúč používaný na ukladanie dát do Local Storage
const STORAGE_KEY = "eczema-diary-data";

// Trieda zabezpečujúca prácu s uloženými záznamami
export class StorageService {

  // Načíta všetky uložené záznamy
  static getAll(): DiaryEntryData[] {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as DiaryEntryData[];
    } catch {
      return [];
    }
  }

  // Uloží všetky záznamy do Local Storage
  static saveAll(entries: DiaryEntryData[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }

  // Pridá nový záznam na začiatok zoznamu
  static add(entry: DiaryEntryData): void {
    const entries = this.getAll();
    entries.unshift(entry);
    this.saveAll(entries);
  }

  // Odstráni záznam podľa jeho identifikátora
  static delete(id: string): void {
    const filtered = this.getAll().filter(
      (entry) => entry.id !== id
    );

    this.saveAll(filtered);
  }
}