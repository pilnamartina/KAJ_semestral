export type Mood = "happy" | "ok" | "sad" | "tired";

export type SkinArea = "face" | "hands" | "arms" | "legs" | "body";

export interface DiaryEntryData {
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
}