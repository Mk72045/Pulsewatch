import useElementWidth from "../hooks/useElementWidth.hook.js";
import { stripState } from "../utils/chartStats.js";

// A response-time line with an uptime strip underneath, drawn as plain SVG.
// No charting library: the chart is drawn at the real width of its box, so
// the text is the same size on a phone and on a wide screen.

const PAD_LEFT = 46;
const PAD_RIGHT = 10;
const CHART_TOP = 12;
const STRIP_HEIGHT = 18;
// Below this width the chart would be too cramped to read.
const MIN_WIDTH = 280;

// Rounds a maximum up to something a person would write on an axis,
// so the top label is 300 rather than 287.
function niceCeiling(value) {
  if (value <= 0) {
    return 100;
  }

  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalised = value / magnitude;
  const step =
    normalised <= 1 ? 1 : normalised <= 2 ? 2 : normalised <= 5 ? 5 : 10;

  return step * magnitude;
}

const STRIP_STYLES = {
  up: "fill-emerald-500",
  partial: "fill-amber-400",
  down: "fill-red-500",
  none: "fill-slate-200",
};

// Splits the points into runs of consecutive buckets that have data, so a gap
// in the checks is drawn as a break in the line instead of a straight jump.
function buildSegments(points, xOf, yOf) {
  const segments = [];
  let run = [];

  for (const [index, point] of points.entries()) {
    if (point.avgResponseTimeMs === null) {
      if (run.length > 0) {
        segments.push(run);
        run = [];
      }
      continue;
    }

    run.push([xOf(index), yOf(point.avgResponseTimeMs)]);
  }

  if (run.length > 0) {
    segments.push(run);
  }

  return segments;
}

function timeLabel(iso, spanHours) {
  const date = new Date(iso);
  const showsDay = spanHours > 24;

  return date.toLocaleString(undefined, {
    ...(showsDay ? { day: "numeric", month: "short" } : {}),
    hour: "2-digit",
    minute: "2-digit",
  });
}

function EmptyChart() {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <p className="font-medium">No checks in this window yet</p>
      <p className="mt-1 text-sm text-slate-600">
        The chart fills in after the monitor has been checked a few times.
      </p>
    </div>
  );
}

function Chart({ points, spanHours, measured }) {
  const width = Math.max(measured, MIN_WIDTH);
  // A little taller on a wide screen, so the line does not look flat.
  const height = width >= 1000 ? 340 : width >= 640 ? 280 : 236;
  const chartBottom = height - 72;
  const stripTop = height - 48;
  const axisLabelY = height - 12;
  const plotWidth = width - PAD_LEFT - PAD_RIGHT;

  const total = points.length;
  const cellWidth = plotWidth / total;
  // A point sits in the middle of its bucket, so the line and the strip below
  // describe the same slice of time.
  const xOf = (index) => PAD_LEFT + (index + 0.5) * cellWidth;

  const values = points
    .map((point) => point.avgResponseTimeMs)
    .filter((value) => value !== null);

  const yMax = niceCeiling(Math.max(...values) * 1.15);
  const yOf = (value) =>
    chartBottom - (value / yMax) * (chartBottom - CHART_TOP);

  const segments = buildSegments(points, xOf, yOf);
  const gridValues = [0, 0.25, 0.5, 0.75, 1].map((part) =>
    Math.round(yMax * part),
  );

  const firstPoint = points[0];
  const middlePoint = points[Math.floor(total / 2)];
  const lastPoint = points[total - 1];

  return (
    <div>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Average response time and uptime over the selected window"
        className="block max-w-full"
      >
        <defs>
          <linearGradient id="response-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal grid, with a label on the left of each line. */}
        {gridValues.map((value) => (
          <g key={value}>
            <line
              x1={PAD_LEFT}
              x2={width - PAD_RIGHT}
              y1={yOf(value)}
              y2={yOf(value)}
              className="stroke-slate-200"
              strokeWidth="1"
            />
            <text
              x={PAD_LEFT - 8}
              y={yOf(value) + 4}
              textAnchor="end"
              className="fill-slate-500 text-[11px]"
            >
              {value}
            </text>
          </g>
        ))}

        {/* One line (and a soft fill under it) per run of buckets with data. */}
        {segments.map((segment, segmentIndex) =>
          segment.length === 1 ? (
            <circle
              key={segmentIndex}
              cx={segment[0][0]}
              cy={segment[0][1]}
              r="3"
              className="fill-emerald-600"
            />
          ) : (
            <g key={segmentIndex}>
              <path
                d={`M${segment[0][0]},${chartBottom} ${segment
                  .map(([x, y]) => `L${x},${y}`)
                  .join(" ")} L${segment.at(-1)[0]},${chartBottom} Z`}
                fill="url(#response-fill)"
              />
              <polyline
                points={segment.map(([x, y]) => `${x},${y}`).join(" ")}
                fill="none"
                className="stroke-emerald-600"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </g>
          ),
        )}

        {/* The uptime strip: one cell per bucket. */}
        {points.map((point, index) => {
          const state = stripState(point.okRatio);
          const when = timeLabel(point.at, spanHours);

          return (
            <rect
              key={`strip-${point.at}`}
              x={PAD_LEFT + index * cellWidth}
              y={stripTop}
              width={Math.max(cellWidth - 1, 0.5)}
              height={STRIP_HEIGHT}
              rx="2"
              className={STRIP_STYLES[state]}
            >
              <title>
                {state === "none"
                  ? `No checks at ${when}`
                  : `${Math.round(point.okRatio * 100)}% of ${point.checks} checks passed at ${when}`}
              </title>
            </rect>
          );
        })}

        {/* Three time labels are enough to read the axis without crowding it. */}
        {[
          [PAD_LEFT, firstPoint.at],
          [PAD_LEFT + plotWidth / 2, middlePoint.at],
          [width - PAD_RIGHT, lastPoint.at],
        ].map(([x, at], index) => (
          <text
            key={`tick-${index}`}
            x={x}
            y={axisLabelY}
            textAnchor={index === 0 ? "start" : index === 2 ? "end" : "middle"}
            className="fill-slate-500 text-[11px]"
          >
            {timeLabel(at, spanHours)}
          </text>
        ))}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-emerald-500" /> All checks
          passed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-amber-400" /> Some failed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-red-500" /> All failed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-slate-200" /> No checks
        </span>
        <span className="text-slate-500 sm:ml-auto">
          Y axis: response time in ms
        </span>
      </div>
    </div>
  );
}

export default function ResponseChart({ points, spanHours }) {
  // The box is always on the page, so its width can always be measured.
  const [ref, width] = useElementWidth();
  const hasData = points.some((point) => point.avgResponseTimeMs !== null);

  let content = null;

  if (!hasData) {
    content = <EmptyChart />;
  } else if (width > 0) {
    content = <Chart points={points} spanHours={spanHours} measured={width} />;
  }

  return (
    <div ref={ref} className="w-full">
      {content}
    </div>
  );
}
