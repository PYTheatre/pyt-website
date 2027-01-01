/*
  Campaign thermometer helpers (2026-12-31).

  The big line above the thermometer is typed in the CMS
  (Fundraising Statistics -> "Graphic heading"). Write the words and put
  {goal} where the goal figure should go, e.g. "{goal} for 2027!".
  The figure is coloured letter by letter in the four logo colours; the
  words are plain pink text. Used by the home page and the Support page.
*/

export type ThermoSegment = { text: string; isGoal: boolean };

/** Logo colours, cycled letter by letter across the goal figure. */
export const THERMO_TITLE_COLOURS = [
  "var(--thermo-c1)",
  "var(--thermo-c2)",
  "var(--thermo-c3)",
  "var(--thermo-c4)",
];

/** Split a CMS heading template into words and the goal figure. */
export function thermoTitleSegments(template: string | undefined, goalShort: string): ThermoSegment[] {
  const src = template && template.trim() ? template : "{goal}";
  return src
    .split(/(\{goal\})/)
    .filter((s) => s.length > 0)
    .map((s) => (s === "{goal}" ? { text: goalShort, isGoal: true } : { text: s, isGoal: false }));
}
