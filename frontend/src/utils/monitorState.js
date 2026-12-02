// What a monitor should look like right now. A paused monitor is not
// checked, so "paused" wins over its old status.
export function monitorState(monitor) {
  return monitor.isActive ? monitor.status : "paused";
}
