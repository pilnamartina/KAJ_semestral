import type { DiaryEntryData, Mood, SkinArea } from "./types";

export class DiaryEntry implements DiaryEntryData {
  id: string;
  date: string;
  itchLevel: number;
  rednessLevel: number;
  mood: Mood;
  areas: SkinArea[];
  triggers: string[];
  creams: string;
  note: string;
  photo?: string;
  createdAt: string;

  constructor(data: DiaryEntryData) {
    this.id = data.id;
    this.date = data.date;
    this.itchLevel = data.itchLevel;
    this.rednessLevel = data.rednessLevel;
    this.mood = data.mood;
    this.areas = data.areas;
    this.triggers = data.triggers;
    this.creams = data.creams;
    this.note = data.note;
    this.photo = data.photo;
    this.createdAt = data.createdAt;
  }

  get score(): number {
    return Math.round((this.itchLevel + this.rednessLevel) / 2);
  }

  get status(): string {
    if (this.score <= 3) return "Pokojný deň";
    if (this.score <= 6) return "Mierne zhoršenie";
    return "Silné zhoršenie";
  }

  get iconType(): "low" | "medium" | "high" {
  if (this.score <= 3) return "low";
  if (this.score <= 6) return "medium";
  return "high";
  }
}