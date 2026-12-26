"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Select } from "./components";
import { defaultPreference, parsePreference, preferenceKey, themes, themeLabels, type Mode, type Theme } from "./preferences";
const eventName = "nextstage:preference";
function subscribe(callback:()=>void) {
  window.addEventListener(eventName,callback);
  const storage=(event:StorageEvent)=>{
    if(event.key===preferenceKey || event.key===null){
      const p=parsePreference(event.newValue);
      document.documentElement.dataset.theme=p.theme;
      document.documentElement.dataset.mode=p.mode;
      callback();
    }
  };
  window.addEventListener("storage",storage);
  return ()=>{window.removeEventListener(eventName,callback);window.removeEventListener("storage",storage);};
}
const getSnapshot=()=>JSON.stringify({theme:document.documentElement.dataset.theme,mode:document.documentElement.dataset.mode});
const getServerSnapshot=()=>JSON.stringify(defaultPreference);
function setPreference(theme:Theme,mode:Mode) {
  document.documentElement.dataset.theme=theme;
  document.documentElement.dataset.mode=mode;
  try{localStorage.setItem(preferenceKey,JSON.stringify({theme,mode}));}catch{}
  window.dispatchEvent(new Event(eventName));
}
export function ThemeControls() {
  const {theme,mode}=parsePreference(useSyncExternalStore(subscribe,getSnapshot,getServerSnapshot));
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) {
        menu.current?.removeAttribute("open");
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.removeAttribute("open");
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);
  return <details ref={menu} className="ns-theme-menu relative">
    <summary className="ns-action ns-action--secondary ns-action--sm">Appearance</summary>
    <div className="ns-theme-popover grid gap-4">
      <Select id="site-theme" label="Theme" value={theme} onChange={e=>setPreference(e.target.value as Theme,mode)}>{themes.map(id=><option key={id} value={id}>{themeLabels[id]}</option>)}</Select>
      <Select id="site-mode" label="Mode" value={mode} onChange={e=>setPreference(theme,e.target.value as Mode)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></Select>
    </div>
  </details>;
}
