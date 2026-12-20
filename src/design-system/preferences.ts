export const themes = ["vancouver","editorial","tokyo"] as const;
export const modes = ["system","light","dark"] as const;
export type Theme = typeof themes[number];
export const themeLabels: Record<Theme,string> = {vancouver:"Vancouver",editorial:"Editorial",tokyo:"Tokyo"};
export type Mode = typeof modes[number];
export const preferenceKey = "nextstage.preferences.v1";
export const defaultPreference = {theme:"vancouver",mode:"system"} as const;
export function parsePreference(input: string | null) {
  try {
    const value = JSON.parse(input ?? "null");
    if (value && themes.includes(value.theme) && modes.includes(value.mode)) return {theme:value.theme as Theme,mode:value.mode as Mode};
  } catch {}
  return defaultPreference;
}
// Pre-paint script: fixed constants only, no user input is interpolated.
export const preferenceBootstrap = `(()=>{try{const p=JSON.parse(localStorage.getItem(${JSON.stringify(preferenceKey)})||"null");if(p&&${JSON.stringify(themes)}.includes(p.theme)&&${JSON.stringify(modes)}.includes(p.mode)){document.documentElement.dataset.theme=p.theme;document.documentElement.dataset.mode=p.mode;}}catch{}})();`;
