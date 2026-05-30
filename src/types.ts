// Typy možných nálad používateľa
export type Mood = "happy" | "ok" | "sad" | "tired";

// Typy miest výskytu ekzému
export type SkinArea = "face" | "hands" | "arms" | "legs" | "body";


// Dátový model jedného denníkového záznamu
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