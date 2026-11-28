// Phase 1: events only log to the console. Phase 2 will send them to Flagsmith.
export function track(name, view, extra = {}) {
  console.log("[event]", { event: name, view, source: "real", ...extra });
}
export const followUpSent = (view) => track("follow_up_sent", view);
export const showCodeClicked = (view) => track("show_code_clicked", view);
export const thumbsUp = (view) => track("thumbs_up", view);
export const thumbsDown = (view) => track("thumbs_down", view);
