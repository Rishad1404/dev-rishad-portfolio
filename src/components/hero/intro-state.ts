export const INTRO_DONE = "intro:done";

/**
 * Runs in <head>. next-themes sets the class from inside <body>, which can be late enough
 * for a slow first load to paint the light page to a dark-mode visitor.
 */
export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

/** Runs before first paint: plays the opening once per visit, never for reduced motion or deep links. */
export const introScript = `try{if(!sessionStorage.getItem("intro")&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="play"}}catch(e){}`;

export const isIntroPlaying = () => document.documentElement.dataset.intro === "play";

export function finishIntro() {
  delete document.documentElement.dataset.intro;
  try {
    sessionStorage.setItem("intro", "seen");
  } catch {
    // Storage is blocked: the opening simply plays again next time.
  }
  window.dispatchEvent(new Event(INTRO_DONE));
}
