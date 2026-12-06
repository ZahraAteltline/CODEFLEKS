import { subLessonsData } from "./data/htmlLessons";
import { advancedLessonsData } from "./data/htmlAdvancedLessons";
import { cssBasicLessons } from "./data/cssBasicLessons";
import { cssAdvancedLessons } from "./data/cssAdvancedLessons";
import { javaBasicLessons } from "./data/javaBasicLessons";
import { javaAdvancedLessons } from "./data/javaAdvancedLessons";

// Daftar bab per level. Kunci = nomor level (sama dengan order_no di tabel levels).
export const levelLessons = {
  1: subLessonsData,
  2: advancedLessonsData,
  3: cssBasicLessons,
  4: cssAdvancedLessons,
  5: javaBasicLessons,
  6: javaAdvancedLessons,
};

export const levelTitles = {
  1: "Level 1: Dasar HTML",
  2: "Level 2: HTML Lanjutan",
  3: "Level 3: Dasar CSS",
  4: "Level 4: Tata Letak CSS",
  5: "Level 5: Dasar JavaScript",
  6: "Level 6: JavaScript Lanjutan",
};