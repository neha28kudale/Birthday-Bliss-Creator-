import { CardTheme } from "@/pages/Index";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface ThemeSelectorProps {
  selectedTheme: CardTheme;
  onThemeChange: (theme: CardTheme) => void;
}

const themes = [
  {
    id: "pastel" as CardTheme,
    name: "Pastel Dreams",
    colors: "bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200",
    description: "Soft & dreamy",
  },
  {
    id: "floral" as CardTheme,
    name: "Floral Garden",
    colors: "bg-gradient-to-br from-rose-300 via-pink-200 to-green-200",
    description: "Fresh & natural",
  },
  {
    id: "neon" as CardTheme,
    name: "Neon Party",
    colors: "bg-gradient-to-br from-fuchsia-500 via-purple-600 to-cyan-400",
    description: "Bold & vibrant",
  },
  {
    id: "cake" as CardTheme,
    name: "Birthday Cake",
    colors: "bg-gradient-to-br from-amber-200 via-orange-200 to-pink-300",
    description: "Sweet & delicious",
  },
  {
    id: "elegant" as CardTheme,
    name: "Elegant Classic",
    colors: "bg-gradient-to-br from-rose-300 via-amber-200 to-purple-300",
    description: "Timeless beauty",
  },
  {
    id: "sunset" as CardTheme,
    name: "Sunset Glow",
    colors: "bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500",
    description: "Warm & radiant",
  },
  {
    id: "ocean" as CardTheme,
    name: "Ocean Breeze",
    colors: "bg-gradient-to-br from-blue-300 via-cyan-200 to-teal-300",
    description: "Cool & refreshing",
  },
  {
    id: "forest" as CardTheme,
    name: "Forest Magic",
    colors: "bg-gradient-to-br from-green-300 via-emerald-200 to-lime-300",
    description: "Natural & serene",
  },
  {
    id: "galaxy" as CardTheme,
    name: "Galaxy Night",
    colors: "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500",
    description: "Mystical & cosmic",
  },
  {
    id: "rainbow" as CardTheme,
    name: "Rainbow Joy",
    colors: "bg-gradient-to-br from-red-300 via-yellow-300 via-green-300 via-blue-300 to-purple-300",
    description: "Colorful & fun",
  },
];

export const ThemeSelector = ({ selectedTheme, onThemeChange }: ThemeSelectorProps) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {themes.map((theme, index) => (
        <motion.button
          key={theme.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.03 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onThemeChange(theme.id)}
          className={`relative rounded-xl overflow-hidden transition-all ${
            selectedTheme === theme.id ? "ring-4 ring-primary shadow-large" : "ring-2 ring-border hover:ring-primary/50"
          }`}
        >
          <div className={`${theme.colors} h-20`} />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 hover:bg-black/10 transition-colors">
            <p className="text-white font-body font-bold text-sm drop-shadow-lg">{theme.name}</p>
            <p className="text-white/90 font-body text-xs drop-shadow-md">{theme.description}</p>
          </div>
          {selectedTheme === theme.id && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-2 right-2 bg-primary rounded-full p-1 shadow-lg"
            >
              <Check className="w-4 h-4 text-primary-foreground" />
            </motion.div>
          )}
        </motion.button>
      ))}
    </div>
  );
};
