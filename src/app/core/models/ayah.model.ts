import { Reflection } from "./reflection.model";
import { Surah } from "./surah.model";

export interface Ayah {
    ayah_id: number;
    arabic_text: string;
    english_transliteration: string;
    english_translation: string;
    reflection_count: number;
    surah_id: number;
    reflections: Reflection [];
    surah?: Surah;
}