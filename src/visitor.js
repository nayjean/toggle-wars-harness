// Stable random visitor ID, kept in the browser. Used for both exposure and events.
export function getVisitorId() {
  let id = localStorage.getItem("visitor_id");
  if (!id) {
    id = "v_" + crypto.randomUUID();
    localStorage.setItem("visitor_id", id);
  }
  return id;
}
