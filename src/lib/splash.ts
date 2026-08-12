/**
 * The splash gate.
 *
 * This runs in the document head, before the first paint, and is the single
 * decision point for whether the opening animation plays. Doing it here rather
 * than in React is what keeps the experience free of both a flash of the page on
 * a cold visit and a flash of the splash on every visit after it: the overlay is
 * server-rendered but stays `display: none` until this script marks the document,
 * and the CSS gate in globals.css does the rest.
 *
 * The splash is skipped for a repeat visit in the same tab, a reduced-motion
 * preference, or a deep link into a section — someone arriving at #contact asked
 * for content, not for an introduction.
 */

export const SPLASH_STORAGE_KEY = "execovate:splash-seen";

/**
 * How long the marker may survive without the animation clearing it. The splash
 * itself lasts about two seconds, so this only ever fires if hydration never
 * happens — in which case the overlay must not be left holding the page hostage.
 */
const FAILSAFE_MS = 8000;

export const SPLASH_GATE = `(function(){try{
if(location.hash)return;
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(sessionStorage.getItem("${SPLASH_STORAGE_KEY}"))return;
sessionStorage.setItem("${SPLASH_STORAGE_KEY}","1");
var d=document.documentElement;
d.setAttribute("data-splash","pending");
setTimeout(function(){d.removeAttribute("data-splash")},${FAILSAFE_MS});
}catch(e){}})();`;
