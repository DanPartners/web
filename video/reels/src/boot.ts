import { installVirtualClock } from '@kit/clock'

// The renderer opens the page with ?render: time then moves only when it
// steps the clock, one video frame at a time, so every frame lands exactly.
// Module scripts run in order, so this is installed before React loads.
if (new URLSearchParams(location.search).has('render')) {
  installVirtualClock({ fps: 30, epoch: Date.UTC(2026, 11, 17, 12, 0, 0) })
}
