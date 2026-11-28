import flagsmith from "@flagsmith/flagsmith";
import { getVisitorId } from "./visitor.js";

const FLAG = "agent_view";
let started = null;

// Starts Flagsmith once, then returns the assigned view: "A" or "B".
// getExperimentFlag also records the exposure, so call it where the user sees the view.
export function loadView() {
  if (!started) {
    started = (async () => {
      await flagsmith.init({
        environmentID: import.meta.env.VITE_FLAGSMITH_ENV_KEY,
        enableEvents: true,
      });
      await flagsmith.identify(getVisitorId());
      const flag = flagsmith.getExperimentFlag(FLAG);
      return flag?.value === "chat_first" ? "B" : "A";
    })();
  }
  return started;
}

export function track(name, view, extra = {}) {
  const props = { view, source: "real", ...extra };
  console.log("[event]", name, props);
  flagsmith.trackEvent(name, props);
}
export const followUpSent = (view) => track("follow_up_sent", view);
export const showCodeClicked = (view) => track("show_code_clicked", view);
export const thumbsUp = (view) => track("thumbs_up", view);
export const thumbsDown = (view) => track("thumbs_down", view);

// Send buffered events when the visitor leaves the page.
window.addEventListener("pagehide", () => flagsmith.flushEvents?.());
