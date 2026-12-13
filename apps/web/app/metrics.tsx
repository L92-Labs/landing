"use client";
import { useEffect } from "react";
import type { Action } from "./events";

export function count(project: string, action: Action) {
  if (navigator.doNotTrack === "1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
  void fetch("/events", {
    method: "POST", body: project + "/" + action, credentials: "omit",
    referrerPolicy: "no-referrer", keepalive: true,
  }).catch(() => {});
}

export function Metrics({ project }: { project: string }) {
  useEffect(() => {
    count(project, "view");
    function click(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[data-action]");
      if (link) count(link.dataset.project ?? project, link.dataset.action as Action);
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [project]);
  return null;
}
