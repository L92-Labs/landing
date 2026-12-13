import { repositories } from "./catalog.ts";

const actions = ["view", "preview", "demo", "download", "copy", "github", "open"] as const;
export type Action = typeof actions[number];

export function validEvent(value: string) {
  const [project, action, extra] = value.split("/");
  if (extra !== undefined || !actions.some((name) => name === action)) return;
  if (project === "home" ? action !== "view" : !repositories.some((r) => r.name === project)) return;
  return { project, action };
}
