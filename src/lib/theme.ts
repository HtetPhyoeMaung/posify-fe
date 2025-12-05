// Theme management utility

const THEME_KEY = "posify_theme";

export type Theme = "simple" | "modern" | "premium";

export interface ThemeConfig {
  name: string;
  description: string;
  colors: {
    // Background overlays
    overlay: string;
    overlaySecondary: string;
    // Accent colors
    primary: string;
    primaryHover: string;
    // Border colors
    border: string;
    borderActive: string;
    // Geometric shapes
    shape1: string;
    shape2: string;
    shape3: string;
    // Shimmer
    shimmer: string;
  };
}

export const themes: Record<Theme, ThemeConfig> = {
  simple: {
    name: "Simple",
    description: "Clean and minimal design",
    colors: {
      overlay: "from-gray-900/90 via-gray-800/85 to-gray-900/90",
      overlaySecondary: "from-gray-700/5 via-transparent to-gray-700/5",
      primary: "bg-gray-600/70",
      primaryHover: "hover:bg-gray-500/80",
      border: "border-gray-500/40",
      borderActive: "border-gray-400/50",
      shape1: "bg-gray-600/3",
      shape2: "bg-gray-500/3",
      shape3: "bg-gray-600/3",
      shimmer: "via-white/0.5",
    },
  },
  modern: {
    name: "Modern",
    description: "Vibrant with cyan and blue accents",
    colors: {
      overlay: "from-slate-900/85 via-cyan-900/30 to-blue-900/85",
      overlaySecondary: "from-cyan-900/20 via-transparent to-blue-900/20",
      primary: "bg-gradient-to-r from-cyan-600/80 via-blue-600/80 to-cyan-600/80",
      primaryHover: "hover:from-cyan-500/90 hover:via-blue-500/90 hover:to-cyan-500/90",
      border: "border-cyan-500/50",
      borderActive: "border-cyan-400/60",
      shape1: "bg-cyan-500/10",
      shape2: "bg-blue-500/8",
      shape3: "bg-cyan-400/10",
      shimmer: "via-cyan-400/6",
    },
  },
  premium: {
    name: "Premium",
    description: "Elegant with golden accents",
    colors: {
      overlay: "from-slate-900/85 via-amber-900/20 to-slate-900/85",
      overlaySecondary: "from-amber-900/15 via-transparent to-yellow-900/15",
      primary: "bg-gradient-to-r from-amber-700/80 via-yellow-700/80 to-amber-700/80",
      primaryHover: "hover:from-amber-600/90 hover:via-yellow-600/90 hover:to-amber-600/90",
      border: "border-amber-600/50",
      borderActive: "border-amber-500/60",
      shape1: "bg-amber-700/8",
      shape2: "bg-yellow-600/6",
      shape3: "bg-amber-700/8",
      shimmer: "via-amber-500/4",
    },
  },
};

export const themeService = {
  // Get current theme (defaults to "simple")
  getTheme: (): Theme => {
    if (typeof window === "undefined") return "simple";
    const theme = localStorage.getItem(THEME_KEY);
    if (theme && (theme === "simple" || theme === "modern" || theme === "premium")) {
      return theme as Theme;
    }
    // Default to "simple" theme if no theme is set (but don't save it yet)
    return "simple";
  },

  // Set theme
  setTheme: (theme: Theme): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(THEME_KEY, theme);
    // Dispatch event for theme change
    window.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
  },

  // Get theme config
  getThemeConfig: (): ThemeConfig => {
    const theme = themeService.getTheme();
    return themes[theme];
  },
};

