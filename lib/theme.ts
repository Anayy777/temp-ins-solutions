// Shared by the root layout (server) and the theme toggle (client), so it must
// not live in a "use client" module: the server would get a reference, not values.

export const themeKey = "insight-buzz-theme";

/**
 * Light mode is switched off for now: the site always renders dark and the
 * toggle is hidden. The light theme stays in the CSS; set this to true to
 * offer the choice again.
 */
export const themeSwitching = false;

/**
 * Runs before first paint (see the root layout) so the page never flashes the
 * wrong theme. A saved choice wins; otherwise the system setting is used.
 */
export const themeScript = themeSwitching
  ? `try{var t=localStorage.getItem("${themeKey}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`
  : `document.documentElement.dataset.theme="dark"`;
