"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }"use client";

































var _chunkMEZZDBCOcjs = require('./chunk-MEZZDBCO.cjs');

// src/components/Icon/icons.ts































var _lucidereact = require('lucide-react');
var icons = {
  "arrow-down": _lucidereact.ArrowDown,
  "arrow-up": _lucidereact.ArrowUp,
  "arrow-up-down": _lucidereact.ArrowUpDown,
  "arrow-up-right": _lucidereact.ArrowUpRight,
  "at-sign": _lucidereact.AtSign,
  ban: _lucidereact.Ban,
  "building-2": _lucidereact.Building2,
  camera: _lucidereact.Camera,
  "check-check": _lucidereact.CheckCheck,
  "circle-alert": _lucidereact.CircleAlert,
  "corner-up-left": _lucidereact.CornerUpLeft,
  "file-spreadsheet": _lucidereact.FileSpreadsheet,
  "file-up": _lucidereact.FileUp,
  "folder-kanban": _lucidereact.FolderKanban,
  "folder-open": _lucidereact.FolderOpen,
  hash: _lucidereact.Hash,
  landmark: _lucidereact.Landmark,
  link: _lucidereact.Link,
  "list-checks": _lucidereact.ListChecks,
  "loader-circle": _lucidereact.LoaderCircle,
  "message-square-plus": _lucidereact.MessageSquarePlus,
  "monitor-smartphone": _lucidereact.MonitorSmartphone,
  "party-popper": _lucidereact.PartyPopper,
  "refresh-cw": _lucidereact.RefreshCw,
  "smile-plus": _lucidereact.SmilePlus,
  "text-search": _lucidereact.TextSearch,
  "user-round": _lucidereact.UserRound,
  "user-round-minus": _lucidereact.UserRoundMinus,
  "user-round-plus": _lucidereact.UserRoundPlus,
  "users-round": _lucidereact.UsersRound
};

// src/components/AvatarStack/AvatarStack.tsx
var _jsxruntime = require('react/jsx-runtime');
var AvatarStack = ({ label, people, max = 4, size = "m", className = "", ...props }) => {
  const shown = people.slice(0, max);
  const hidden = people.length - shown.length;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "ul", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "AvatarStack", props), "aria-label": label, "data-size": size, className: `flex items-center ${className}`.trim(), children: [
    shown.map((person, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { className: index > 0 ? "-ml-2" : void 0, style: { zIndex: shown.length - index }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Avatar, { src: person.src, alt: person.name, size, className: "ring-2 ring-[var(--mairie-surface)]" }) }, `${person.name}-${index}`)),
    hidden > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "li",
      {
        className: "-ml-2 flex items-center justify-center rounded-full bg-[var(--mairie-surface-raised)] font-semibold text-[var(--mairie-text)] ring-2 ring-[var(--mairie-surface)]",
        style: { width: `var(--mairie-avatar-${size})`, height: `var(--mairie-avatar-${size})`, fontSize: "var(--mairie-text-xs)" },
        "aria-label": `${hidden} ${hidden > 1 ? "autres personnes" : "autre personne"} : ${people.slice(max).map((person) => person.name).join(", ")}`,
        children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { "aria-hidden": "true", children: [
          "+",
          hidden
        ] })
      }
    )
  ] });
};

// src/components/AvatarGroup/AvatarGroup.tsx

var membersOf = (total) => `${total} ${total > 1 ? "membres" : "membre"}`;
var AvatarGroup = ({ people, max = 3, count, size = "m", onClick, href, label, className = "", style, ...props }) => {
  const total = count != null ? count : people.length;
  const interactive = Boolean(onClick || href);
  const name = label != null ? label : interactive ? `${membersOf(total)}, g\xE9rer les membres` : membersOf(total);
  const withCount = count !== void 0;
  const stack = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, AvatarStack, { "aria-hidden": interactive || void 0, label: name, people: withCount ? people.slice(0, max) : people, max, size });
  const number = withCount ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": interactive || void 0, className: "font-semibold text-[var(--mairie-muted)]", style: { fontSize: `var(--mairie-text-${size === "s" ? "xs" : "s"})` }, children: total }) : null;
  const shared = {
    "data-size": size,
    "data-count": withCount || void 0,
    className: `inline-flex items-center ${interactive ? "cursor-pointer rounded-full p-1 transition-colors hover:bg-[var(--mairie-surface-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]" : ""} ${className}`.replace(/\s+/g, " ").trim(),
    style: { gap: "var(--mairie-space-s)", ...interactive ? { transitionDuration: "var(--mairie-motion-fast)" } : {}, ...style }
  };
  if (href) return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "a", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "AvatarGroup", props), ...shared, href, "aria-label": name, onClick, children: [
    stack,
    number
  ] });
  if (onClick) return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "button", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "AvatarGroup", props), ...shared, type: "button", "aria-label": name, onClick, children: [
    stack,
    number
  ] });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "AvatarGroup", props), ...shared, children: [
    stack,
    number
  ] });
};

// src/components/Calendar/calendar-dates.ts
var ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
var frenchMonths = ["janvier", "f\xE9vrier", "mars", "avril", "mai", "juin", "juillet", "ao\xFBt", "septembre", "octobre", "novembre", "d\xE9cembre"];
var frenchWeekdays = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
var frenchWeekdayInitials = ["L", "M", "M", "J", "V", "S", "D"];
var shortMonths = ["janv.", "f\xE9vr.", "mars", "avr.", "mai", "juin", "juil.", "ao\xFBt", "sept.", "oct.", "nov.", "d\xE9c."];
function parseIsoDate(value) {
  const match = value ? ISO.exec(value) : null;
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  date.setFullYear(year);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}
function toIsoDate(date) {
  const pad = (value, length = 2) => String(value).padStart(length, "0");
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
var todayIso = (now = /* @__PURE__ */ new Date()) => toIsoDate(now);
var fromParts = (year, month, day) => {
  const date = new Date(year, month, day);
  date.setFullYear(year, month, day);
  return date;
};
function addDays(iso, days) {
  const date = parseIsoDate(iso);
  return toIsoDate(fromParts(date.getFullYear(), date.getMonth(), date.getDate() + days));
}
var daysInMonth = (year, month) => fromParts(year, month + 1, 0).getDate();
function addMonths(iso, months) {
  const date = parseIsoDate(iso);
  const target = fromParts(date.getFullYear(), date.getMonth() + months, 1);
  return toIsoDate(fromParts(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), daysInMonth(target.getFullYear(), target.getMonth()))));
}
function startOfWeek(iso) {
  return addDays(iso, -weekdayIndex(iso));
}
function weekdayIndex(iso) {
  return (parseIsoDate(iso).getDay() + 6) % 7;
}
var startOfMonth = (iso) => `${iso.slice(0, 8)}01`;
function endOfMonth(iso) {
  const date = parseIsoDate(iso);
  return toIsoDate(fromParts(date.getFullYear(), date.getMonth(), daysInMonth(date.getFullYear(), date.getMonth())));
}
function monthWeeks(iso) {
  const first = startOfWeek(startOfMonth(iso));
  return Array.from({ length: 6 }, (_, week) => Array.from({ length: 7 }, (_2, day) => addDays(first, week * 7 + day)));
}
function rangeDayCount(start, end) {
  const [a, b] = [parseIsoDate(start), parseIsoDate(end)];
  return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5) + 1;
}
var minIso = (a, b) => a <= b ? a : b;
var maxIso = (a, b) => a >= b ? a : b;
function isDateDisabled(iso, { min, max, disabledDates } = {}) {
  if (min && iso < min) return true;
  if (max && iso > max) return true;
  if (!disabledDates) return false;
  return typeof disabledDates === "function" ? disabledDates(iso) : disabledDates.includes(iso);
}
function clampIso(iso, { min, max } = {}) {
  if (min && iso < min) return min;
  if (max && iso > max) return max;
  return iso;
}
function formatFullDate(iso) {
  const date = parseIsoDate(iso);
  if (!date) return "";
  const day = date.getDate();
  return `${frenchWeekdays[weekdayIndex(iso)]} ${day === 1 ? "1er" : day} ${frenchMonths[date.getMonth()]} ${date.getFullYear()}`;
}
function formatShortDate(iso) {
  const date = parseIsoDate(iso);
  return date ? `${date.getDate()} ${shortMonths[date.getMonth()]} ${date.getFullYear()}` : "";
}
function formatMonthYear(iso) {
  const date = parseIsoDate(iso);
  return date ? `${frenchMonths[date.getMonth()]} ${date.getFullYear()}` : "";
}
function formatDateRange(start, end) {
  const [a, b] = [parseIsoDate(start), parseIsoDate(end)];
  if (!a || !b) return "";
  if (start === end) return formatShortDate(start);
  if (a.getFullYear() !== b.getFullYear()) return `${formatShortDate(start)} \u2013 ${formatShortDate(end)}`;
  if (a.getMonth() !== b.getMonth()) return `${a.getDate()} ${shortMonths[a.getMonth()]} \u2013 ${formatShortDate(end)}`;
  return `${a.getDate()} \u2013 ${formatShortDate(end)}`;
}
var formatDayCount = (count) => `${count} jour${count > 1 ? "s" : ""}`;

// src/components/Calendar/Calendar.tsx
var _react = require('react'); var _react2 = _interopRequireDefault(_react);

// src/components/Calendar/components/CalendarHeader/CalendarHeader.tsx


var navClass = "shrink-0 rounded-[var(--mairie-radius-s)] text-[var(--mairie-text)] transition-colors duration-[var(--mairie-motion-fast)] hover:bg-[var(--mairie-surface-raised)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent";
function CalendarHeader({ title, titleLabel, zoomOut, previousLabel, nextLabel, previousDisabled, nextDisabled, onTitle, onPrevious, onNext }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center justify-between", style: { gap: 4, marginBottom: 4 }, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "button", { type: "button", onClick: onTitle, "aria-label": titleLabel, className: `${navClass} inline-flex items-center gap-1 font-semibold tabular-nums`, style: { height: 32, paddingInline: "10px 8px", fontSize: "var(--mairie-text-m)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "inline-block first-letter:uppercase", children: title }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ChevronDown, size: "s", className: `text-[var(--mairie-muted)] transition-transform duration-[var(--mairie-motion-fast)] ${zoomOut ? "" : "rotate-180"}` })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex", style: { gap: 2 }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", onClick: onPrevious, disabled: previousDisabled, "aria-label": previousLabel, title: previousLabel, className: `${navClass} grid place-items-center`, style: { width: 32, height: 32 }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ChevronLeft, size: "s" }) }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", onClick: onNext, disabled: nextDisabled, "aria-label": nextLabel, title: nextLabel, className: `${navClass} grid place-items-center`, style: { width: 32, height: 32 }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ChevronRight, size: "s" }) })
    ] })
  ] });
}

// src/components/Calendar/components/CellGrid/components/Cell/Cell.tsx

function Cell({ value, text, label, selected, current, disabled, focused, onPick }) {
  const look = disabled ? "cursor-not-allowed opacity-40 text-[var(--mairie-muted)]" : selected ? "mairie-calendar-pick bg-[var(--mairie-action-background)] font-semibold text-[var(--mairie-on-action)]" : `${current ? "font-semibold text-[var(--mairie-accent)] shadow-[inset_0_0_0_1.5px_var(--mairie-accent)]" : "text-[var(--mairie-text)]"} hover:bg-[var(--mairie-surface-raised)]`;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "button",
    {
      type: "button",
      "data-calendar-cell": "cell",
      "data-value": value,
      "data-focused": focused ? "true" : void 0,
      tabIndex: focused ? 0 : -1,
      "aria-label": label,
      "aria-pressed": selected,
      "aria-current": current ? "date" : void 0,
      "aria-disabled": disabled || void 0,
      onClick: () => {
        if (!disabled) onPick(value);
      },
      className: `rounded-[var(--mairie-radius-m)] tabular-nums transition-colors duration-[var(--mairie-motion-fast)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mairie-accent)] ${look}`,
      style: { height: 52, fontSize: "var(--mairie-text-s)" },
      children: text
    }
  );
}

// src/components/Calendar/components/CellGrid/CellGrid.tsx

function CellGrid({ label, cells, onPick }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "group", "aria-label": label, className: "grid grid-cols-3", style: { gap: 6, paddingTop: 6 }, children: cells.map((cell) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Cell, { ...cell, onPick }, cell.value)) });
}

// src/components/Calendar/components/DayGrid/components/Day/Day.tsx

var bands = {
  middle: "var(--mairie-accent-surface)",
  start: "linear-gradient(90deg, transparent 50%, var(--mairie-accent-surface) 50%)",
  end: "linear-gradient(90deg, var(--mairie-accent-surface) 50%, transparent 50%)",
  single: void 0
};
function Day({ iso, dayNumber, label, inMonth, today, selected, disabled, rangePosition, preview = false, hasEvent, focused, onSelect, onHover }) {
  const ends = rangePosition === "start" || rangePosition === "end" || rangePosition === "single";
  const filled = !disabled && (selected || ends && !(preview && rangePosition === "end"));
  const dashed = !disabled && preview && rangePosition === "end";
  const look = disabled ? "cursor-not-allowed text-[var(--mairie-muted)] line-through opacity-50" : filled ? "mairie-calendar-pick bg-[var(--mairie-action-background)] font-semibold text-[var(--mairie-on-action)]" : `${today ? "font-semibold text-[var(--mairie-accent)] shadow-[inset_0_0_0_1.5px_var(--mairie-accent)]" : inMonth ? "text-[var(--mairie-text)]" : "text-[var(--mairie-muted)]"} hover:bg-[var(--mairie-surface-raised)]`;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      role: "gridcell",
      "aria-selected": selected || rangePosition !== void 0,
      "data-range": rangePosition,
      className: "relative flex items-center justify-center",
      style: { height: 38, background: rangePosition ? bands[rangePosition] : void 0 },
      children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "button",
        {
          type: "button",
          "data-calendar-cell": "day",
          "data-iso": iso,
          "data-focused": focused ? "true" : void 0,
          "data-today": today ? "true" : void 0,
          "data-outside": inMonth ? void 0 : "true",
          tabIndex: focused ? 0 : -1,
          "aria-label": label,
          "aria-current": today ? "date" : void 0,
          "aria-disabled": disabled || void 0,
          onClick: () => {
            if (!disabled) onSelect(iso);
          },
          onMouseEnter: onHover ? () => onHover(iso) : void 0,
          onFocus: onHover ? () => onHover(iso) : void 0,
          className: `relative z-[1] grid place-items-center rounded-full tabular-nums transition-colors duration-[var(--mairie-motion-fast)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mairie-accent)] ${dashed ? "outline-dashed outline-[1.5px] -outline-offset-2 outline-[var(--mairie-accent)]" : ""} ${look}`.replace(/\s+/g, " ").trim(),
          style: { width: 34, height: 34, fontSize: "var(--mairie-text-s)" },
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: dayNumber }),
            hasEvent ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "span",
              {
                "aria-hidden": "true",
                "data-event-dot": "true",
                className: `absolute left-1/2 rounded-full ${filled ? "bg-[var(--mairie-on-action)]" : "bg-[var(--mairie-accent)]"}`,
                style: { bottom: 3, width: 4, height: 4, marginLeft: -2 }
              }
            ) : null
          ]
        }
      )
    }
  );
}

// src/components/Calendar/components/DayGrid/DayGrid.tsx

function DayGrid({ label, weekdays: weekdays2, weeks, onSelect, onHover }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { role: "grid", "aria-label": label, className: "w-full", onMouseLeave: onHover ? () => onHover(null) : void 0, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "row", className: "grid grid-cols-7", children: weekdays2.map(({ initial, name }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { role: "columnheader", title: name, className: "grid place-items-center font-semibold text-[var(--mairie-muted)]", style: { height: 28, fontSize: "var(--mairie-text-xs)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: initial }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: name })
    ] }, name)) }),
    weeks.map((week) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "row", className: "grid grid-cols-7", children: week.map((day) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Day, { ...day, onSelect, onHover: onHover ? (iso) => onHover(iso) : void 0 }, day.iso)) }, week[0].iso))
  ] });
}

// src/components/Calendar/Calendar.tsx

var weekdays = frenchWeekdays.map((name, index) => ({ name, initial: frenchWeekdayInitials[index] }));
var capitalise = (text) => text.charAt(0).toUpperCase() + text.slice(1);
var yearOf = (iso) => Number(iso.slice(0, 4));
var withYear = (iso, year) => addMonths(iso, (year - yearOf(iso)) * 12);
var blockStart = (year) => year - (year % 12 + 12) % 12;
function moveFor(view, key, shift, focus) {
  if (view === "days") {
    switch (key) {
      case "ArrowLeft":
        return addDays(focus, -1);
      case "ArrowRight":
        return addDays(focus, 1);
      case "ArrowUp":
        return addDays(focus, -7);
      case "ArrowDown":
        return addDays(focus, 7);
      case "PageUp":
        return addMonths(focus, shift ? -12 : -1);
      case "PageDown":
        return addMonths(focus, shift ? 12 : 1);
      case "Home":
        return startOfWeek(focus);
      case "End":
        return addDays(startOfWeek(focus), 6);
      default:
        return null;
    }
  }
  const unit = view === "months" ? 1 : 12;
  const first = view === "months" ? 0 : blockStart(yearOf(focus));
  const index = view === "months" ? Number(focus.slice(5, 7)) - 1 : yearOf(focus) - first;
  switch (key) {
    case "ArrowLeft":
      return addMonths(focus, -unit);
    case "ArrowRight":
      return addMonths(focus, unit);
    case "ArrowUp":
      return addMonths(focus, -3 * unit);
    case "ArrowDown":
      return addMonths(focus, 3 * unit);
    case "PageUp":
      return addMonths(focus, -12 * unit);
    case "PageDown":
      return addMonths(focus, 12 * unit);
    case "Home":
      return addMonths(focus, -index * unit);
    case "End":
      return addMonths(focus, (11 - index) * unit);
    default:
      return null;
  }
}
function Calendar({
  value,
  onChange,
  rangeStart,
  rangeEnd,
  rangePreview = false,
  onDayHover,
  events,
  defaultView = "days",
  defaultMonth,
  autoFocus = false,
  label = "Calendrier",
  min,
  max,
  disabledDates,
  className = "",
  style,
  onKeyDown,
  ...props
}) {
  const bounds = { min, max, disabledDates };
  const today = toIsoDate(/* @__PURE__ */ new Date());
  const initial = parseIsoDate(defaultMonth) ? defaultMonth : parseIsoDate(value) ? value : parseIsoDate(rangeStart) ? rangeStart : today;
  const [focus, setFocus] = _react2.default.useState(() => clampIso(initial, bounds));
  const [view, setView] = _react2.default.useState(defaultView);
  const root = _react2.default.useRef(null);
  const moveFocus = _react2.default.useRef(autoFocus);
  const [shownValue, setShownValue] = _react2.default.useState(value);
  if (value !== shownValue) {
    setShownValue(value);
    if (parseIsoDate(value)) setFocus(value);
  }
  _react2.default.useEffect(() => {
    var _a, _b;
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (_b = (_a = root.current) == null ? void 0 : _a.querySelector('[data-calendar-cell][data-focused="true"]')) == null ? void 0 : _b.focus();
  }, [focus, view]);
  const go = (next, keyboard = true) => {
    moveFocus.current = keyboard;
    setFocus(clampIso(next, bounds));
  };
  const pickDay = (iso) => {
    if (isDateDisabled(iso, bounds)) return;
    setFocus(iso);
    onChange == null ? void 0 : onChange(iso);
  };
  const year = yearOf(focus);
  const monthStart = startOfMonth(focus);
  const outOfBounds = (from, to) => Boolean(max && from > max || min && to < min);
  const eventDays = _react2.default.useMemo(() => new Set(events != null ? events : []), [events]);
  const [low, high] = rangeStart && rangeEnd ? [minIso(rangeStart, rangeEnd), maxIso(rangeStart, rangeEnd)] : [rangeStart != null ? rangeStart : null, rangeStart != null ? rangeStart : null];
  let header;
  let body;
  if (view === "days") {
    const weeks = monthWeeks(focus).map((week) => week.map((iso) => {
      const rangePosition = !low || !high || iso < low || iso > high ? void 0 : low === high ? "single" : iso === low ? "start" : iso === high ? "end" : "middle";
      const isToday = iso === today;
      const hasEvent = eventDays.has(iso);
      const suffix = [isToday ? "aujourd\u2019hui" : "", hasEvent ? "\xE9v\xE9nement pr\xE9vu" : "", rangePosition === "start" && low !== high ? "d\xE9but de la p\xE9riode" : "", rangePosition === "end" ? rangePreview ? "fin envisag\xE9e" : "fin de la p\xE9riode" : ""].filter(Boolean);
      return {
        iso,
        dayNumber: Number(iso.slice(8)),
        label: [formatFullDate(iso), ...suffix].join(", "),
        inMonth: iso.slice(0, 7) === focus.slice(0, 7),
        today: isToday,
        selected: iso === value,
        disabled: isDateDisabled(iso, bounds),
        rangePosition,
        preview: rangePreview,
        hasEvent,
        focused: iso === focus
      };
    }));
    const month = formatMonthYear(focus);
    header = {
      title: month,
      titleLabel: `${month} : choisir un autre mois`,
      zoomOut: true,
      previousLabel: "Mois pr\xE9c\xE9dent",
      nextLabel: "Mois suivant",
      previousDisabled: outOfBounds(addMonths(monthStart, -1), endOfMonth(addMonths(monthStart, -1))),
      nextDisabled: outOfBounds(addMonths(monthStart, 1), endOfMonth(addMonths(monthStart, 1))),
      onTitle: () => setView("months"),
      onPrevious: () => go(addMonths(focus, -1), false),
      onNext: () => go(addMonths(focus, 1), false)
    };
    body = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DayGrid, { label: month, weekdays, weeks, onSelect: pickDay, onHover: onDayHover });
  } else if (view === "months") {
    const cells = frenchMonths.map((name, index) => {
      const first = `${focus.slice(0, 4)}-${String(index + 1).padStart(2, "0")}-01`;
      return {
        value: first.slice(0, 7),
        text: capitalise(name),
        label: `${name} ${year}`,
        selected: Boolean(value && value.slice(0, 7) === first.slice(0, 7)),
        current: today.slice(0, 7) === first.slice(0, 7),
        disabled: outOfBounds(first, endOfMonth(first)),
        focused: index === Number(focus.slice(5, 7)) - 1
      };
    });
    header = {
      title: String(year),
      titleLabel: `Ann\xE9e ${year} : choisir une autre ann\xE9e`,
      zoomOut: true,
      previousLabel: "Ann\xE9e pr\xE9c\xE9dente",
      nextLabel: "Ann\xE9e suivante",
      previousDisabled: outOfBounds(`${year - 1}-01-01`, `${year - 1}-12-31`),
      nextDisabled: outOfBounds(`${year + 1}-01-01`, `${year + 1}-12-31`),
      onTitle: () => setView("years"),
      onPrevious: () => go(addMonths(focus, -12), false),
      onNext: () => go(addMonths(focus, 12), false)
    };
    body = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      CellGrid,
      {
        label: `Mois de ${year}`,
        cells,
        onPick: (month) => {
          moveFocus.current = true;
          setFocus(clampIso(addMonths(focus, Number(month.slice(5, 7)) - Number(focus.slice(5, 7))), bounds));
          setView("days");
        }
      }
    );
  } else {
    const first = blockStart(year);
    const cells = Array.from({ length: 12 }, (_, index) => {
      const cellYear = first + index;
      return {
        value: String(cellYear),
        text: String(cellYear),
        label: String(cellYear),
        selected: Boolean(value && yearOf(value) === cellYear),
        current: yearOf(today) === cellYear,
        disabled: outOfBounds(`${cellYear}-01-01`, `${cellYear}-12-31`),
        focused: cellYear === year
      };
    });
    header = {
      title: `${first} \u2013 ${first + 11}`,
      titleLabel: `Ann\xE9es ${first} \xE0 ${first + 11} : revenir aux jours`,
      zoomOut: false,
      previousLabel: "Ann\xE9es pr\xE9c\xE9dentes",
      nextLabel: "Ann\xE9es suivantes",
      previousDisabled: outOfBounds(`${first - 12}-01-01`, `${first - 1}-12-31`),
      nextDisabled: outOfBounds(`${first + 12}-01-01`, `${first + 23}-12-31`),
      onTitle: () => setView("days"),
      onPrevious: () => go(addMonths(focus, -144), false),
      onNext: () => go(addMonths(focus, 144), false)
    };
    body = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      CellGrid,
      {
        label: `Ann\xE9es ${first} \xE0 ${first + 11}`,
        cells,
        onPick: (picked) => {
          moveFocus.current = true;
          setFocus(clampIso(withYear(focus, Number(picked)), bounds));
          setView("months");
        }
      }
    );
  }
  const handleKeyDown = (event) => {
    onKeyDown == null ? void 0 : onKeyDown(event);
    if (event.defaultPrevented) return;
    const cell = event.target.closest("[data-calendar-cell]");
    if (event.key === "Escape" && view !== "days") {
      event.preventDefault();
      event.stopPropagation();
      moveFocus.current = true;
      setView("days");
      return;
    }
    if (!cell) return;
    if (event.key === "Enter") {
      event.preventDefault();
      cell.click();
      return;
    }
    const next = moveFor(view, event.key, event.shiftKey, focus);
    if (!next) return;
    event.preventDefault();
    go(next);
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Calendar", props),
      ref: root,
      role: "group",
      "aria-label": label,
      "data-view": view,
      onKeyDown: handleKeyDown,
      className: `mairie-calendar inline-flex flex-col text-[var(--mairie-text)] ${className}`.trim(),
      style: { width: 280, maxWidth: "100%", ...style },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CalendarHeader, { ...header }),
        body
      ]
    }
  );
}

// src/components/Card/Card.tsx

var Card = ({ title, children, className = "", ...props }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
  "section",
  {
    className: _chunkMEZZDBCOcjs.joinClasses.call(void 0, 
      "rounded-lg border border-[var(--mairie-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)] shadow-none",
      className
    ),
    ...props,
    ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Card", props),
    children: [
      title && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h2", { className: "px-6 pt-5 text-base font-semibold leading-6 text-[var(--mairie-text)]", children: title }),
      children
    ]
  }
);

// src/components/Checkbox/Checkbox.tsx



var choiceBox = { xs: 14, s: 16, m: 20, l: 24, xl: 28 };
var Checkbox = _react2.default.forwardRef(function Checkbox2({ label, hint, error, size = "m", disabled, id, className = "", style, ...props }, ref) {
  const generated = _react2.default.useId();
  const inputId = id != null ? id : `choice-${generated}`;
  const box = choiceBox[size];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Checkbox", props), className: `flex flex-col ${disabled ? "opacity-60" : ""} ${className}`.trim(), style: { gap: "var(--mairie-space-xs)", ...style }, "data-size": size, "data-invalid": error ? "true" : void 0, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "label", { htmlFor: inputId, className: "inline-flex cursor-pointer items-center", style: { gap: "var(--mairie-space-s)", fontSize: `var(--mairie-text-${size})` }, children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "relative inline-flex shrink-0 items-center justify-center", style: { width: box, height: box }, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props), ref, id: inputId, type: "checkbox", disabled, "aria-invalid": error ? true : void 0, "aria-describedby": error ? `${inputId}-error` : hint ? `${inputId}-hint` : void 0, className: "peer absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none rounded-[var(--mairie-radius-xs)] border border-[var(--mairie-control-border)] bg-[var(--mairie-control-background)] checked:border-[var(--mairie-action-background)] checked:bg-[var(--mairie-action-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] aria-[invalid=true]:border-[var(--mairie-error-text)] disabled:cursor-not-allowed" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Check, size: size === "xs" ? "xs" : size === "xl" ? "m" : "s", className: "pointer-events-none relative hidden text-[var(--mairie-on-action)] peer-checked:block" })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-[var(--mairie-text)]", children: label })
    ] }),
    hint && !error ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${inputId}-hint`, className: "text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)", paddingLeft: box + 8 }, children: hint }) : null,
    error ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${inputId}-error`, role: "alert", className: "text-[var(--mairie-error-text)]", style: { fontSize: "var(--mairie-text-s)", paddingLeft: box + 8 }, children: error }) : null
  ] });
});

// src/components/IconButton/IconButton.tsx



var presets = {
  close: { icon: _lucidereact.X, label: "Fermer", tone: "neutral" },
  more: { icon: _lucidereact.MoreHorizontal, label: "Plus d\u2019actions", tone: "neutral" },
  edit: { icon: _lucidereact.Pencil, label: "Modifier", tone: "neutral" },
  delete: { icon: _lucidereact.Trash2, label: "Supprimer", tone: "danger" },
  previous: { icon: _lucidereact.ChevronLeft, label: "Pr\xE9c\xE9dent", tone: "neutral" },
  next: { icon: _lucidereact.ChevronRight, label: "Suivant", tone: "neutral" },
  search: { icon: _lucidereact.Search, label: "Rechercher", tone: "neutral" },
  notifications: { icon: _lucidereact.Bell, label: "Notifications", tone: "neutral" }
};
var IconButton = _react2.default.forwardRef(function IconButton2({ preset: preset2, icon, label, tone, size = "m", loading = false, pressed, className = "", style, type = "button", disabled, ...props }, ref) {
  var _a, _b;
  const base = preset2 ? presets[preset2] : void 0;
  const glyph = icon != null ? icon : base == null ? void 0 : base.icon;
  const name = label != null ? label : base == null ? void 0 : base.label;
  const resolvedTone = (_a = tone != null ? tone : base == null ? void 0 : base.tone) != null ? _a : "neutral";
  if (!glyph || !name) throw new Error("IconButton needs a preset or both an icon and a label.");
  const appearance = _chunkMEZZDBCOcjs.buttonAppearance.call(void 0, "ghost", resolvedTone);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "button",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "IconButton", props),
      ref,
      type,
      "aria-label": name,
      title: (_b = props.title) != null ? _b : name,
      "aria-pressed": pressed,
      "aria-busy": loading || void 0,
      disabled: disabled || loading,
      "data-preset": preset2,
      "data-tone": resolvedTone,
      "data-size": size,
      className: `${_chunkMEZZDBCOcjs.buttonBaseClass} ${appearance.className} ${className}`.replace(/\s+/g, " ").trim(),
      style: { ..._chunkMEZZDBCOcjs.buttonSizing.call(void 0, size, true), width: `var(--mairie-control-${size})`, ...appearance.style, ...style },
      children: loading ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.ButtonSpinner, { size }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: glyph, size })
    }
  );
});
function iconPreset(name, preset2, label) {
  const Preset = _react2.default.forwardRef(function Preset2(props, ref) {
    const overrides = Object.fromEntries(Object.entries(props).filter(([, value]) => value !== void 0));
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconButton, { ref, preset: preset2, label, ...overrides, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, `${name}IconButton`, props) });
  });
  Preset.displayName = `${name}IconButton`;
  return Preset;
}
var CloseIconButton = iconPreset("Close", "close");
var MoreIconButton = iconPreset("More", "more");
var EditIconButton = iconPreset("Edit", "edit");
var DeleteIconButton = iconPreset("Delete", "delete");
var PreviousIconButton = iconPreset("Previous", "previous", "P\xE9riode pr\xE9c\xE9dente");
var NextIconButton = iconPreset("Next", "next", "P\xE9riode suivante");
var SearchIconButton = iconPreset("Search", "search");
var NotificationsIconButton = iconPreset("Notifications", "notifications");

// src/components/CopyField/CopyField.tsx



// src/components/clipboard.ts

var COPIED_FEEDBACK_MS = 1500;
function useCopyFeedback(options2 = {}) {
  const { onCopy, resetMs = COPIED_FEEDBACK_MS } = options2;
  const [copied, setCopied] = _react2.default.useState(false);
  const timer = _react2.default.useRef(void 0);
  _react2.default.useEffect(() => () => clearTimeout(timer.current), []);
  const copy = _react2.default.useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      setCopied(false);
      return false;
    }
    setCopied(true);
    onCopy == null ? void 0 : onCopy();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), resetMs);
    return true;
  }, [onCopy, resetMs]);
  return { copied, copy };
}
function selectContent(element) {
  if (!element || typeof window === "undefined") return;
  const selection = window.getSelection();
  if (!selection) return;
  const range = document.createRange();
  range.selectNodeContents(element);
  selection.removeAllRanges();
  selection.addRange(range);
}

// src/components/CopyField/CopyField.tsx

function CopyField({ label, value, display, copyLabel = "Copier", copiedLabel = "Copi\xE9", onCopy, hideLabel = false, className = "", style, ...props }) {
  const labelId = _react2.default.useId();
  const valueRef = _react2.default.useRef(null);
  const { copied, copy } = useCopyFeedback({ onCopy });
  const [refused, setRefused] = _react2.default.useState(false);
  const handleCopy = async () => {
    const done = await copy(value);
    setRefused(!done);
    if (!done) selectContent(valueRef.current);
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "CopyField", props), className: `flex min-w-0 flex-col ${className}`.trim(), style: { gap: "var(--mairie-space-xs)", ...style }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: labelId, className: hideLabel ? "sr-only" : "font-medium text-[var(--mairie-text)]", style: hideLabel ? void 0 : { fontSize: "var(--mairie-text-m)" }, children: label }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 items-center border border-[var(--mairie-border)] bg-[var(--mairie-surface-raised)]", style: { gap: "var(--mairie-space-s)", borderRadius: "var(--mairie-radius-m)", padding: "var(--mairie-space-xs) var(--mairie-space-xs) var(--mairie-space-xs) var(--mairie-space-s)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "code", { ref: valueRef, "aria-labelledby": labelId, className: "min-w-0 flex-1 select-all break-all font-mono text-[var(--mairie-text)]", style: { fontSize: "var(--mairie-text-m)" }, children: display != null ? display : value }),
      copied ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "shrink-0 font-medium text-[var(--mairie-success-text)]", style: { fontSize: "var(--mairie-text-s)" }, children: copiedLabel }) : null,
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconButton, { icon: copied ? _lucidereact.Check : _lucidereact.Copy, label: copyLabel, size: "s", onClick: () => {
        void handleCopy();
      } })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { role: "status", "aria-live": "polite", className: "sr-only", children: copied ? copiedLabel : refused ? "Copie impossible : le texte est s\xE9lectionn\xE9, copiez-le avec Ctrl+C." : "" })
  ] });
}

// src/components/DataState/DataState.tsx



// src/components/DataState/components/EmptyIllustration/EmptyIllustration.tsx

function EmptyIllustration({ size }) {
  const width = size === "l" ? 176 : 132;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "svg", { "aria-hidden": "true", focusable: "false", "data-illustration": "empty", viewBox: "0 0 160 120", width, height: width * 0.75, className: "block max-w-full", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ellipse", { className: "mairie-ill-soft", cx: "80", cy: "109", rx: "66", ry: "7" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-ill-soft", x: "22", y: "52", width: "62", height: "52", rx: "2" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-stroke", d: "M17 52 53 31l36 21z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-ill-stroke", x: "22", y: "52", width: "62", height: "52", rx: "2" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-stroke", d: "M34 64v30M46 64v30M60 64v30M72 64v30M16 104h74" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { className: "mairie-ill-stroke", cx: "53", cy: "44", r: "4" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-stroke", d: "M53 31V14" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-flag", d: "M53 14h16l-4 4.5 4 4.5H53z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-tray", d: "M97 86h46l-5 18h-36z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-stroke", d: "M92 86h56M97 86l5 18h36l5-18" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-stroke mairie-ill-faint", d: "M109 95h22" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-trail", d: "M120 80c-9-12 14-20 4-34" }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-ill-float", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-ill-envelope", x: "111", y: "18", width: "28", height: "19", rx: "3" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-envelope-line", d: "M112 20l14 10 14-10" })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-spark", d: "M98 28l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-ill-spark mairie-ill-delay-1", d: "M148 56l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { className: "mairie-ill-spark-accent mairie-ill-delay-2", cx: "20", cy: "30", r: "2.5" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { className: "mairie-ill-spark-accent", cx: "148", cy: "22", r: "2" })
  ] });
}

// src/components/DataState/components/LoadingDots/LoadingDots.tsx

var dot = { s: 6, m: 8, l: 10 };
function LoadingDots({ size }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", "data-loading-dots": true, className: "inline-flex items-end", style: { gap: dot[size] * 0.75, paddingTop: 3 }, children: [0, 1, 2].map((index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "mairie-loading-dot", style: { width: dot[size], height: dot[size] } }, index)) });
}

// src/components/use-mounted-announcement.ts

function useMountedAnnouncement(message) {
  const [mounted, setMounted] = _react.useState.call(void 0, false);
  _react.useEffect.call(void 0, () => {
    setMounted(true);
  }, []);
  return mounted ? message : null;
}

// src/components/DataState/components/LoadingMessage/LoadingMessage.tsx

var LoadingMessage = ({ message }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: useMountedAnnouncement(message) });

// src/components/DataState/DataState.tsx

var defaults = {
  loading: { title: "Chargement\u2026", description: "Les donn\xE9es arrivent." },
  empty: { title: "Aucun \xE9l\xE9ment \xE0 afficher.", description: "Les \xE9l\xE9ments appara\xEEtront ici d\xE8s qu\u2019ils seront cr\xE9\xE9s." },
  unavailable: { title: "Service indisponible.", description: "Les donn\xE9es n\u2019ont pas pu \xEAtre charg\xE9es. R\xE9essayez dans un instant." },
  error: { title: "Une erreur est survenue.", description: "L\u2019action n\u2019a pas pu \xEAtre effectu\xE9e. R\xE9essayez ou contactez le support." }
};
var padding = { s: "var(--mairie-space-m)", m: "var(--mairie-space-l)", l: "var(--mairie-space-xl)" };
var DataState = ({ state, title, description, size = "m", onRetry, onCreate, createLabel, action, className = "", style, ...props }) => {
  const titleId = _react.useId.call(void 0, );
  const text = defaults[state];
  const heading = title != null ? title : text.title;
  const body = description === void 0 ? text.description : description;
  const iconSize = size === "s" ? "m" : size === "m" ? "l" : "xl";
  const button = action != null ? action : state === "empty" && onCreate ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.CreateButton, { label: createLabel, onClick: onCreate, size }) : (state === "unavailable" || state === "error") && onRetry ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.RetryButton, { onClick: onRetry, size }) : null;
  if (state === "loading") {
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DataState", props), role: "status", "aria-live": "polite", "data-state": state, "data-size": size, className: `flex flex-col items-center justify-center gap-3 ${className}`.trim(), style: { padding: padding[size], ...style }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, LoadingMessage, { message: heading }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, LoadingDots, { size })
    ] });
  }
  const tone = state === "error" ? "danger" : state === "unavailable" ? "warning" : "muted";
  const glyph = state === "empty" ? _lucidereact.Inbox : state === "unavailable" ? _lucidereact.CloudOff : _lucidereact.TriangleAlert;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "section", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DataState", props), "aria-labelledby": titleId, "data-state": state, "data-size": size, className: `flex flex-col items-center gap-2 text-center ${className}`.trim(), style: { padding: padding[size], ...style }, children: [
    state === "empty" && size !== "s" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, EmptyIllustration, { size }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: tone === "danger" ? "text-[var(--mairie-error-text)]" : tone === "warning" ? "text-[var(--mairie-warning-text)]" : "text-[var(--mairie-muted)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: glyph, size: iconSize }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.PanelTitle, { id: titleId, size: size === "l" ? "l" : "m", children: heading }),
    body && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Help, { className: "max-w-prose", children: body }),
    button && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-2 flex flex-wrap justify-center gap-2", children: button })
  ] });
};

// src/components/Skeleton/Skeleton.tsx

function LoadingLabel({ label }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: useMountedAnnouncement(label) });
}
var lineHeights = { xs: 8, s: 12, m: 16, l: 20, xl: 28 };
var blockHeights = { xs: 40, s: 64, m: 96, l: 160, xl: 240 };
function SkeletonBase({ shape = "line", size = "m", label, animated = true, className = "", style, ...props }) {
  const dimension = shape === "circle" ? { width: `var(--mairie-avatar-${size})`, height: `var(--mairie-avatar-${size})` } : shape === "block" ? { height: blockHeights[size] } : { height: lineHeights[size] };
  const visual = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
      ...label ? {} : _chunkMEZZDBCOcjs.componentMarker.call(void 0, "Skeleton", props),
      "aria-hidden": "true",
      "data-shape": shape,
      "data-size": size,
      className: `mairie-skeleton ${shape === "circle" ? "shrink-0 rounded-full" : "w-full"} ${animated ? "mairie-skeleton-animated" : ""} ${className}`.replace(/\s+/g, " ").trim(),
      style: { borderRadius: shape === "circle" ? "9999px" : `var(--mairie-radius-${shape === "block" ? "l" : "s"})`, ...dimension, ...style }
    }
  );
  return label ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Skeleton", props), role: "status", "aria-live": "polite", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, LoadingLabel, { label }),
    visual
  ] }) : visual;
}
var wrap = (label, children, className, style) => label ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Skeleton"), role: "status", "aria-live": "polite", className, style, children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, LoadingLabel, { label }),
  children
] }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Skeleton"), "aria-hidden": "true", className, style, children });
var TextBlock = ({ label, animated, className = "" }) => wrap(label, /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { size: "s", animated }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { size: "s", animated, className: "!w-11/12" }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { size: "s", animated, className: "!w-3/5" })
] }), `flex flex-col gap-2 ${className}`);
var Card2 = ({ label, animated, className = "" }) => wrap(label, /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { size: "m", animated, className: "!w-1/2" }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { shape: "block", size: "s", animated })
] }), `flex flex-col gap-3 rounded-lg border border-[var(--mairie-border)] bg-[var(--mairie-surface)] p-4 ${className}`);
var TableRow = ({ label, animated, className = "", columns = 4 }) => wrap(label, /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _jsxruntime.Fragment, { children: Array.from({ length: columns }, (_, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { size: "s", animated }, index)) }), `grid items-center gap-4 py-3 ${className}`.trim(), { gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` });
var UserIdentity = ({ label, animated, className = "" }) => wrap(label, /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { shape: "circle", size: "l", animated }),
  /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-1 flex-col gap-2", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { size: "s", animated, className: "!w-1/2" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonBase, { size: "xs", animated, className: "!w-1/3" })
  ] })
] }), `flex items-center gap-3 ${className}`);
var Skeleton = Object.assign(SkeletonBase, { TextBlock, Card: Card2, TableRow, UserIdentity });

// src/components/DataTable/DataTable.tsx



var INNER_CONTROL = 'button, a[href], input, select, textarea, [role="button"], [role="menuitem"], [role="checkbox"], [role="switch"]';
var fromInnerControl = (event) => {
  var _a, _b;
  const control = (_b = (_a = event.target).closest) == null ? void 0 : _b.call(_a, INNER_CONTROL);
  return Boolean(control && control !== event.currentTarget && event.currentTarget.contains(control));
};
var emptyValue = (value) => value === null || value === void 0 || value === "" || typeof value === "number" && Number.isNaN(value);
var collator = new Intl.Collator("fr", { numeric: true, sensitivity: "base" });
function sortRows(rows, column, direction) {
  const valueOf = (row) => column.sortValue ? column.sortValue(row) : row[column.key];
  const sign = direction === "asc" ? 1 : -1;
  return rows.map((row, index) => ({ row, index, value: valueOf(row) })).sort((a, b) => {
    const aEmpty = emptyValue(a.value);
    const bEmpty = emptyValue(b.value);
    if (aEmpty || bEmpty) return aEmpty === bEmpty ? a.index - b.index : aEmpty ? 1 : -1;
    const left = a.value instanceof Date ? a.value.getTime() : a.value;
    const right = b.value instanceof Date ? b.value.getTime() : b.value;
    const order2 = typeof left === "number" && typeof right === "number" ? left - right : typeof left === "boolean" && typeof right === "boolean" ? Number(left) - Number(right) : collator.compare(String(left), String(right));
    return order2 === 0 ? a.index - b.index : order2 * sign;
  }).map((entry) => entry.row);
}
function DataTable({ label, columns, rows, rowKey, state = "default", stateProps, sort, onSort, sortable = false, sortKey, sortDirection, onSortChange, skeletonRows = 4, onRowClick, rowLabel, rowProps, className = "", style, ...props }) {
  const loadingAnnouncement = useMountedAnnouncement(state === "loading" ? `${label} : chargement\u2026` : void 0);
  const ownSort = sortable || sortKey !== void 0 || sortDirection !== void 0 || Boolean(onSortChange);
  const [internalSort, setInternalSort] = _react2.default.useState(null);
  const controlled = sortKey !== void 0 || sortDirection !== void 0;
  const ownCurrent = controlled ? sortKey && sortDirection ? { key: sortKey, direction: sortDirection } : null : internalSort;
  const current = ownSort ? ownCurrent : sort != null ? sort : null;
  const isSortable = (column) => {
    var _a;
    return ownSort ? (_a = column.sortable) != null ? _a : sortable : Boolean(column.sortable && onSort);
  };
  const toggle = (column) => {
    if (!isSortable(column)) return;
    const direction = (current == null ? void 0 : current.key) === column.key && current.direction === "asc" ? "desc" : "asc";
    if (!ownSort) {
      onSort == null ? void 0 : onSort(column.key, direction);
      return;
    }
    if (!controlled) setInternalSort({ key: column.key, direction });
    onSortChange == null ? void 0 : onSortChange(column.key, direction);
  };
  const sortedColumn = ownSort && current ? columns.find((column) => column.key === current.key) : void 0;
  const shownRows = sortedColumn && current ? sortRows(rows, sortedColumn, current.direction) : rows;
  const empty = state === "empty" || state === "default" && rows.length === 0;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DataTable", props), className: "mairie-data-table w-full overflow-x-auto", "data-state": state, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "table", { ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props), "aria-busy": state === "loading" || void 0, className: `w-full border-collapse text-left ${className}`.trim(), style: { fontSize: "var(--mairie-text-s)", ...style }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "caption", { className: "sr-only", children: label }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "thead", { className: "bg-[var(--mairie-surface-raised)] text-[var(--mairie-muted)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "tr", { children: columns.map((column) => {
        const active = (current == null ? void 0 : current.key) === column.key ? current.direction : null;
        const canSort = isSortable(column);
        return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "th",
          {
            scope: "col",
            "aria-sort": column.sortable || ownSort && canSort ? active ? active === "asc" ? "ascending" : "descending" : "none" : void 0,
            className: `px-4 py-3 font-semibold uppercase tracking-wide ${column.align === "end" || column.kind === "actions" ? "text-right" : ""}`,
            style: { width: column.width, fontSize: "var(--mairie-text-xs)" },
            children: canSort ? (
              // MAIR-1129: none = faint double arrow (35 %, 80 % on hover), asc / desc = arrow in the text colour.
              /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                "button",
                {
                  type: "button",
                  onClick: () => toggle(column),
                  "data-sort": active != null ? active : "none",
                  className: `group -mx-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 uppercase transition-colors hover:bg-[var(--mairie-surface)] hover:text-[var(--mairie-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] ${active ? "text-[var(--mairie-text)]" : ""}`.trim(),
                  style: { borderRadius: "var(--mairie-radius-s)", transitionDuration: "var(--mairie-motion-fast)" },
                  children: [
                    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: column.hideHeader ? "sr-only" : void 0, children: column.header }),
                    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: active ? active === "asc" ? _lucidereact.ArrowUp : _lucidereact.ArrowDown : _lucidereact.ArrowUpDown, size: "xs", className: active ? "" : "opacity-35 transition-opacity group-hover:opacity-80" })
                  ]
                }
              )
            ) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: column.hideHeader ? "sr-only" : void 0, children: column.header })
          },
          column.key
        );
      }) }) }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "tbody", { className: "divide-y divide-[var(--mairie-border)] text-[var(--mairie-text)]", children: [
        state === "loading" && Array.from({ length: skeletonRows }, (_, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "tr", { "aria-hidden": "true", children: columns.map((column) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: "px-4 py-3", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Skeleton, { size: "s" }) }, column.key)) }, `skeleton-${index}`)),
        state === "default" && shownRows.map((row) => {
          var _a;
          const extra = rowProps == null ? void 0 : rowProps(row);
          const interactive = Boolean(onRowClick);
          return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "tr",
            {
              ...extra,
              tabIndex: interactive ? 0 : extra == null ? void 0 : extra.tabIndex,
              "aria-label": interactive && rowLabel ? rowLabel(row) : extra == null ? void 0 : extra["aria-label"],
              "data-interactive": interactive || void 0,
              onClick: interactive ? (event) => {
                var _a2;
                (_a2 = extra == null ? void 0 : extra.onClick) == null ? void 0 : _a2.call(extra, event);
                if (!fromInnerControl(event)) onRowClick(row);
              } : extra == null ? void 0 : extra.onClick,
              onKeyDown: interactive ? (event) => {
                var _a2;
                (_a2 = extra == null ? void 0 : extra.onKeyDown) == null ? void 0 : _a2.call(extra, event);
                if (event.target !== event.currentTarget || event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                onRowClick(row);
              } : extra == null ? void 0 : extra.onKeyDown,
              className: interactive ? `cursor-pointer outline-none hover:bg-[var(--mairie-surface-raised)] focus-visible:bg-[var(--mairie-surface-raised)] focus-visible:shadow-[inset_3px_0_0_var(--mairie-accent)] ${(_a = extra == null ? void 0 : extra.className) != null ? _a : ""}`.trim() : extra == null ? void 0 : extra.className,
              children: columns.map((column) => {
                var _a2, _b;
                const end = column.align === "end" || column.kind === "actions";
                const content = column.cell ? column.cell(row) : String((_a2 = row[column.key]) != null ? _a2 : "");
                return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { "data-kind": (_b = column.kind) != null ? _b : "text", className: `px-4 py-3 align-middle ${end ? "text-right" : ""} ${column.kind === "strong" ? "font-semibold" : ""}`.trim(), children: column.kind === "actions" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "inline-flex items-center justify-end gap-1", children: content }) : content }, column.key);
              })
            },
            rowKey(row)
          );
        }),
        (empty || state === "error") && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "tr", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { colSpan: columns.length, className: "p-0", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DataState, { size: "s", ...stateProps, state: state === "error" ? "error" : "empty" }) }) })
      ] })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "status", "aria-live": "polite", className: "sr-only", children: loadingAnnouncement })
  ] });
}

// src/components/Field/Field.tsx


function fieldDescriptionIds(id, hint, error) {
  return error ? `${id}-error` : hint ? `${id}-hint` : void 0;
}
var labelSize = (size) => size === "xs" ? "xs" : size === "s" ? "s" : size === "m" ? "s" : "m";
var Field = ({ htmlFor, label, hint, error, required = false, size = "m", disabled = false, children, className = "", ...props }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Field", props), "data-size": size, "data-invalid": error ? "true" : void 0, "data-disabled": disabled ? "true" : void 0, className: `mairie-field flex flex-col ${className}`.replace(/\s+/g, " ").trim(), style: { gap: "var(--mairie-space-xs)", ...props.style }, children: [
  /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: `inline-flex items-baseline gap-1 ${disabled ? "opacity-60" : ""}`.trim(), children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "label", { htmlFor, className: "font-medium text-[var(--mairie-text)]", style: { fontSize: `var(--mairie-text-${labelSize(size)})` }, children: label }),
    required ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "text-[var(--mairie-error-text)]", children: "*" }) : null
  ] }),
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: disabled ? "opacity-60" : void 0, children }),
  hint && !error ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${htmlFor}-hint`, className: "text-[var(--mairie-muted)]", style: { fontSize: `var(--mairie-text-${labelSize(size)})` }, children: hint }) : null,
  error ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { id: `${htmlFor}-error`, role: "alert", className: "flex items-center gap-1 text-[var(--mairie-error-text)]", style: { fontSize: `var(--mairie-text-${labelSize(size)})` }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.AlertCircle, size: "s" }),
    error
  ] }) : null
] });
function controlClass(invalid) {
  return `w-full rounded-[var(--mairie-radius-m)] border bg-[var(--mairie-control-background)] text-[var(--mairie-text)] outline-none transition placeholder:text-[var(--mairie-muted)] focus-within:ring-2 focus-within:ring-[var(--mairie-accent)]/20 disabled:cursor-not-allowed disabled:bg-[var(--mairie-surface-raised)] ${invalid ? "border-[var(--mairie-error-text)] focus-within:border-[var(--mairie-error-text)]" : "border-[var(--mairie-control-border)] focus-within:border-[var(--mairie-accent)]"}`;
}
function controlStyle(size) {
  return { minHeight: `var(--mairie-control-${size})`, fontSize: `var(--mairie-text-${size})`, paddingInline: `var(--mairie-space-${size === "xs" ? "xs" : "s"})` };
}

// src/components/DatePicker/DatePicker.tsx



// src/components/DatePicker/components/DateShortcuts/DateShortcuts.tsx

function DateShortcuts({ shortcuts, value, isDisabled, onPick }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "group", "aria-label": "Raccourcis", className: "flex flex-wrap border-b border-[var(--mairie-border)]", style: { gap: 6, paddingBottom: 10, marginBottom: 8, width: 280, maxWidth: "100%" }, children: shortcuts.map((shortcut) => {
    const pressed = shortcut.value === value;
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "button",
      {
        type: "button",
        "aria-pressed": pressed,
        disabled: isDisabled(shortcut.value),
        onClick: () => onPick(shortcut.value),
        className: `rounded-full border transition-colors duration-[var(--mairie-motion-fast)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed disabled:opacity-45 ${pressed ? "border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)] font-semibold text-[var(--mairie-accent)]" : "border-[var(--mairie-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)] enabled:hover:bg-[var(--mairie-surface-raised)]"}`,
        style: { height: 28, paddingInline: 10, fontSize: "var(--mairie-text-s)" },
        children: shortcut.label
      },
      shortcut.id
    );
  }) });
}

// src/components/DatePicker/components/DateTrigger/DateTrigger.tsx


function DateTrigger({ id, icon, name, longText, shortText, placeholder, display, open, controls, disabled, invalid, required, describedBy, size, clearLabel, onToggle, onOpen, onClear, triggerRef }) {
  const empty = !longText;
  const longClass = display === "auto" ? "hidden @[15rem]:inline" : display === "long" ? "inline" : "hidden";
  const shortClass = display === "auto" ? "inline @[15rem]:hidden" : display === "short" ? "inline" : "hidden";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "@container relative", children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "button",
      {
        ref: triggerRef,
        id,
        type: "button",
        "aria-label": name,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-controls": open ? controls : void 0,
        "data-invalid": invalid ? "true" : void 0,
        "data-required": required ? "true" : void 0,
        "aria-describedby": describedBy,
        disabled,
        onClick: onToggle,
        onKeyDown: (event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            onOpen();
          }
        },
        "data-open": open ? "true" : void 0,
        className: `${controlClass(invalid)} flex cursor-pointer items-center gap-2 text-left disabled:cursor-not-allowed ${open ? "border-[var(--mairie-accent)] ring-2 ring-[var(--mairie-accent)]/20" : ""}`.trim(),
        style: { ...controlStyle(size), paddingRight: empty || disabled ? void 0 : `calc(var(--mairie-control-${size}) - 4px)` },
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon, size: size === "xs" ? "xs" : "s", className: "text-[var(--mairie-muted)]" }),
          empty ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "min-w-0 flex-1 truncate text-[var(--mairie-muted)]", children: placeholder }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "min-w-0 flex-1 truncate", "data-value-text": "true", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: longClass, "data-format": "long", children: longText }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: shortClass, "data-format": "short", children: shortText })
          ] })
        ]
      }
    ),
    !empty && !disabled ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconButton, { icon: _lucidereact.X, label: clearLabel, size: size === "xl" || size === "l" ? "m" : "s", onClick: onClear, className: "absolute right-1 top-1/2 -translate-y-1/2" }) : null
  ] });
}

// src/components/DatePicker/use-date-popover.ts

function useDatePopover(disabled = false) {
  const [requested, setOpen] = _react2.default.useState(false);
  const open = requested && !disabled;
  const wrapper = _react2.default.useRef(null);
  const trigger = _react2.default.useRef(null);
  const close = _react2.default.useCallback((returnFocus = true) => {
    var _a;
    setOpen(false);
    if (returnFocus) (_a = trigger.current) == null ? void 0 : _a.focus();
  }, []);
  _react2.default.useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (wrapper.current && !wrapper.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", outside);
    return () => document.removeEventListener("mousedown", outside);
  }, [open]);
  const popoverProps = {
    onKeyDown: (event) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  };
  const wrapperProps = {
    ref: wrapper,
    onBlur: (event) => {
      const next = event.relatedTarget;
      if (open && next && wrapper.current && !wrapper.current.contains(next)) setOpen(false);
    }
  };
  return { open, setOpen, close, toggle: () => {
    if (!disabled) setOpen((value) => !value);
  }, trigger, wrapperProps, popoverProps };
}

// src/components/DatePicker/DatePicker.tsx

function datePickerShortcuts(today = toIsoDate(/* @__PURE__ */ new Date())) {
  return [
    { id: "today", label: "Aujourd\u2019hui", value: today },
    { id: "tomorrow", label: "Demain", value: addDays(today, 1) },
    { id: "next-monday", label: "Lundi prochain", value: addDays(today, 7 - weekdayIndex(today)) },
    { id: "in-a-week", label: "Dans une semaine", value: addDays(today, 7) }
  ];
}
function DatePicker({
  label,
  hint,
  error,
  required = false,
  disabled = false,
  size = "m",
  id,
  name,
  value,
  defaultValue = null,
  onChange,
  placeholder = "Choisir une date",
  startView = "days",
  shortcuts = true,
  events,
  display = "auto",
  min,
  max,
  disabledDates,
  className = "",
  ...props
}) {
  const generated = _react2.default.useId();
  const fieldId = id != null ? id : `date-picker-${generated.replace(/:/g, "")}`;
  const popoverId = `${fieldId}-popover`;
  const [inner, setInner] = _react2.default.useState(defaultValue);
  const current = value !== void 0 ? value : inner;
  const chosen = parseIsoDate(current) ? current : null;
  const bounds = { min, max, disabledDates };
  const popover = useDatePopover(disabled);
  const commit = (next) => {
    if (value === void 0) setInner(next);
    onChange == null ? void 0 : onChange(next);
  };
  const pick = (iso) => {
    commit(iso);
    popover.close();
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Field, { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DatePicker", props), htmlFor: fieldId, label, hint, error, required, size, disabled, className, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...popover.wrapperProps, className: "relative", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      DateTrigger,
      {
        id: fieldId,
        triggerRef: popover.trigger,
        icon: _lucidereact.Calendar,
        name: `${label}${required ? " (obligatoire)" : ""}, ${chosen ? formatFullDate(chosen) : "aucune date choisie"}`,
        longText: chosen ? formatFullDate(chosen) : "",
        shortText: chosen ? formatShortDate(chosen) : "",
        placeholder,
        display,
        open: popover.open,
        controls: popoverId,
        disabled,
        invalid: Boolean(error),
        required,
        describedBy: fieldDescriptionIds(fieldId, hint, error),
        size,
        clearLabel: `Effacer la date \xAB ${label} \xBB`,
        onToggle: popover.toggle,
        onOpen: () => popover.setOpen(true),
        onClear: () => {
          var _a;
          commit(null);
          (_a = popover.trigger.current) == null ? void 0 : _a.focus();
        }
      }
    ),
    name ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { type: "hidden", name, value: chosen != null ? chosen : "" }) : null,
    popover.open ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ...popover.popoverProps,
        id: popoverId,
        role: "dialog",
        "aria-label": `${label} : choisir une date`,
        className: "mairie-popover-in absolute left-0 z-[45] rounded-[var(--mairie-radius-l)] border border-[var(--mairie-border)] bg-[var(--mairie-surface)]",
        style: { top: "calc(100% + 6px)", padding: 12, boxShadow: "var(--mairie-shadow-pop)", maxWidth: "calc(100vw - 32px)" },
        children: [
          shortcuts ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DateShortcuts, { shortcuts: datePickerShortcuts(), value: chosen, isDisabled: (iso) => isDateDisabled(iso, bounds), onPick: pick }) : null,
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Calendar, { value: chosen, onChange: pick, autoFocus: true, defaultView: startView, events, min, max, disabledDates, label: `Calendrier : ${label}` })
        ]
      }
    ) : null
  ] }) });
}

// src/components/DateRangePicker/DateRangePicker.tsx



// src/components/DateRangePicker/components/RangeFooter/RangeFooter.tsx

function RangeFooter({ summary, detail, canApply, canClear, onClear, onApply }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center justify-between border-t border-[var(--mairie-border)]", style: { gap: 10, marginTop: 10, paddingTop: 10 }, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _chunkMEZZDBCOcjs.Text, { as: "span", size: "s", tone: "muted", "aria-live": "polite", "data-range-summary": "true", children: [
      summary ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { as: "strong", size: "s", weight: "semibold", children: summary }),
        " \xB7 "
      ] }) : null,
      detail
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex", style: { gap: 8 }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { label: "Effacer", variant: "ghost", tone: "neutral", size: "s", disabled: !canClear, onClick: onClear }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { label: "Appliquer", size: "s", disabled: !canApply, onClick: onApply })
    ] })
  ] });
}

// src/components/DateRangePicker/components/RangePresets/RangePresets.tsx

function RangePresets({ presets: presets2, start, end, isDisabled, onPick }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "group", "aria-label": "P\xE9riodes pr\xE9d\xE9finies", className: "flex flex-row flex-wrap border-b border-[var(--mairie-border)] pb-2.5 sm:min-w-[156px] sm:flex-col sm:flex-nowrap sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0", style: { gap: 2 }, children: presets2.map((preset2) => {
    const pressed = preset2.start === start && preset2.end === end;
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "button",
      {
        type: "button",
        "aria-pressed": pressed,
        disabled: isDisabled(preset2),
        onClick: () => onPick(preset2),
        className: `whitespace-nowrap rounded-[var(--mairie-radius-s)] text-left transition-colors duration-[var(--mairie-motion-fast)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed disabled:opacity-45 ${pressed ? "bg-[var(--mairie-accent-surface)] font-semibold text-[var(--mairie-accent)]" : "text-[var(--mairie-text)] enabled:hover:bg-[var(--mairie-surface-raised)]"}`,
        style: { height: 34, paddingInline: 10, fontSize: "var(--mairie-text-s)" },
        children: preset2.label
      },
      preset2.id
    );
  }) });
}

// src/components/DateRangePicker/DateRangePicker.tsx

function dateRangePresets(today = toIsoDate(/* @__PURE__ */ new Date())) {
  const month = startOfMonth(today);
  const previous = addMonths(month, -1);
  const next = addMonths(month, 1);
  return [
    { id: "today", label: "Aujourd\u2019hui", start: today, end: today },
    { id: "last-7-days", label: "7 derniers jours", start: addDays(today, -6), end: today },
    { id: "last-30-days", label: "30 derniers jours", start: addDays(today, -29), end: today },
    { id: "this-month", label: "Ce mois-ci", start: month, end: endOfMonth(month) },
    { id: "last-month", label: "Mois dernier", start: previous, end: endOfMonth(previous) },
    { id: "next-month", label: "Mois prochain", start: next, end: endOfMonth(next) },
    { id: "this-year", label: "Cette ann\xE9e", start: `${today.slice(0, 4)}-01-01`, end: `${today.slice(0, 4)}-12-31` }
  ];
}
var validRange = (range) => range && parseIsoDate(range.start) && parseIsoDate(range.end) && range.start <= range.end ? range : null;
function DateRangePicker({
  label,
  hint,
  error,
  required = false,
  disabled = false,
  size = "m",
  id,
  startName,
  endName,
  value,
  defaultValue = null,
  onChange,
  placeholder = "Choisir une p\xE9riode",
  presets: presets2,
  events,
  display = "auto",
  min,
  max,
  disabledDates,
  className = "",
  ...props
}) {
  var _a, _b, _c;
  const generated = _react2.default.useId();
  const fieldId = id != null ? id : `date-range-picker-${generated.replace(/:/g, "")}`;
  const popoverId = `${fieldId}-popover`;
  const [inner, setInner] = _react2.default.useState(defaultValue);
  const chosen = validRange(value !== void 0 ? value : inner);
  const popover = useDatePopover(disabled);
  const [draft, setDraft] = _react2.default.useState({ start: null, end: null });
  const [hover, setHover] = _react2.default.useState(null);
  const [calendarKey, setCalendarKey] = _react2.default.useState(0);
  const list = presets2 === false ? [] : presets2 != null ? presets2 : dateRangePresets();
  const commit = (next) => {
    if (value === void 0) setInner(next);
    onChange == null ? void 0 : onChange(next);
  };
  const openWith = (open) => {
    var _a2, _b2;
    if (open) {
      setDraft({ start: (_a2 = chosen == null ? void 0 : chosen.start) != null ? _a2 : null, end: (_b2 = chosen == null ? void 0 : chosen.end) != null ? _b2 : null });
      setHover(null);
      setCalendarKey(0);
    }
    popover.setOpen(open);
  };
  const pickDay = (iso) => {
    setDraft(({ start, end }) => !start || end || iso < start ? { start: iso, end: null } : { start, end: iso });
  };
  const pickPreset = (preset2) => {
    setDraft({ start: preset2.start, end: preset2.end });
    setCalendarKey((key) => key + 1);
  };
  const previewing = Boolean(draft.start && !draft.end && hover && hover >= draft.start);
  const rangeEnd = (_a = draft.end) != null ? _a : previewing ? hover : null;
  const summary = draft.start && draft.end ? formatDateRange(draft.start, draft.end) : draft.start ? formatShortDate(draft.start) : "";
  const detail = draft.start && draft.end ? formatDayCount(rangeDayCount(draft.start, draft.end)) : draft.start ? "choisissez la date de fin" : "Choisissez la date de d\xE9but";
  const text = chosen ? formatDateRange(chosen.start, chosen.end) : "";
  const days = chosen ? formatDayCount(rangeDayCount(chosen.start, chosen.end)) : "";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Field, { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DateRangePicker", props), htmlFor: fieldId, label, hint, error, required, size, disabled, className, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...popover.wrapperProps, className: "relative", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      DateTrigger,
      {
        id: fieldId,
        triggerRef: popover.trigger,
        icon: _lucidereact.CalendarRange,
        name: `${label}${required ? " (obligatoire)" : ""}, ${chosen ? `${text}, ${days}` : "aucune p\xE9riode choisie"}`,
        longText: chosen ? `${text} \xB7 ${days}` : "",
        shortText: text,
        placeholder,
        display,
        open: popover.open,
        controls: popoverId,
        disabled,
        invalid: Boolean(error),
        required,
        describedBy: fieldDescriptionIds(fieldId, hint, error),
        size,
        clearLabel: `Effacer la p\xE9riode \xAB ${label} \xBB`,
        onToggle: () => openWith(!popover.open),
        onOpen: () => openWith(true),
        onClear: () => {
          var _a2;
          commit(null);
          (_a2 = popover.trigger.current) == null ? void 0 : _a2.focus();
        }
      }
    ),
    startName ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { type: "hidden", name: startName, value: (_b = chosen == null ? void 0 : chosen.start) != null ? _b : "" }) : null,
    endName ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { type: "hidden", name: endName, value: (_c = chosen == null ? void 0 : chosen.end) != null ? _c : "" }) : null,
    popover.open ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ...popover.popoverProps,
        id: popoverId,
        role: "dialog",
        "aria-label": `${label} : choisir une p\xE9riode`,
        className: "mairie-popover-in absolute left-0 z-[45] rounded-[var(--mairie-radius-l)] border border-[var(--mairie-border)] bg-[var(--mairie-surface)]",
        style: { top: "calc(100% + 6px)", padding: 12, boxShadow: "var(--mairie-shadow-pop)", maxWidth: "calc(100vw - 32px)" },
        children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-col sm:flex-row", style: { gap: 12 }, children: [
            list.length ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              RangePresets,
              {
                presets: list,
                start: draft.start,
                end: draft.end,
                isDisabled: (preset2) => isDateDisabled(preset2.start, { min, max }) || isDateDisabled(preset2.end, { min, max }),
                onPick: pickPreset
              }
            ) : null,
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              Calendar,
              {
                defaultMonth: draft.start,
                rangeStart: draft.start,
                rangeEnd,
                rangePreview: previewing,
                onDayHover: setHover,
                onChange: pickDay,
                autoFocus: calendarKey === 0,
                events,
                min,
                max,
                disabledDates,
                label: `Calendrier : ${label}`
              },
              calendarKey
            )
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            RangeFooter,
            {
              summary,
              detail,
              canApply: Boolean(draft.start && draft.end),
              canClear: Boolean(draft.start || chosen),
              onClear: () => {
                setDraft({ start: null, end: null });
                setHover(null);
                commit(null);
              },
              onApply: () => {
                commit({ start: draft.start, end: draft.end });
                popover.close();
              }
            }
          )
        ]
      }
    ) : null
  ] }) });
}

// src/components/DateTime/DateTime.tsx
var _shared = require('@mairie360/lib-components/shared');

var options = {
  short: { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" },
  medium: { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" },
  long: { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" },
  dateOnly: { day: "numeric", month: "long", year: "numeric" }
};
function parseDateValue(value) {
  if (value === null || value === void 0 || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
function formatRelative(date, now = /* @__PURE__ */ new Date()) {
  const seconds = Math.round((date.getTime() - now.getTime()) / 1e3);
  const abs = Math.abs(seconds);
  const relative = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
  if (abs < 45) return relative.format(0, "second").replace(/^maintenant$/, "\xE0 l\u2019instant");
  if (abs < 3600) return relative.format(Math.round(seconds / 60), "minute");
  if (abs < 86400) return relative.format(Math.round(seconds / 3600), "hour");
  return relative.format(Math.round(seconds / 86400), "day");
}
function formatDateTime(value, format = "medium", timeZone = _shared.getInstanceTimeZone.call(void 0, ), now) {
  const date = parseDateValue(value);
  if (!date) return null;
  if (format === "relative") return formatRelative(date, now);
  return new Intl.DateTimeFormat("fr-FR", { ...options[format], timeZone }).format(date);
}
var DateTime = ({ value, format = "medium", now, timeZone, unavailableText = "Indisponible", size = "s", tone = "default", ...props }) => {
  const date = parseDateValue(value);
  if (!date) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Caption, { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DateTime", props), "data-format": "unavailable", size, children: unavailableText });
  const text = formatDateTime(date, format, timeZone, now);
  const title = format === "relative" ? formatDateTime(date, "long", timeZone) : void 0;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DateTime", props), as: "time", size, tone, dateTime: date.toISOString(), title, "data-format": format, children: text });
};

// src/components/DescriptionList/DescriptionList.tsx

function DescriptionList({ items, labelWidth = 160, layout = "inline", className = "", style, ...props }) {
  const stacked = layout === "stacked";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "dl", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DescriptionList", props), "data-layout": layout, className: `flex flex-col ${className}`.trim(), style: { fontSize: "var(--mairie-text-s)", ...style }, children: items.map((item, index) => {
    var _a;
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `flex flex-col gap-0.5 border-b border-[var(--mairie-border)] py-2.5 ${stacked ? "" : "sm:flex-row sm:gap-4"}`.trim(), children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "dt", { className: "shrink-0 text-[var(--mairie-muted)]", style: stacked ? void 0 : { width: `min(100%, ${labelWidth}px)` }, children: item.label }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "dd", { className: "m-0 min-w-0 flex-1 break-words text-[var(--mairie-text)]", children: item.value })
    ] }, (_a = item.id) != null ? _a : typeof item.label === "string" ? item.label : index);
  }) });
}

// src/components/Divider/Divider.tsx

function Divider({ label, orientation = "horizontal", className = "", style, ...props }) {
  const vertical = orientation === "vertical";
  if (!vertical && !label) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "hr", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Divider", props), "data-orientation": "horizontal", className: `m-0 h-px w-full border-0 bg-[var(--mairie-border)] ${className}`.trim(), style });
  }
  if (vertical) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Divider", props), role: "separator", "aria-orientation": "vertical", "aria-label": label, "data-orientation": "vertical", className: `w-px self-stretch bg-[var(--mairie-border)] ${className}`.trim(), style });
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Divider", props), role: "separator", "aria-orientation": "horizontal", "aria-label": label, "data-orientation": "horizontal", className: `flex w-full items-center text-[var(--mairie-muted)] ${className}`.trim(), style: { gap: "var(--mairie-space-m)", fontSize: "var(--mairie-text-s)", ...style }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "h-px flex-1 bg-[var(--mairie-border)]" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: label }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "h-px flex-1 bg-[var(--mairie-border)]" })
  ] });
}

// src/components/Drawer/Drawer.tsx



var drawerWidths = { s: 420, m: 480, l: 720 };
var Drawer = ({ open, title, onClose, size = "m", footer, closeLabel = "Fermer le panneau", children, className = "", style, ...props }) => {
  const titleId = _react.useId.call(void 0, );
  const panel = _react.useRef.call(void 0, null);
  _chunkMEZZDBCOcjs.useDialogFocus.call(void 0, open, panel, onClose);
  if (!open) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Drawer", props), className: `${_chunkMEZZDBCOcjs.dialogBackdropClass} flex justify-end`, onMouseDown: (event) => {
    if (event.target === event.currentTarget) onClose();
  }, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
      ref: panel,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": titleId,
      tabIndex: -1,
      "data-size": size,
      className: `flex h-full w-full flex-col border-l border-[var(--mairie-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)] shadow-xl outline-none ${className}`.trim(),
      style: { maxWidth: drawerWidths[size], ...style },
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { "data-dialog-header": "", className: "flex items-start justify-between gap-4 border-b border-[var(--mairie-border)]", style: { padding: "var(--mairie-space-m) var(--mairie-space-l)" }, children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.ModalTitle, { id: titleId, children: title }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", "aria-label": closeLabel, onClick: onClose, className: "-mr-2 inline-flex size-9 shrink-0 items-center justify-center rounded-md text-[var(--mairie-muted)] hover:bg-[var(--mairie-surface-raised)] hover:text-[var(--mairie-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.X, size: "m" }) })
        ] }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "min-h-0 flex-1 overflow-y-auto", style: { padding: "var(--mairie-space-l)" }, children }),
        footer && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "footer", { className: "flex flex-wrap justify-end gap-2 border-t border-[var(--mairie-border)]", style: { padding: "var(--mairie-space-m) var(--mairie-space-l)" }, children: footer })
      ]
    }
  ) });
};

// src/components/TextField/TextField.tsx



var typeIcons = { email: _lucidereact.Mail, password: _lucidereact.Lock, tel: _lucidereact.Phone, date: _lucidereact.Calendar, time: _lucidereact.Clock, search: _lucidereact.Search };
var TextField = _react2.default.forwardRef(function TextField2({ label, hint, error, type = "text", size = "m", icon, onClear, trailing, required, disabled, id, className = "", style, ...props }, ref) {
  var _a;
  const generated = _react2.default.useId();
  const inputId = id != null ? id : `field-${generated}`;
  const [revealed, setRevealed] = _react2.default.useState(false);
  const leading = icon === null ? null : icon != null ? icon : typeIcons[type];
  const inputType = type === "password" && revealed ? "text" : type;
  const showClear = type === "search" && Boolean(onClear) && Boolean((_a = props.value) != null ? _a : props.defaultValue);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Field, { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "TextField", props), htmlFor: inputId, label, hint, error, required, size, disabled, className, style, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `flex items-center gap-2 ${controlClass(Boolean(error))}`, style: controlStyle(size), "data-type": type, children: [
    leading ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: leading, size: size === "xl" ? "l" : size === "xs" ? "xs" : "s", className: "text-[var(--mairie-muted)]" }) : null,
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "input",
      {
        ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
        ref,
        id: inputId,
        type: inputType,
        required,
        disabled,
        "aria-invalid": error ? true : void 0,
        "aria-describedby": fieldDescriptionIds(inputId, hint, error),
        className: "min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--mairie-muted)] focus-within:shadow-[inset_0_-2px_0_var(--mairie-accent)]",
        style: { fontSize: "inherit", height: "100%" }
      }
    ),
    type === "password" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", "aria-label": revealed ? "Masquer le mot de passe" : "Afficher le mot de passe", "aria-pressed": revealed, onClick: () => setRevealed((value) => !value), disabled, className: "inline-flex items-center justify-center rounded-[var(--mairie-radius-s)] text-[var(--mairie-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]", style: { width: "var(--mairie-control-xs)", height: "var(--mairie-control-xs)" }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: revealed ? _lucidereact.EyeOff : _lucidereact.Eye, size: "s" }) }) : null,
    showClear ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", "aria-label": "Effacer la recherche", onClick: onClear, disabled, className: "inline-flex items-center justify-center rounded-[var(--mairie-radius-s)] text-[var(--mairie-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]", style: { width: "var(--mairie-control-xs)", height: "var(--mairie-control-xs)" }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.X, size: "s" }) }) : null,
    trailing
  ] }) });
});

// src/components/FieldPresets/FieldPresets.tsx


// src/kit/password.ts
var NEW_PASSWORD_HINT = "12 caract\xE8res minimum. \xC9vitez les mots de passe courants, votre e-mail, votre pr\xE9nom et votre nom.";

// src/components/FieldPresets/FieldPresets.tsx

function preset(name, defaults2) {
  const Preset = _react2.default.forwardRef(function Preset2(props, ref) {
    const overrides = Object.fromEntries(Object.entries(props).filter(([, value]) => value !== void 0));
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, TextField, { ref, ...defaults2, label: defaults2.label, "data-preset": name, ...overrides, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, `${name}Field`, props) });
  });
  Preset.displayName = `${name}Field`;
  return Preset;
}
var EmailField = preset("Email", { type: "email", label: "Adresse e-mail", autoComplete: "email", inputMode: "email" });
var PasswordField = preset("Password", { type: "password", label: "Mot de passe", autoComplete: "current-password" });
var NewPasswordField = preset("NewPassword", { type: "password", label: "Nouveau mot de passe", autoComplete: "new-password", hint: NEW_PASSWORD_HINT });
var SearchField = preset("Search", { type: "search", label: "Rechercher", placeholder: "Rechercher\u2026", autoComplete: "off" });
var PhoneField = preset("Phone", { type: "tel", label: "T\xE9l\xE9phone", autoComplete: "tel", inputMode: "tel" });
var DateField = preset("Date", { type: "date", label: "Date" });
var TimeField = preset("Time", { type: "time", label: "Heure" });
var NumberField = preset("Number", { type: "number", label: "Quantit\xE9", inputMode: "numeric" });
var NameField = preset("Name", { type: "text", label: "Nom", autoComplete: "name" });
var FieldPresets = { email: EmailField, password: PasswordField, newPassword: NewPasswordField, time: TimeField, search: SearchField, phone: PhoneField, date: DateField, number: NumberField, name: NameField };

// src/components/FileField/FileField.tsx



var formatSize = (bytes) => bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1).replace(".0", "")} Mo` : `${Math.max(1, Math.round(bytes / 1e3))} Ko`;
var FileField = _react2.default.forwardRef(function FileField2({ label, hint, error, size = "m", files = [], onChange, previewSrc, prompt = "Glisser un fichier ou parcourir", constraint, required, disabled, id, className = "", style, multiple, ...props }, ref) {
  const generated = _react2.default.useId();
  const inputId = id != null ? id : `file-${generated}`;
  const [dragging, setDragging] = _react2.default.useState(false);
  const emit = (list) => {
    if (!list || disabled) return;
    onChange == null ? void 0 : onChange(Array.from(list));
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Field, { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "FileField", props), htmlFor: inputId, label, hint, error, required, size, disabled, className, style, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      "data-dragging": dragging || void 0,
      onDragOver: (event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      },
      onDragLeave: () => setDragging(false),
      onDrop: (event) => {
        event.preventDefault();
        setDragging(false);
        emit(event.dataTransfer.files);
      },
      className: `flex flex-col items-center justify-center rounded-[var(--mairie-radius-m)] border border-dashed bg-[var(--mairie-surface-raised)] text-center ${error ? "border-[var(--mairie-error-text)]" : dragging ? "border-[var(--mairie-accent)]" : "border-[var(--mairie-control-border)]"}`,
      style: { gap: "var(--mairie-space-s)", padding: "var(--mairie-space-l) var(--mairie-space-m)" },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props), ref, id: inputId, type: "file", multiple, required, disabled, "aria-invalid": error ? true : void 0, "aria-describedby": fieldDescriptionIds(inputId, hint, error), onChange: (event) => {
          emit(event.target.files);
          event.target.value = "";
        }, className: "sr-only" }),
        files.length > 0 ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
          previewSrc ? (
            // eslint-disable-next-line @next/next/no-img-element -- object URL preview provided by the consumer
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { src: previewSrc, alt: "", className: "rounded-full object-cover", style: { width: "var(--mairie-avatar-xl)", height: "var(--mairie-avatar-xl)" } })
          ) : null,
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "font-medium text-[var(--mairie-text)]", style: { fontSize: "var(--mairie-text-s)" }, children: files.map((file) => `${file.name} \xB7 ${formatSize(file.size)}`).join(", ") }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center", style: { gap: "var(--mairie-space-s)" }, children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "label", { htmlFor: inputId, className: "cursor-pointer font-semibold text-[var(--mairie-accent)] underline underline-offset-4", style: { fontSize: "var(--mairie-text-s)" }, children: "Remplacer" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.CancelButton, { label: "Retirer", size: "xs", variant: "ghost", onClick: () => onChange == null ? void 0 : onChange([]), disabled })
          ] })
        ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Upload, size: "l", className: "text-[var(--mairie-muted)]" }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "label", { htmlFor: inputId, className: "cursor-pointer font-medium text-[var(--mairie-text)]", style: { fontSize: "var(--mairie-text-s)" }, children: prompt }),
          constraint ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-xs)" }, children: constraint }) : null
        ] })
      ]
    }
  ) });
});

// src/components/FilterSelect/FilterSelect.tsx



function FilterSelect({ mode = "native", ...props }) {
  return mode === "menu" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, FilterMenu, { ...props }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, NativeFilter, { ...props });
}
var frameClass = (active, disabled, className) => `relative inline-flex items-center rounded-[var(--mairie-radius-m)] border font-medium transition ${active ? "border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)] text-[var(--mairie-accent)]" : "border-[var(--mairie-control-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)]"} ${disabled ? "opacity-60" : ""} ${className}`.replace(/\s+/g, " ").trim();
var buttonText = (label, current, allLabel, showAllLabel) => current ? `${label} : ${current.label}` : showAllLabel ? `${label} : ${allLabel}` : label;
var frameStyle = (size, style) => ({ height: `var(--mairie-control-${size})`, paddingInline: "var(--mairie-space-s)", gap: "var(--mairie-space-xs)", fontSize: `var(--mairie-text-${size})`, ...style });
function FilterMenu({ label, options: options2, value, onChange, allLabel = "Tous", size = "m", icon = true, showAllLabel = false, disabled, className = "", style, id, ...props }) {
  const generated = _react2.default.useId();
  const base = id != null ? id : `filter-${generated}`;
  const [open, setOpen] = _react2.default.useState(false);
  const button = _react2.default.useRef(null);
  const menu = _react2.default.useRef(null);
  const choices = [{ value: "", label: allLabel }, ...options2];
  const active = value !== "";
  const current = options2.find((option) => option.value === value);
  const items = () => {
    var _a, _b;
    return Array.from((_b = (_a = menu.current) == null ? void 0 : _a.querySelectorAll('[role="menuitemradio"]:not([aria-disabled="true"])')) != null ? _b : []);
  };
  const close = (restore = true) => {
    var _a;
    setOpen(false);
    if (restore) (_a = button.current) == null ? void 0 : _a.focus();
  };
  _react2.default.useEffect(() => {
    var _a, _b;
    if (!open) return;
    (_b = (_a = items().find((item) => item.getAttribute("aria-checked") === "true")) != null ? _a : items()[0]) == null ? void 0 : _b.focus();
    const outside = (event) => {
      var _a2, _b2;
      if (!((_a2 = menu.current) == null ? void 0 : _a2.contains(event.target)) && !((_b2 = button.current) == null ? void 0 : _b2.contains(event.target))) setOpen(false);
    };
    document.addEventListener("mousedown", outside);
    return () => document.removeEventListener("mousedown", outside);
  }, [open]);
  const choose = (next) => {
    onChange(next);
    close();
  };
  const onMenuKey = (event) => {
    const list = items();
    const index = list.indexOf(document.activeElement);
    const go = (target) => {
      var _a;
      event.preventDefault();
      (_a = list[(target + list.length) % list.length]) == null ? void 0 : _a.focus();
    };
    if (event.key === "ArrowDown") go(index + 1);
    else if (event.key === "ArrowUp") go(index - 1);
    else if (event.key === "Home") go(0);
    else if (event.key === "End") go(list.length - 1);
    else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") close(false);
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "FilterSelect", props), className: "relative inline-flex", "data-mode": "menu", children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "button",
      {
        ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
        ref: button,
        id: base,
        type: "button",
        disabled,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? `${base}-menu` : void 0,
        "aria-label": buttonText(label, current, allLabel, showAllLabel),
        onClick: () => setOpen((value2) => !value2),
        onKeyDown: (event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        },
        className: `${frameClass(active, disabled, className)} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed`,
        style: frameStyle(size, style),
        "data-active": active || void 0,
        "data-size": size,
        children: [
          icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Filter, size: size === "l" ? "m" : "s" }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "whitespace-nowrap", children: buttonText(label, current, allLabel, showAllLabel) }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ChevronDown, size: size === "l" ? "m" : "s" })
        ]
      }
    ),
    open && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: menu,
        id: `${base}-menu`,
        role: "menu",
        "aria-labelledby": `${base}-label`,
        onKeyDown: onMenuKey,
        className: "absolute left-0 top-[calc(100%+4px)] z-50 min-w-[12rem] overflow-hidden rounded-md border border-[var(--mairie-border)] bg-[var(--mairie-surface)] p-1 text-[var(--mairie-text)] shadow-md",
        style: { fontSize: "var(--mairie-text-s)" },
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { id: `${base}-label`, role: "presentation", className: "px-2 py-1.5 font-semibold text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-xs)" }, children: label }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "group", "aria-labelledby": `${base}-label`, children: choices.map((choice) => {
            const checked = choice.value === value;
            return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
              "div",
              {
                role: "menuitemradio",
                "aria-checked": checked,
                "aria-disabled": choice.disabled || void 0,
                tabIndex: -1,
                onClick: () => {
                  if (!choice.disabled) choose(choice.value);
                },
                onKeyDown: (event) => {
                  if ((event.key === "Enter" || event.key === " ") && !choice.disabled) {
                    event.preventDefault();
                    choose(choice.value);
                  }
                },
                className: `relative flex cursor-pointer items-center gap-2 rounded-sm py-1.5 pl-8 pr-2 outline-none focus-visible:bg-[var(--mairie-surface-raised)] focus-visible:outline-2 focus-visible:outline-[var(--mairie-accent)] ${checked ? "bg-[var(--mairie-accent-surface)] font-medium text-[var(--mairie-accent)]" : "hover:bg-[var(--mairie-surface-raised)]"} ${choice.disabled ? "pointer-events-none opacity-50" : ""}`,
                children: [
                  checked ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Check, size: "s", className: "absolute left-2" }) : null,
                  choice.label
                ]
              },
              choice.value || "__all"
            );
          }) })
        ]
      }
    )
  ] });
}
function NativeFilter({ label, options: options2, value, onChange, allLabel = "Tous", size = "m", icon = true, showAllLabel = false, disabled, className = "", style, ...props }) {
  const active = value !== "";
  const current = options2.find((option) => option.value === value);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "FilterSelect", props), className: `relative inline-flex items-center rounded-[var(--mairie-radius-m)] border font-medium transition focus-within:ring-2 focus-within:ring-[var(--mairie-accent)]/20 ${active ? "border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)] text-[var(--mairie-accent)]" : "border-[var(--mairie-control-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)]"} ${disabled ? "opacity-60" : ""} ${className}`.replace(/\s+/g, " ").trim(), style: { height: `var(--mairie-control-${size})`, paddingInline: "var(--mairie-space-s)", gap: "var(--mairie-space-xs)", fontSize: `var(--mairie-text-${size})`, ...style }, "data-active": active || void 0, "data-size": size, children: [
    icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Filter, size: size === "l" ? "m" : "s" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "whitespace-nowrap", children: buttonText(label, current, allLabel, showAllLabel) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ChevronDown, size: size === "l" ? "m" : "s" }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "select", { ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props), "aria-label": label, value, disabled, onChange: (event) => onChange(event.target.value), className: "absolute inset-0 h-full w-full cursor-pointer opacity-0", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "option", { value: "", children: allLabel }),
      options2.map((option) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "option", { value: option.value, disabled: option.disabled, children: option.label }, option.value))
    ] })
  ] });
}

// src/components/FormActions/FormActions.tsx

var FORM_ACTIONS_CLEAN_STATUS = "Aucune modification \xE0 enregistrer.";
var FormActions = ({ status, busy = false, saveDisabled = false, saveLabel, cancelLabel, onCancel, dirty, sticky = false, children, className = "", style, ...props }) => {
  const tracked = dirty !== void 0;
  const clean = dirty === false;
  const shownStatus = status != null ? status : clean ? FORM_ACTIONS_CLEAN_STATUS : null;
  const announcedStatus = useMountedAnnouncement(shownStatus);
  const frame = dirty ? "border border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)]" : tracked ? `border border-transparent border-t-[var(--mairie-border)] ${sticky ? "bg-[var(--mairie-surface)]" : ""}` : `border-t border-[var(--mairie-border)] ${sticky ? "bg-[var(--mairie-surface)]" : ""}`;
  const box = tracked ? { gap: "var(--mairie-space-s)", padding: "12px 16px", borderRadius: dirty ? "var(--mairie-radius-m)" : void 0, transitionProperty: "background-color, border-color", transitionDuration: "var(--mairie-motion-fast)", transitionTimingFunction: "var(--mairie-ease-standard)" } : { gap: "var(--mairie-space-s)", paddingTop: "var(--mairie-space-m)" };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "FormActions", props),
      "data-dirty": tracked ? String(Boolean(dirty)) : void 0,
      "data-sticky": sticky || void 0,
      className: `flex flex-wrap items-center justify-end ${frame} ${sticky ? "sticky bottom-0 z-10" : ""} ${className}`.replace(/\s+/g, " ").trim(),
      style: { ...box, ...style },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { role: "status", "aria-live": "polite", className: "mr-auto text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: announcedStatus }),
        children != null ? children : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
          onCancel ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.CancelButton, { label: cancelLabel, onClick: onCancel, disabled: busy || clean }) : null,
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.SaveButton, { type: "submit", label: saveLabel, loading: busy, disabled: saveDisabled || clean })
        ] })
      ]
    }
  );
};

// src/components/FormSection/FormSection.tsx


var FormSection = ({ title, description, busy = false, footer, children, className = "", style, ...props }) => {
  const headingId = _react2.default.useId();
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "section", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "FormSection", props), "aria-labelledby": headingId, "aria-busy": busy || void 0, className: `rounded-[var(--mairie-radius-l)] border border-[var(--mairie-border)] bg-[var(--mairie-surface)] ${className}`.trim(), style: { padding: "var(--mairie-space-l)", display: "flex", flexDirection: "column", gap: "var(--mairie-space-m)", ...style }, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "fieldset", { disabled: busy, className: "m-0 min-w-0 border-0 p-0", style: { display: "flex", flexDirection: "column", gap: "var(--mairie-space-m)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "legend", { className: "float-left w-full p-0", style: { display: "flex", flexDirection: "column", gap: "var(--mairie-space-xs)" }, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h2", { id: headingId, className: "font-semibold text-[var(--mairie-text)]", style: { fontSize: "var(--mairie-text-l)" }, children: title }),
        description ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "block text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: description }) : null
      ] }),
      children
    ] }),
    footer
  ] });
};

// src/components/Gantt/gantt-dates.ts
var dayOnly = /^(\d{4})-(\d{2})-(\d{2})$/;
function ganttTime(value) {
  if (value instanceof Date) return value.getTime();
  const day = dayOnly.exec(value);
  return day ? Date.UTC(Number(day[1]), Number(day[2]) - 1, Number(day[3])) : Date.parse(value);
}
function ganttPercent(value, from, to) {
  const start = ganttTime(from);
  const span = ganttTime(to) - start;
  if (!(span > 0)) return 0;
  return Math.min(100, Math.max(0, (ganttTime(value) - start) / span * 100));
}
function formatGanttDate(value) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(ganttTime(value)));
}
function ganttMonths(from, to) {
  const begin = new Date(ganttTime(from));
  const end = ganttTime(to);
  const months = [];
  let cursor = Date.UTC(begin.getUTCFullYear(), begin.getUTCMonth(), 1);
  const firstYear = begin.getUTCFullYear();
  while (cursor < end && months.length < 120) {
    const date = new Date(cursor);
    const label = new Intl.DateTimeFormat("fr-FR", { month: "short", timeZone: "UTC", ...date.getUTCFullYear() !== firstYear && date.getUTCMonth() === 0 ? { year: "numeric" } : {} }).format(date);
    months.push({ start: cursor, label });
    cursor = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
  }
  return months;
}
var ganttStates = {
  todo: { label: "\xC0 faire", color: "var(--mairie-border)" },
  doing: { label: "En cours", color: "var(--mairie-accent)" },
  done: { label: "Termin\xE9", color: "var(--mairie-action-background)" },
  late: { label: "En retard", color: "var(--mairie-error-text)" }
};

// src/components/Gantt/components/GanttBar/GanttBar.tsx

function GanttBar({ state, start, end, label, assigneeInitials, onClick, className = "", style, ...props }) {
  const name = `${label}, ${ganttStates[state].label.toLowerCase()}, du ${formatGanttDate(start)} au ${formatGanttDate(end)}`;
  const shared = {
    ...props,
    ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "GanttBar", props),
    "aria-label": name,
    title: name,
    "data-state": state,
    className: `inline-flex h-6 min-w-6 items-center justify-end rounded-[var(--mairie-radius-s)] px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] ${onClick ? "cursor-pointer" : ""} ${className}`.trim(),
    style: { background: ganttStates[state].color, ...style }
  };
  const initials = assigneeInitials ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "grid size-[18px] place-items-center rounded-full bg-[var(--mairie-surface)] text-[9px] font-semibold text-[var(--mairie-text)]", children: assigneeInitials }) : null;
  return onClick ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", ...shared, onClick, children: initials }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { role: "img", tabIndex: 0, ...shared, children: initials });
}

// src/components/Gantt/components/GanttMilestone/GanttMilestone.tsx

function GanttMilestone({ date, reached = false, label, className = "", ...props }) {
  const name = `${label}, ${formatGanttDate(date)}, ${reached ? "atteint" : "\xE0 venir"}`;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "span",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "GanttMilestone", props),
      role: "img",
      tabIndex: 0,
      "aria-label": name,
      "data-reached": reached,
      className: `group relative inline-grid size-4 place-items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] ${className}`.trim(),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "block size-[11px] rotate-45 rounded-[2px] border-2 border-[var(--mairie-secondary)]", style: { background: reached ? "var(--mairie-secondary)" : "var(--mairie-surface)" } }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { "aria-hidden": "true", className: "pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-[var(--mairie-radius-s)] bg-[var(--mairie-text)] px-2 py-1 text-[var(--mairie-surface)] shadow group-hover:block group-focus-visible:block", style: { fontSize: "var(--mairie-text-xs)" }, children: [
          label,
          " \xB7 ",
          formatGanttDate(date)
        ] })
      ]
    }
  );
}

// src/components/Gantt/components/GanttToday/GanttToday.tsx

function GanttToday({ label = "Aujourd\u2019hui", className = "", ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "GanttToday", props), "aria-hidden": "true", className: `pointer-events-none flex h-full flex-col items-center ${className}`.trim(), children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "whitespace-nowrap font-medium text-[var(--mairie-error-text)]", style: { fontSize: "var(--mairie-text-xs)" }, children: label }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "w-0.5 flex-1 bg-[var(--mairie-error-text)]" })
  ] });
}

// src/components/Gantt/Gantt.tsx

var LABEL_COLUMN = 200;
function Gantt({ label = "Planning", from, to, rows, milestones = [], today, onRowClick, monthWidth = 120, className = "", style, ...props }) {
  const months = ganttMonths(from, to);
  const at = (date) => `${ganttPercent(date, from, to)}%`;
  const showToday = today !== void 0 && ganttTime(today) >= ganttTime(from) && ganttTime(today) <= ganttTime(to);
  const line2 = "grid border-b border-[var(--mairie-border)]";
  const columns = { gridTemplateColumns: `${LABEL_COLUMN}px 1fr` };
  const caption = "text-[var(--mairie-muted)]";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "section", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Gantt", props), "aria-label": label, className: `overflow-hidden rounded-[var(--mairie-radius-l)] border border-[var(--mairie-border)] bg-[var(--mairie-surface)] ${className}`.trim(), style: { fontSize: "var(--mairie-text-s)", ...style }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "overflow-x-auto", children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "relative", style: { minWidth: LABEL_COLUMN + months.length * monthWidth }, children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `${line2} h-9 items-center`, style: columns, "aria-hidden": "true", children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", {}),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "relative h-full", children: months.map((month) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: `absolute top-2.5 pl-2 font-medium ${caption}`, style: { left: at(new Date(Math.max(month.start, ganttTime(from)))), fontSize: "var(--mairie-text-xs)" }, children: month.label }, month.start)) })
      ] }),
      milestones.length > 0 && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `${line2} h-8 items-center`, style: columns, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: `px-3 font-medium ${caption}`, style: { fontSize: "var(--mairie-text-xs)" }, children: "Jalons" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { className: "relative h-full", "aria-label": "Jalons", children: milestones.map((item) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { className: "absolute top-2 -translate-x-1/2", style: { left: at(item.date) }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, GanttMilestone, { label: item.label, date: item.date, reached: item.reached }) }, item.id)) })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { "aria-label": "T\xE2ches", children: rows.map((row) => {
        const left = ganttPercent(row.start, from, to);
        const width = Math.max(ganttPercent(row.end, from, to) - left, 0);
        return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "li", { className: `${line2} h-10 items-center`, style: columns, children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "truncate px-3 text-[var(--mairie-text)]", children: row.label }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "relative h-full", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            GanttBar,
            {
              className: "absolute top-2",
              style: { left: `${left}%`, width: `${width}%` },
              state: row.state,
              start: row.start,
              end: row.end,
              label: row.label,
              assigneeInitials: row.assigneeInitials,
              onClick: onRowClick ? () => onRowClick(row) : void 0
            }
          ) })
        ] }, row.id);
      }) }),
      showToday && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "pointer-events-none absolute inset-y-1", style: { left: LABEL_COLUMN, right: 0 }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, GanttToday, { className: "absolute -translate-x-1/2", style: { left: at(today) } }) })
    ] }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { className: "flex flex-wrap items-center gap-4 px-3 py-2.5", "aria-label": "L\xE9gende", children: Object.keys(ganttStates).map((state) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "li", { className: `inline-flex items-center gap-1.5 ${caption}`, style: { fontSize: "var(--mairie-text-xs)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "size-3 rounded-[3px]", style: { background: ganttStates[state].color } }),
      ganttStates[state].label
    ] }, state)) })
  ] });
}

// src/components/IconChip/IconChip.tsx

var boxes = {
  s: { side: 28, radius: "var(--mairie-radius-m)" },
  m: { side: 36, radius: "var(--mairie-radius-m)" },
  l: { side: 40, radius: "var(--mairie-radius-l)" }
};
function iconChipColor(color = "dashboard") {
  return color.startsWith("var(") ? color : `var(--mairie-module-${color})`;
}
var IconChip = ({ icon, tone = "neutral", size = "m", color, className = "", style, ...props }) => {
  const box = boxes[size];
  const colours2 = tone === "module" ? { background: iconChipColor(color), color: "var(--mairie-on-module)", borderColor: "transparent" } : { background: "var(--mairie-accent-surface)", color: "var(--mairie-accent)", borderColor: "var(--mairie-border)" };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "span",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "IconChip", props),
      "aria-hidden": "true",
      "data-tone": tone,
      "data-size": size,
      className: `inline-grid shrink-0 place-items-center border ${className}`.trim(),
      style: { width: box.side, height: box.side, borderRadius: box.radius, ...colours2, ...style },
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon, size: size === "s" ? "s" : "m" })
    }
  );
};

// src/components/StatusPill/StatusPill.tsx


var surfaces = {
  primary: { background: "var(--mairie-accent-surface)", color: "var(--mairie-accent)" },
  secondary: { background: "var(--mairie-secondary-surface)", color: "var(--mairie-secondary)" },
  neutral: { background: "var(--mairie-surface-raised)", color: "var(--mairie-text)" },
  success: { background: "var(--mairie-success-surface)", color: "var(--mairie-success-text)" },
  warning: { background: "var(--mairie-warning-surface)", color: "var(--mairie-warning-text)" },
  danger: { background: "var(--mairie-error-surface)", color: "var(--mairie-error-text)" },
  info: { background: "var(--mairie-info-surface)", color: "var(--mairie-info-text)" },
  purple: { background: "var(--mairie-purple-surface)", color: "var(--mairie-purple-text)" },
  "secondary-strong": { background: "var(--mairie-secondary-action-background)", color: "var(--mairie-on-secondary)" }
};
var heights = { xs: 18, s: 22, m: 26, l: 30, xl: 36 };
var textSize = { xs: "xs", s: "xs", m: "s", l: "s", xl: "m" };
var StatusPill = _react2.default.forwardRef(function StatusPill2({ label, tone = "neutral", size = "m", dot: dot2 = false, className = "", style, ...props }, ref) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "span",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "StatusPill", props),
      ref,
      "data-tone": tone,
      "data-size": size,
      className: `inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full font-medium leading-none ${className}`.trim(),
      style: { height: heights[size], paddingInline: `var(--mairie-space-${size === "xs" ? "xs" : "s"})`, fontSize: `var(--mairie-text-${textSize[size]})`, ...surfaces[tone], ...style },
      children: [
        dot2 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "inline-block size-1.5 rounded-full bg-current" }),
        label
      ]
    }
  );
});
var statuses = {
  active: { label: "Actif", tone: "success" },
  inactive: { label: "Inactif", tone: "neutral" },
  invited: { label: "Invit\xE9", tone: "info" },
  expired: { label: "Expir\xE9", tone: "neutral" },
  revoked: { label: "R\xE9voqu\xE9", tone: "danger" },
  todo: { label: "\xC0 faire", tone: "neutral" },
  inprogress: { label: "En cours", tone: "primary" },
  // MAIR-898: Figma Status/Review is secondary; « Suspendu » is the Kanban column of Projets.
  review: { label: "En revue", tone: "secondary" },
  paused: { label: "Suspendu", tone: "warning" },
  done: { label: "Termin\xE9", tone: "success" },
  late: { label: "En retard", tone: "danger" },
  draft: { label: "Brouillon", tone: "neutral" },
  published: { label: "Publi\xE9", tone: "success" },
  unknown: { label: "Inconnu", tone: "secondary" }
};
var StatusBadge = _react2.default.forwardRef(function StatusBadge2({ status, label, ...props }, ref) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusPill, { ref, dot: true, "data-status": status, ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "StatusBadge", props), label: label != null ? label : statuses[status].label, tone: statuses[status].tone });
});
var priorities = { high: { label: "Haute", tone: "danger" }, medium: { label: "Moyenne", tone: "warning" }, low: { label: "Basse", tone: "info" } };
var PriorityPill = _react2.default.forwardRef(function PriorityPill2({ level, label, ...props }, ref) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusPill, { ref, "data-priority": level, ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "PriorityPill", props), label: label != null ? label : priorities[level].label, tone: priorities[level].tone });
});

// src/components/KanbanColumn/KanbanColumn.tsx



function KanbanColumn({
  title,
  tone = "neutral",
  count,
  onAdd,
  collapsible = false,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  dropActive = false,
  emptyLabel = "Aucune carte",
  children,
  footer,
  className = "",
  style,
  ...props
}) {
  const titleId = _react2.default.useId();
  const contentId = _react2.default.useId();
  const [ownCollapsed, setOwnCollapsed] = _react2.default.useState(defaultCollapsed);
  const folded = collapsible && (collapsed != null ? collapsed : ownCollapsed);
  const toggle = () => {
    const next = !folded;
    if (collapsed === void 0) setOwnCollapsed(next);
    onCollapsedChange == null ? void 0 : onCollapsedChange(next);
  };
  const empty = _react2.default.Children.toArray(children).length === 0;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "section",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "KanbanColumn", props),
      "aria-labelledby": titleId,
      "data-collapsed": folded || void 0,
      "data-drop-active": dropActive || void 0,
      className: `flex min-w-0 flex-col border bg-[var(--mairie-surface-raised)] transition-colors motion-reduce:transition-none ${dropActive ? "border-dashed border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)]" : "border-[var(--mairie-border)]"} ${className}`.trim(),
      style: { borderRadius: "var(--mairie-radius-l)", padding: "var(--mairie-space-s)", gap: folded ? 0 : "var(--mairie-space-s)", ...style },
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "header", { className: "flex items-center", style: { gap: "var(--mairie-space-s)", padding: "2px 4px" }, children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "h3", { id: titleId, className: "m-0 flex min-w-0 items-center", style: { gap: "var(--mairie-space-s)" }, children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusPill, { tone, label: title, size: "s" }),
            count !== void 0 ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "tabular-nums text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: ", " }),
              count,
              /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "sr-only", children: [
                " ",
                count > 1 ? "cartes" : "carte"
              ] })
            ] }) : null
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex-1" }),
          onAdd ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconButton, { icon: _lucidereact.Plus, label: `Ajouter dans ${title}`, size: "s", onClick: onAdd }) : null,
          collapsible ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "button",
            {
              type: "button",
              "aria-expanded": !folded,
              "aria-controls": contentId,
              "aria-label": `${folded ? "D\xE9plier" : "Replier"} la colonne ${title}`,
              onClick: toggle,
              className: "inline-flex size-8 shrink-0 items-center justify-center rounded-md text-[var(--mairie-muted)] hover:bg-[var(--mairie-surface)] hover:text-[var(--mairie-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]",
              children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ChevronDown, size: "s", className: "transition-transform motion-reduce:transition-none", style: { transform: folded ? "rotate(-90deg)" : "none", transitionDuration: "280ms", transitionTimingFunction: "var(--mairie-ease-standard)" } })
            }
          ) : null
        ] }),
        dropActive ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { role: "status", className: "m-0 text-center font-medium text-[var(--mairie-accent)]", style: { fontSize: "var(--mairie-text-s)" }, children: "D\xE9posez ici" }) : null,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "div",
          {
            id: contentId,
            "data-kanban-content": true,
            "aria-hidden": folded || void 0,
            inert: folded || void 0,
            className: "grid transition-[grid-template-rows,opacity] motion-reduce:transition-none",
            style: { gridTemplateRows: folded ? "0fr" : "1fr", opacity: folded ? 0 : 1, transitionDuration: "280ms", transitionTimingFunction: "var(--mairie-ease-standard)" },
            children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-h-0 flex-col overflow-hidden", style: { gap: "var(--mairie-space-s)" }, children: [
              empty ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "m-0 py-4 text-center text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: emptyLabel }) : children,
              footer
            ] })
          }
        )
      ]
    }
  );
}

// src/components/LinkButton/LinkButton.tsx


var LinkButton = _react2.default.forwardRef(function LinkButton2({ href, label, children, tone = "primary", size = "m", icon, iconOnly = false, image, className = "", style, disabled, onClick, ...props }, ref) {
  const content = children != null ? children : label;
  const appearance = _chunkMEZZDBCOcjs.buttonAppearance.call(void 0, "link", tone);
  const body = image ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "inline-flex flex-col items-center", style: { gap: "var(--mairie-space-xs)" }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { src: image.src, alt: image.alt, className: "rounded-[var(--mairie-radius-m)] border border-[var(--mairie-border)] object-cover", style: { height: `calc(var(--mairie-control-${size}) * 2)` } }),
    content ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "underline underline-offset-4", children: content }) : null
  ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    icon ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon, size }) : null,
    iconOnly ? null : content
  ] });
  const shared = {
    "data-tone": tone,
    "data-size": size,
    "data-content": image ? "image" : iconOnly ? "icon" : icon ? "text-icon" : "text",
    "aria-label": iconOnly ? label : void 0,
    className: `${_chunkMEZZDBCOcjs.buttonBaseClass} ${appearance.className} ${image ? "no-underline" : ""} !px-0 ${className}`.replace(/\s+/g, " ").trim(),
    style: { ..._chunkMEZZDBCOcjs.buttonSizing.call(void 0, size), ...image ? { height: "auto" } : {}, ...appearance.style, ...style }
  };
  if (href && !disabled) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { ...props, ...shared, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "LinkButton", props), ref, href, onClick, children: body });
  }
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { ...props, ...shared, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "LinkButton", props), ref, type: "button", disabled, onClick, children: body });
});

// src/components/MetricCard/MetricCard.tsx


var progressFills = {
  primary: "var(--mairie-action-background)",
  success: "var(--mairie-success-action-background)",
  warning: "var(--mairie-warning-text)",
  danger: "var(--mairie-error-action-background)"
};
var valueSize = { s: "l", m: "xl", l: "xl" };
var padding2 = { s: "var(--mairie-space-s)", m: "var(--mairie-space-m)", l: "var(--mairie-space-l)" };
var MetricCard = ({ label, value, icon, size = "m", trend = "none", trendLabel, loading = false, layout = "stacked", iconTone = "neutral", iconColor, href, onClick, active, labelCase = "upper", progress, progressTone = "primary", className = "", style, ...props }) => {
  const trendTone = trend === "up" ? "success" : trend === "down" ? "danger" : "muted";
  const interactive = Boolean(href || onClick);
  const valueNode = loading ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Skeleton, { shape: "line", size: "l", label: "Chargement de l\u2019indicateur", className: "w-24" }) : null;
  const content = layout === "inline" ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex min-w-0 items-center", style: { gap: 14 }, children: [
    icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconChip, { icon, size: "l", tone: iconTone, color: iconColor }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex min-w-0 flex-col", children: [
      valueNode != null ? valueNode : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Metric, { size: "xl", className: "leading-tight", children: value }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.BodySmall, { as: "span", tone: "muted", children: label })
    ] })
  ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex items-center justify-between gap-2", children: [
      labelCase === "normal" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.BodySmall, { as: "span", tone: "muted", children: label }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Overline, { children: label }),
      icon && (iconTone === "module" || iconColor ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconChip, { icon, size: "m", tone: "module", color: iconColor }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-[var(--mairie-accent)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon, size }) }))
    ] }),
    valueNode != null ? valueNode : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Metric, { size: valueSize[size], style: { fontSize: size === "l" ? "28px" : void 0 }, children: value }),
    typeof progress === "number" && !loading && // A bare bar: the card already shows the label and the value (« Avancement », « 67 % »).
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "span",
      {
        role: "progressbar",
        "aria-label": label,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Math.max(0, Math.min(100, progress))),
        "data-tone": progressTone,
        className: "block w-full overflow-hidden rounded-full bg-[var(--mairie-surface-raised)]",
        style: { height: 6 },
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "block h-full rounded-full", style: { width: `${Math.max(0, Math.min(100, progress))}%`, background: progressFills[progressTone] } })
      }
    ),
    trendLabel && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _chunkMEZZDBCOcjs.Caption, { tone: trendTone, className: "inline-flex items-center gap-1", children: [
      trend === "up" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.TrendingUp, size: "xs" }),
      trend === "down" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.TrendingDown, size: "xs" }),
      trendLabel
    ] })
  ] });
  const shared = {
    "aria-busy": loading || void 0,
    "data-size": size,
    "data-trend": trend,
    "data-layout": layout,
    "data-active": interactive && active || void 0,
    className: `relative flex border text-left ${layout === "inline" ? "flex-row items-center" : "flex-col gap-2"} ${active ? "border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)]" : "border-[var(--mairie-border)] bg-[var(--mairie-surface)]"} ${interactive ? `min-h-11 w-full cursor-pointer no-underline text-[var(--mairie-text)] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] ${active ? "" : "hover:border-[var(--mairie-control-border)]"} hover:shadow-md` : ""} ${className}`.replace(/\s+/g, " ").trim(),
    style: { padding: layout === "inline" ? 20 : padding2[size], ...interactive ? { paddingRight: 36 } : {}, borderRadius: "var(--mairie-radius-l)", ...interactive ? { transitionDuration: "var(--mairie-motion-fast)" } : {}, ...style }
  };
  if (!interactive) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "MetricCard", props), role: "group", "aria-label": label, ...shared, children: content });
  }
  const name = props["aria-label"];
  const chevron = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "absolute text-[var(--mairie-muted)]", style: { right: 12, bottom: 12 }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ArrowRight, size: "s" }) });
  if (href) {
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "a", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "MetricCard", props), ...shared, "aria-label": name, "aria-current": active ? "true" : void 0, href, onClick, children: [
      content,
      chevron
    ] });
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "button", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "MetricCard", props), ...shared, type: "button", "aria-label": name, "aria-pressed": active === void 0 ? void 0 : active, onClick, children: [
    content,
    chevron
  ] });
};

// src/components/MultiSelect/MultiSelect.tsx



function MultiSelect({ label, options: options2, value, onChange, hint, error, size = "m", required, disabled, searchPlaceholder = "Filtrer\u2026", name, id, className = "", visibleOptions = 5 }) {
  const generated = _react2.default.useId();
  const fieldId = id != null ? id : `multi-${generated}`;
  const [query, setQuery] = _react2.default.useState("");
  const selected = options2.filter((option) => value.includes(option.value));
  const normalized = query.trim().toLocaleLowerCase("fr");
  const visible = normalized ? options2.filter((option) => option.label.toLocaleLowerCase("fr").includes(normalized)) : options2;
  const toggle = (option) => onChange(value.includes(option.value) ? value.filter((entry) => entry !== option.value) : [...value, option.value]);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Field, { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "MultiSelect"), htmlFor: fieldId, label, hint, error, required, size, disabled, className, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `flex flex-col ${controlClass(Boolean(error))}`, style: { ...controlStyle(size), minHeight: void 0, paddingInline: 0 }, "data-multiselect": true, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center", style: { gap: "var(--mairie-space-xs)", padding: "var(--mairie-space-xs) var(--mairie-space-s)" }, children: [
      selected.map((option) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "inline-flex items-center rounded-full bg-[var(--mairie-accent-surface)] font-medium text-[var(--mairie-accent)]", style: { gap: "var(--mairie-space-xs)", padding: "2px var(--mairie-space-xs) 2px var(--mairie-space-s)", fontSize: "var(--mairie-text-s)" }, children: [
        option.label,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", "aria-label": `Retirer ${option.label}`, disabled, onClick: () => toggle(option), className: "inline-flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mairie-accent)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.X, size: "xs" }) }),
        name ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { type: "hidden", name, value: option.value }) : null
      ] }, option.value)),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "inline-flex flex-1 items-center", style: { gap: "var(--mairie-space-xs)", minWidth: 120 }, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Search, size: "s", className: "text-[var(--mairie-muted)]" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { id: fieldId, type: "search", value: query, disabled, placeholder: searchPlaceholder, "aria-label": typeof label === "string" ? `${label} : filtrer les options` : "Filtrer les options", "aria-controls": `${fieldId}-options`, onChange: (event) => setQuery(event.target.value), className: "min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--mairie-muted)] focus-within:shadow-[inset_0_-2px_0_var(--mairie-accent)]", style: { fontSize: "inherit", minHeight: "var(--mairie-control-xs)" } })
      ] })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { id: `${fieldId}-options`, role: "group", "aria-label": typeof label === "string" ? `Options : ${label}` : "Options", className: "overflow-y-auto border-t border-[var(--mairie-border)]", style: { maxHeight: `calc(var(--mairie-control-${size}) * ${visibleOptions})` }, children: visible.length === 0 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "text-[var(--mairie-muted)]", style: { padding: "var(--mairie-space-s)", fontSize: "var(--mairie-text-s)" }, children: "Aucune option ne correspond." }) : visible.map((option) => {
      const checked = value.includes(option.value);
      const optionId = `${fieldId}-${option.value}`;
      return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "label", { htmlFor: optionId, className: `flex cursor-pointer items-center hover:bg-[var(--mairie-surface-raised)] ${checked ? "bg-[var(--mairie-accent-surface)]" : ""}`, style: { gap: "var(--mairie-space-s)", padding: "var(--mairie-space-xs) var(--mairie-space-s)", minHeight: `var(--mairie-control-${size})`, fontSize: "inherit" }, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { id: optionId, type: "checkbox", checked, disabled: disabled || option.disabled, onChange: () => toggle(option), className: "accent-[var(--mairie-action-background)]" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-[var(--mairie-text)]", children: option.label })
      ] }, option.value);
    }) })
  ] }) });
}

// src/components/SegmentedControl/SegmentedControl.tsx


var heights2 = { s: "var(--mairie-control-s)", m: "var(--mairie-control-m)", l: "var(--mairie-control-l)" };
function SegmentedControl({ label, options: options2, value, onChange, size = "m", className = "", style, ...props }) {
  const enabled = options2.filter((option) => !option.disabled);
  const buttons = _react2.default.useRef(/* @__PURE__ */ new Map());
  const step = (direction) => {
    var _a;
    const index = enabled.findIndex((option) => option.key === value);
    const next = enabled[(index + direction + enabled.length) % enabled.length];
    if (next) {
      onChange(next.key);
      (_a = buttons.current.get(next.key)) == null ? void 0 : _a.focus();
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SegmentedControl", props),
      role: "radiogroup",
      "aria-label": label,
      "data-size": size,
      className: `inline-flex items-center gap-0.5 rounded-md border border-[var(--mairie-control-border)] bg-[var(--mairie-surface-raised)] p-0.5 ${className}`.trim(),
      style: { height: heights2[size], ...style },
      onKeyDown: (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          step(1);
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          step(-1);
        }
      },
      children: options2.map((option) => {
        const checked = option.key === value;
        return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "button",
          {
            ref: (node) => {
              if (node) buttons.current.set(option.key, node);
              else buttons.current.delete(option.key);
            },
            type: "button",
            role: "radio",
            "aria-checked": checked,
            tabIndex: checked ? 0 : -1,
            disabled: option.disabled,
            onClick: () => onChange(option.key),
            className: `inline-flex h-full items-center gap-1.5 rounded-[5px] px-3 font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed disabled:opacity-50 ${checked ? "bg-[var(--mairie-surface)] text-[var(--mairie-text)] shadow-sm" : "text-[var(--mairie-muted)] hover:text-[var(--mairie-text)]"}`,
            style: { fontSize: `var(--mairie-text-${size})` },
            children: [
              option.icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: option.icon, size }),
              option.label
            ]
          },
          option.key
        );
      })
    }
  );
}

// src/components/NotificationList/notification-groups.ts
var notificationGroupLabels = { today: "Aujourd\u2019hui", yesterday: "Hier", earlier: "Plus t\xF4t" };
var order = ["today", "yesterday", "earlier"];
var dayStart = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
function notificationGroup(date, now) {
  const parsed = date ? new Date(date) : void 0;
  if (!parsed || Number.isNaN(parsed.getTime())) return "earlier";
  const days = Math.round((dayStart(now) - dayStart(parsed)) / 864e5);
  return days <= 0 ? "today" : days === 1 ? "yesterday" : "earlier";
}
function groupNotifications(items, now) {
  return order.map((group) => ({ group, label: notificationGroupLabels[group], items: items.filter((item) => notificationGroup(item.date, now) === group) })).filter((entry) => entry.items.length > 0);
}

// src/components/NotificationList/NotificationList.tsx


// src/components/NotificationList/components/NotificationListItem/NotificationListItem.tsx


var categories = {
  messages: { icon: _lucidereact.MessageSquare, colour: "var(--mairie-module-messaging)", label: "Messagerie" },
  projects: { icon: _lucidereact.FolderKanban, colour: "var(--mairie-module-projects)", label: "Projets" },
  calendar: { icon: _lucidereact.CalendarDays, colour: "var(--mairie-module-calendar)", label: "Calendrier" },
  other: { icon: _lucidereact.Info, colour: "var(--mairie-muted)", label: "Mairie360" }
};
function notificationLink(item) {
  return item.clickable === true ? _chunkMEZZDBCOcjs.notificationHref.call(void 0, item.href) : void 0;
}
function NotificationListItem({ item, now, onNavigate, onMarkRead }) {
  var _a;
  const href = notificationLink(item);
  const category = (_a = categories[item.category]) != null ? _a : categories.other;
  const content = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "mt-2.5 size-2 shrink-0 rounded-full bg-[var(--mairie-accent)]", style: { visibility: item.read ? "hidden" : "visible" } }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "grid size-7 shrink-0 place-items-center bg-[var(--mairie-surface-raised)]", style: { color: category.colour, borderRadius: "var(--mairie-radius-m)" }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: category.icon, size: "s" }) }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex min-w-0 flex-1 flex-col [overflow-wrap:anywhere]", style: { gap: 2 }, children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: item.read ? "font-medium" : "font-semibold", children: [
        item.read ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: "Non lue : " }),
        item.title
      ] }),
      item.message ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "line-clamp-2 text-[var(--mairie-muted)]", children: item.message }) : null,
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex flex-wrap items-center gap-1 text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-xs)" }, children: [
        item.date ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DateTime, { value: item.date, format: "relative", now, size: "xs", tone: "muted" }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: "\xB7" })
        ] }) : null,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: category.label })
      ] })
    ] })
  ] });
  const row = "flex w-full items-start gap-2.5 px-4 py-2.5 text-[var(--mairie-text)]";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { "data-read": item.read, "data-clickable": href ? "true" : void 0, className: "border-b border-[var(--mairie-border)] last:border-b-0", style: { fontSize: "var(--mairie-text-s)" }, children: href ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "a",
    {
      href,
      className: `${row} no-underline transition-colors hover:bg-[var(--mairie-surface-raised)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--mairie-accent)]`,
      style: { transitionDuration: "var(--mairie-motion-fast)", transitionTimingFunction: "var(--mairie-ease-standard)" },
      onClick: (event) => {
        if (!item.read) onMarkRead == null ? void 0 : onMarkRead([item.id]);
        if (onNavigate && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
          event.preventDefault();
          onNavigate(href, item);
        }
      },
      children: content
    }
  ) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: row, children: [
    content,
    !item.read && onMarkRead ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { variant: "link", size: "s", label: "Marquer comme lu", "aria-label": `Marquer comme lu : ${item.title}`, className: "shrink-0 self-start", onClick: () => onMarkRead([item.id]) }) : null
  ] }) });
}

// src/components/NotificationList/NotificationList.tsx

function NotificationList({
  items,
  variant = "panel",
  state = "ready",
  limit,
  title = "Notifications",
  onNavigate,
  onMarkRead,
  onMarkAllRead,
  onRetry,
  onClose,
  open = true,
  now,
  className = "",
  style,
  ...props
}) {
  const titleId = _react2.default.useId();
  const [filter, setFilter] = _react2.default.useState("all");
  const step = limit && limit > 0 ? Math.trunc(limit) : Infinity;
  const [pages, setPages] = _react2.default.useState(1);
  const shown = step * pages;
  const changeFilter = (next) => {
    setFilter(next);
    setPages(1);
  };
  const reference = now != null ? now : /* @__PURE__ */ new Date();
  const unread = items.filter((item) => !item.read);
  const filtered = filter === "unread" ? unread : items;
  const visible = filtered.slice(0, shown);
  const groups = groupNotifications(visible, reference);
  const stateSize = variant === "panel" ? "s" : "m";
  const markAll = onMarkAllRead != null ? onMarkAllRead : onMarkRead ? () => onMarkRead(unread.map((item) => item.id)) : void 0;
  let content;
  if (state === "loading") content = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DataState, { state: "loading", size: stateSize, title: "Chargement des notifications\u2026" });
  else if (state === "error") content = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DataState, { state: "error", size: stateSize, title: "Les notifications n\u2019ont pas pu \xEAtre charg\xE9es.", onRetry });
  else if (state === "unavailable") content = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DataState, { state: "unavailable", size: stateSize, title: "Notifications indisponibles.", onRetry });
  else if (items.length === 0) content = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DataState, { state: "empty", size: stateSize, title: "Aucune notification", description: "Vous serez pr\xE9venu ici des messages, t\xE2ches et r\xE9unions qui vous concernent." });
  else if (filtered.length === 0) content = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DataState, { state: "empty", size: stateSize, title: "Tout est lu", description: "Aucune notification non lue." });
  else content = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    groups.map((group) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { role: "group", "aria-labelledby": `${titleId}-${group.group}`, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Overline, { as: "h3", id: `${titleId}-${group.group}`, className: "sticky top-0 z-[1] m-0 bg-[var(--mairie-surface)] px-4 pb-1 pt-2.5", children: group.label }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { className: "m-0 list-none p-0", children: group.items.map((item) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, NotificationListItem, { item, now: reference, onNavigate, onMarkRead }, item.id)) })
    ] }, group.group)),
    filtered.length > visible.length ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex justify-center border-t border-[var(--mairie-border)] p-2", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { variant: "ghost", tone: "neutral", size: "s", label: `Afficher plus (${filtered.length - visible.length})`, onClick: () => setPages((value) => value + 1) }) }) : null
  ] });
  const toolbar = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-col", style: { gap: "var(--mairie-space-s)", padding: variant === "drawer" ? "0 0 var(--mairie-space-s)" : "var(--mairie-space-m) var(--mairie-space-m) var(--mairie-space-s)" }, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center", style: { gap: "var(--mairie-space-s)" }, children: [
      variant === "drawer" ? null : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.PanelTitle, { id: titleId, as: "h2", className: "m-0", children: title }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Counter, { value: unread.length, max: 99, label: `${unread.length} notification${unread.length > 1 ? "s" : ""} non lue${unread.length > 1 ? "s" : ""}` }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex-1" }),
      markAll ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { variant: "link", size: "s", label: "Tout marquer comme lu", disabled: state !== "ready" || unread.length === 0, onClick: markAll }) : null,
      variant === "panel" && onClose ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconButton, { preset: "close", size: "s", label: "Fermer les notifications", onClick: onClose }) : null
    ] }),
    state === "ready" && items.length > 0 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      SegmentedControl,
      {
        label: "Filtrer les notifications",
        size: "s",
        className: "self-start",
        value: filter,
        onChange: changeFilter,
        options: [{ key: "all", label: "Toutes" }, { key: "unread", label: unread.length ? `Non lues (${unread.length})` : "Non lues" }]
      }
    ) : null
  ] });
  const body = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-notification-list-body": true, className: `border-t border-[var(--mairie-border)] ${variant === "drawer" ? "" : "min-h-0 flex-1 overflow-y-auto"}`.trim(), children: content });
  if (variant === "drawer") {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Drawer, { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "NotificationList", props), open, title, onClose: onClose != null ? onClose : (() => void 0), closeLabel: "Fermer les notifications", "data-variant": variant, className, style, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "-mx-6 -mt-6", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "px-6 pt-4", children: toolbar }),
      body
    ] }) });
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "section",
    {
      ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "NotificationList", props),
      "aria-labelledby": titleId,
      "data-variant": variant,
      className: `flex min-w-0 flex-col overflow-hidden border border-[var(--mairie-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)] ${className}`.trim(),
      style: variant === "panel" ? { width: 360, maxWidth: "calc(100vw - 32px)", maxHeight: 520, borderRadius: "var(--mairie-radius-l)", boxShadow: "var(--mairie-shadow-pop)", ...style } : { width: "100%", borderRadius: "var(--mairie-radius-l)", ...style },
      children: [
        toolbar,
        body
      ]
    }
  );
}

// src/components/Onboarding/Onboarding.tsx



// src/components/Onboarding/components/OnboardingArt/components/LogoIntro/LogoIntro.tsx

function LogoIntro({ animate = true }) {
  if (!animate) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "mairie-logo-intro block", "data-logo-intro": "static", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { src: _chunkMEZZDBCOcjs.mairie360LogoSrc, alt: "" }) });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "mairie-logo-intro block", "data-logo-intro": "animated", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { className: "mairie-logo-intro-top", src: _chunkMEZZDBCOcjs.mairie360LogoSrc, alt: "" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { className: "mairie-logo-intro-bottom", src: _chunkMEZZDBCOcjs.mairie360LogoSrc, alt: "" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { className: "mairie-logo-intro-line", src: _chunkMEZZDBCOcjs.mairie360LogoSrc, alt: "" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "mairie-logo-intro-shine", style: { maskImage: `url(${_chunkMEZZDBCOcjs.mairie360LogoSrc})`, WebkitMaskImage: `url(${_chunkMEZZDBCOcjs.mairie360LogoSrc})` } })
  ] });
}

// src/components/Onboarding/components/OnboardingArt/OnboardingArt.tsx

var card = { fill: "var(--mairie-surface)", stroke: "var(--mairie-border)", strokeWidth: 1.5 };
var line = { stroke: "var(--mairie-border)", strokeWidth: 6, strokeLinecap: "round" };
var soft = { fill: "var(--mairie-accent-surface)" };
var accent = { fill: "var(--mairie-accent)" };
var moduleFill = (name) => ({ fill: `var(--mairie-module-${name})` });
var delay = (ms) => ({ animationDelay: `${ms}ms` });
function Dashboard() {
  const bars = [28, 46, 36, 58, 40, 50, 30, 54];
  const colours2 = ["projects", "dashboard", "messaging", "calendar"];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    [70, 201, 332].map((x, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-rise", style: { ...card, ...delay(index * 80) }, x, y: "30", width: "118", height: "70", rx: "10" }, x)),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: line, d: "M88 52h50M219 52h40M350 52h56" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-grow-x", style: moduleFill("dashboard"), x: "88", y: "70", width: "80", height: "12", rx: "6" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-grow-x", style: { ...moduleFill("projects"), ...delay(120) }, x: "219", y: "70", width: "56", height: "12", rx: "6" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-grow-x", style: { ...moduleFill("calendar"), ...delay(240) }, x: "350", y: "70", width: "70", height: "12", rx: "6" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-rise", style: { ...card, ...delay(200) }, x: "70", y: "112", width: "380", height: "80", rx: "10" }),
    bars.map((height, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-grow-y", style: { ...moduleFill(colours2[index % 4]), ...delay(300 + index * 60) }, x: 98 + index * 42, y: 178 - height, width: "22", height, rx: "4" }, index))
  ] });
}
function Projects() {
  const cards = [[0, 0, "projects"], [0, 1, "dashboard"], [1, 0, "calendar"], [2, 0, "projects"], [1, 1, "messaging"]];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    [0, 1, 2].map((column) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: soft, x: 60 + column * 110, y: "24", width: "98", height: "164", rx: "10" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: line, d: `M${74 + column * 110} 42h40` })
    ] }, column)),
    cards.map(([column, row, colour], index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-rise", style: delay(index * 90), children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: card, x: 68 + column * 110, y: 56 + row * 58, width: "82", height: "48", rx: "8" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: moduleFill(colour), x: 76 + column * 110, y: 66 + row * 58, width: "28", height: "8", rx: "4" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: { ...line, strokeWidth: 5 }, d: `M${78 + column * 110} ${88 + row * 58}h48` })
    ] }, index)),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-rise", style: delay(450), children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: card, x: "400", y: "40", width: "80", height: "84", rx: "10" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: moduleFill("calendar"), x: "400", y: "40", width: "80", height: "22", rx: "10" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: moduleFill("calendar"), x: "400", y: "52", width: "80", height: "10" }),
      [0, 1, 2, 3, 4, 5].map((day) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: day === 4 ? "mairie-pop" : void 0, style: day === 4 ? { ...accent, ...delay(700) } : soft, x: 410 + day % 3 * 22, y: 72 + Math.floor(day / 3) * 22, width: "16", height: "16", rx: "4" }, day))
    ] })
  ] });
}
function Messaging() {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-pop", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: card, x: "90", y: "34", width: "190", height: "44", rx: "14" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: { ...line, strokeWidth: 5 }, d: "M108 52h120M108 64h80" })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-pop", style: delay(250), children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: moduleFill("messaging"), x: "170", y: "92", width: "190", height: "44", rx: "14" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: { stroke: "var(--mairie-on-module)", strokeWidth: 5, strokeLinecap: "round", opacity: 0.85 }, d: "M188 110h130M188 122h70" })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-pop", style: delay(500), children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: card, x: "90", y: "150", width: "120", height: "36", rx: "14" }),
      [118, 134, 150].map((cx) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { style: accent, cx, cy: "168", r: "4" }, cx))
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { transform: "translate(400 70)", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: card, d: "M-30 40c0-24 8-40 30-40s30 16 30 40l7 12h-74z" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: { fill: "none", stroke: "var(--mairie-accent)", strokeWidth: 3, strokeLinecap: "round" }, d: "M-8 60a8 8 0 0 0 16 0" }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-pop", style: delay(800), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: { fill: "var(--mairie-counter-background)" }, x: "14", y: "-12", width: "30", height: "22", rx: "7" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "text", { x: "29", y: "4", textAnchor: "middle", style: { fill: "var(--mairie-on-counter)", font: "700 11px sans-serif" }, children: "9+" })
      ] })
    ] })
  ] });
}
function Training() {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-rise", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: card, x: "110", y: "40", width: "170", height: "130", rx: "12" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: moduleFill("training"), x: "110", y: "40", width: "170", height: "72", rx: "12" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: moduleFill("training"), x: "110", y: "96", width: "170", height: "16" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { className: "mairie-pop", style: { fill: "var(--mairie-surface)" }, cx: "195", cy: "76", r: "20" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { className: "mairie-pop", style: { ...moduleFill("training"), ...delay(150) }, d: "M189 66l16 10-16 10z" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: { ...line, strokeWidth: 5 }, d: "M126 130h90" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: soft, x: "126", y: "148", width: "138", height: "8", rx: "4" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { className: "mairie-grow-x", style: { ...accent, animationDelay: "400ms", animationDuration: "1200ms" }, x: "126", y: "148", width: "92", height: "8", rx: "4" })
    ] }),
    [0, 1, 2].map((row) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { className: "mairie-rise", style: delay(200 + row * 120), children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { style: card, x: "304", y: 44 + row * 44, width: "130", height: "34", rx: "9" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { style: row < 2 ? accent : soft, cx: "322", cy: 61 + row * 44, r: "9" }),
      row < 2 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: { stroke: "var(--mairie-surface)", strokeWidth: 2.5, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }, d: `M317.5 ${61 + row * 44}l3 3 6-6` }) : null,
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { style: { ...line, strokeWidth: 5 }, d: `M340 ${61 + row * 44}h${[70, 54, 62][row]}` })
    ] }, row))
  ] });
}
var scenes = { dashboard: Dashboard, projects: Projects, messaging: Messaging, training: Training };
function OnboardingArt({ name, intro = true }) {
  if (name === "welcome") return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex h-full w-full items-center justify-center", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, LogoIntro, { animate: intro }) });
  const Scene = scenes[name];
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "svg", { "aria-hidden": "true", focusable: "false", "data-art": name, className: "mairie-onboarding-art block h-full w-full", viewBox: "0 0 520 210", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Scene, {}) });
}

// src/components/Onboarding/Onboarding.tsx

var onboardingSlides = [
  { art: "welcome", title: "Bienvenue dans Mairie360", text: "L\u2019outil de gestion de votre mairie : vos services, vos projets et vos \xE9changes au m\xEAme endroit." },
  { art: "dashboard", title: "Tableau de bord", text: "Votre journ\xE9e en un coup d\u2019\u0153il : les demandes \xE0 traiter, les projets en cours et les prochaines r\xE9unions." },
  { art: "projects", title: "Projets et calendrier", text: "Suivez chaque projet en t\xE2ches, planifiez les r\xE9unions du conseil et partagez les \xE9ch\xE9ances avec vos \xE9quipes." },
  { art: "messaging", title: "Restez inform\xE9", text: "\xC9changez avec les services dans la messagerie. La cloche vous pr\xE9vient des messages, t\xE2ches et r\xE9unions qui vous concernent." },
  { art: "training", title: "Formez-vous \xE0 votre rythme", text: "L\u2019e-learning propose des formations courtes pour prendre en main Mairie360 et les r\xE8gles de la mairie. Votre progression est enregistr\xE9e." }
];
var artNames = ["welcome", "dashboard", "projects", "messaging", "training"];
function Onboarding({ onDone, slides = onboardingSlides, initialSlide = 0, modal = false, tone = "accent", className = "", style, onKeyDown, ...props }) {
  var _a;
  const titleId = _react2.default.useId();
  const panel = _react2.default.useRef(null);
  const last = Math.max(0, slides.length - 1);
  const [current, setCurrent] = _react2.default.useState(() => Math.min(Math.max(0, initialSlide), last));
  const [direction, setDirection] = _react2.default.useState(null);
  const [introPlayed, setIntroPlayed] = _react2.default.useState(false);
  const slide = slides[current];
  const isLast = current === last;
  _chunkMEZZDBCOcjs.useDialogFocus.call(void 0, modal, panel, () => onDone("skip"));
  const go = (index) => {
    const next = Math.min(Math.max(0, index), last);
    if (next === current) return;
    if (current === 0) setIntroPlayed(true);
    setDirection(next > current ? "next" : "previous");
    setCurrent(next);
  };
  const motionClass = direction === "next" ? "mairie-slide-next" : direction === "previous" ? "mairie-slide-previous" : "";
  const art = (_a = slide == null ? void 0 : slide.art) != null ? _a : null;
  const card2 = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "section",
    {
      ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
      ...modal ? {} : _chunkMEZZDBCOcjs.componentMarker.call(void 0, "Onboarding", props),
      ref: panel,
      role: modal ? "dialog" : void 0,
      "aria-modal": modal || void 0,
      "aria-roledescription": modal ? void 0 : "carrousel",
      "aria-labelledby": titleId,
      tabIndex: -1,
      className: `relative flex w-full flex-col overflow-hidden border border-[var(--mairie-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)] outline-none ${className}`.trim(),
      style: { maxWidth: 560, borderRadius: "var(--mairie-radius-xl)", boxShadow: "var(--mairie-shadow-pop)", ...style },
      onKeyDown: (event) => {
        var _a2, _b;
        onKeyDown == null ? void 0 : onKeyDown(event);
        if (event.defaultPrevented || ((_b = (_a2 = event.target).closest) == null ? void 0 : _b.call(_a2, "input, textarea, select"))) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(current + 1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(current - 1);
        } else if (event.key === "Escape" && !modal) {
          event.preventDefault();
          onDone("skip");
        }
      },
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center justify-between gap-3 px-4 pt-3.5", children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { "aria-live": "polite", className: "text-[var(--mairie-muted)] tabular-nums", style: { fontSize: "var(--mairie-text-s)" }, children: [
            "\xC9tape ",
            current + 1,
            " sur ",
            slides.length
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { variant: "ghost", tone: "neutral", size: "s", label: "Passer", onClick: () => onDone("skip"), style: { visibility: isLast ? "hidden" : void 0 } })
        ] }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-onboarding-stage": true, className: "relative mx-4 mt-3 overflow-hidden border border-[var(--mairie-border)] bg-[var(--mairie-illustration-background)]", style: { height: "clamp(170px, 32vw, 210px)", borderRadius: "var(--mairie-radius-l)" }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "aria-hidden": "true", className: `absolute inset-0 grid place-items-center ${motionClass}`.trim(), children: typeof art === "string" && artNames.includes(art) ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, OnboardingArt, { name: art, intro: current === 0 && !introPlayed }) : art }, current) }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `px-[22px] pb-1.5 pt-[18px] ${motionClass}`.trim(), style: { minHeight: 124, animationDelay: direction ? "60ms" : void 0 }, children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h2", { id: titleId, className: "m-0 font-semibold tracking-[-0.015em]", style: { fontSize: "var(--mairie-text-xl)" }, children: slide == null ? void 0 : slide.title }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "mb-0 mt-1.5 max-w-[52ch] text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-m)" }, children: slide == null ? void 0 : slide.text })
        ] }, `text-${current}`),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "px-[22px] pb-1 pt-4", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.StepProgress, { steps: slides.map((item) => item.title), current, onStepChange: go, tone, label: "\xC9tapes de la pr\xE9sentation" }) }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center gap-2 px-4 pb-4 pt-3", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { variant: "outline", tone: "neutral", icon: _lucidereact.ChevronLeft, label: "Pr\xE9c\xE9dent", onClick: () => go(current - 1), style: { visibility: current === 0 ? "hidden" : void 0 } }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex-1" }),
          isLast ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { label: "Commencer", onClick: () => onDone("done") }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { label: "Suivant", icon: _lucidereact.ChevronRight, iconPosition: "end", onClick: () => go(current + 1) })
        ] })
      ]
    }
  );
  if (!modal) return card2;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Onboarding", props), className: `${_chunkMEZZDBCOcjs.dialogBackdropClass} flex items-center justify-center p-4`, children: card2 });
}

// src/components/OneTimeCodeField/OneTimeCodeField.tsx



// src/kit/one-time-code.ts
var TOTP_CODE_LENGTH = 6;
function normalizeTotpCode(value) {
  return value.replace(/\D/g, "").slice(0, TOTP_CODE_LENGTH);
}
function normalizeRecoveryCode(value) {
  const compact = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  return compact.length > 4 ? `${compact.slice(0, 4)}-${compact.slice(4)}` : compact;
}

// src/components/OneTimeCodeField/OneTimeCodeField.tsx

var kinds = {
  totp: { label: "Code \xE0 6 chiffres", placeholder: "123 456", icon: _lucidereact.Smartphone, normalize: normalizeTotpCode, maxLength: TOTP_CODE_LENGTH, inputMode: "numeric", autoComplete: "one-time-code", hint: "Saisissez le code affich\xE9 par votre application d\u2019authentification." },
  recovery: { label: "Code de secours", placeholder: "A1B2-C3D4", icon: _lucidereact.LifeBuoy, normalize: normalizeRecoveryCode, maxLength: 9, inputMode: "text", autoComplete: "off", hint: "Chaque code de secours ne sert qu\u2019une fois." }
};
var OneTimeCodeField = _react2.default.forwardRef(function OneTimeCodeField2({ kind = "totp", label, hint, placeholder, onChange, onValueChange, onComplete, className = "", style, ...props }, ref) {
  const config = kinds[kind];
  const handleChange = (event) => {
    const cleaned = config.normalize(event.target.value);
    if (event.target.value !== cleaned) event.target.value = cleaned;
    onChange == null ? void 0 : onChange(event);
    onValueChange == null ? void 0 : onValueChange(cleaned);
    if (kind === "totp" && cleaned.length === TOTP_CODE_LENGTH) onComplete == null ? void 0 : onComplete(cleaned);
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    TextField,
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "OneTimeCodeField", props),
      ref,
      type: "text",
      icon: config.icon,
      label: label != null ? label : config.label,
      hint: hint != null ? hint : config.hint,
      placeholder: placeholder != null ? placeholder : config.placeholder,
      inputMode: config.inputMode,
      autoComplete: config.autoComplete,
      maxLength: config.maxLength,
      spellCheck: false,
      autoCapitalize: "characters",
      "data-kind": kind,
      onChange: handleChange,
      className: `${kind === "recovery" ? "font-mono" : "tracking-[0.2em]"} ${className}`.trim(),
      style
    }
  );
});

// src/components/PageHeader/PageHeader.tsx

var PageHeader = ({ title, subtitle, showDate = false, actions, variant = "default", size = "m", className = "", ...props }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "header", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "PageHeader", props), "data-variant": variant === "welcome" ? "welcome" : actions ? "with-actions" : showDate ? "with-date" : "default", className: `flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between ${className}`.trim(), children: [
  variant === "welcome" ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { as: "h1", weight: "bold", "data-preset": "WelcomeTitle", style: { fontSize: 34, lineHeight: 1.15, letterSpacing: "-0.02em" }, children: title }),
    subtitle && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Help, { size: "s", style: { marginTop: 2 }, children: subtitle })
  ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0", children: [
    size === "l" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { as: "h1", "data-preset": "PageTitle", "data-title-size": "l", style: { fontSize: 26, fontWeight: 650, lineHeight: 1.25, letterSpacing: "-0.015em" }, children: title }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.PageTitle, { children: title }),
    subtitle && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Help, { size: "m", className: "mt-0.5", children: subtitle })
  ] }),
  (showDate || actions) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex shrink-0 flex-wrap items-center gap-3", children: [
    showDate && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.CurrentDate, { className: "block text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" } }),
    actions
  ] })
] });

// src/components/PageHero/PageHero.tsx


// src/components/PageHero/components/PageHeroStat/PageHeroStat.tsx

function PageHeroStat({ icon, label, value, dot: dot2, className = "", ...props }) {
  const tile = `group flex min-h-11 min-w-0 items-center border border-[var(--mairie-hero-tile-border)] bg-[var(--mairie-hero-tile-background)] text-left text-[var(--mairie-on-hero)] no-underline transition-colors hover:bg-[var(--mairie-hero-tile-hover-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-on-hero)] ${className}`.trim();
  const tileStyle = { gap: "var(--mairie-space-s)", padding: "var(--mairie-space-s) var(--mairie-space-m)", borderRadius: "var(--mairie-radius-l)", transitionDuration: "var(--mairie-motion-fast)" };
  const content = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    icon ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "grid size-8 shrink-0 place-items-center text-[var(--mairie-hero-overline)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon, size: "m" }) }) : null,
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex min-w-0 flex-col", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "truncate text-[var(--mairie-on-hero-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: label }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex items-center gap-1.5 font-semibold", style: { fontSize: "var(--mairie-text-m)" }, children: [
        dot2 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", "data-dot": dot2, className: "size-2 shrink-0 rounded-full", style: { background: `var(--mairie-hero-dot-${dot2})` } }) : null,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "truncate", children: value })
      ] })
    ] })
  ] });
  if (props.href !== void 0) {
    const { href, ...rest2 } = props;
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { ...rest2, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "PageHeroStat", rest2), href, className: tile, style: tileStyle, children: content });
  }
  const { type = "button", ...rest } = props;
  delete rest.href;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { ...rest, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "PageHeroStat", rest), type, className: tile, style: tileStyle, children: content });
}

// src/components/PageHero/PageHero.tsx

function PageHeroRoot({ overline, title, subtitle, avatar, stats, children, className = "", style, ...props }) {
  const titleId = _react2.default.useId();
  const tiles = stats != null ? stats : children;
  const count = _react2.default.Children.toArray(tiles).length;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "section",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "PageHero", props),
      "aria-labelledby": props["aria-label"] ? void 0 : titleId,
      className: `flex flex-col bg-[var(--mairie-hero-background)] text-[var(--mairie-on-hero)] min-[1100px]:flex-row min-[1100px]:items-center ${className}`.trim(),
      style: { gap: "var(--mairie-space-l)", padding: "var(--mairie-space-l) var(--mairie-space-xl)", borderRadius: "var(--mairie-radius-xl)", boxShadow: "var(--mairie-shadow-pop)", ...style },
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 flex-1 items-center", style: { gap: "var(--mairie-space-m)" }, children: [
          avatar ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "shrink-0", children: avatar }) : null,
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 flex-col", style: { gap: 2 }, children: [
            overline ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "m-0 font-semibold uppercase tracking-[0.08em] text-[var(--mairie-hero-overline)]", style: { fontSize: "var(--mairie-text-xs)" }, children: overline }) : null,
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h1", { id: titleId, className: "m-0 font-bold [overflow-wrap:anywhere]", style: { fontSize: "var(--mairie-text-xl)", lineHeight: 1.25 }, children: title }),
            subtitle ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "m-0 text-[var(--mairie-on-hero-muted)] [overflow-wrap:anywhere]", style: { fontSize: "var(--mairie-text-s)" }, children: subtitle }) : null
          ] })
        ] }),
        count ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-page-hero-stats": true, className: "grid grid-cols-1 sm:grid-cols-3 min-[1100px]:flex min-[1100px]:shrink-0", style: { gap: "var(--mairie-space-s)" }, children: tiles }) : null
      ]
    }
  );
}
var PageHero = Object.assign(PageHeroRoot, { Stat: PageHeroStat });

// src/components/Pagination/Pagination.tsx


function paginationPages(page, pages) {
  const shown = [.../* @__PURE__ */ new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  return shown.flatMap((n, i) => i > 0 && n - shown[i - 1] > 1 ? [null, n] : [n]);
}
function paginationSummary(page, pageSize, total, itemsLabel = "\xE9l\xE9ments") {
  if (total <= 0) return `0 ${itemsLabel}`;
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(total, page * pageSize);
  return `${first} \u2013 ${last} sur ${total} ${itemsLabel}`;
}
function usePageChangeAnnouncement(current) {
  const [announced, setAnnounced] = _react2.default.useState("");
  const first = _react2.default.useRef(current);
  _react2.default.useEffect(() => {
    if (current === first.current) return;
    first.current = "";
    setAnnounced(current);
  }, [current]);
  return announced;
}
var Pagination = ({ page, pageSize, total, onChange, loading = false, itemsLabel, label = "Pagination", variant = "compact", className = "", ...props }) => {
  const pages = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
  const currentPage = usePageChangeAnnouncement(`Page ${page} / ${pages}`);
  const state = loading ? "loading" : page <= 1 && page >= pages ? "single" : page <= 1 ? "first" : page >= pages ? "last" : "default";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "nav", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Pagination", props), "aria-label": label, "aria-busy": loading || void 0, "data-state": state, "data-variant": variant, className: `flex flex-wrap items-center justify-between gap-3 ${className}`.trim(), children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Caption, { children: paginationSummary(page, pageSize, total, itemsLabel) }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconButton, { preset: "previous", size: "s", disabled: loading || page <= 1, onClick: () => onChange(page - 1) }),
      variant === "numbers" ? paginationPages(page, pages).map((n, i) => n === null ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.BodySmall, { as: "span", "aria-hidden": "true", className: "px-1 text-[var(--mairie-muted)]", children: "\u2026" }, `gap-${i}`) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { size: "s", variant: n === page ? "solid" : "ghost", "aria-current": n === page ? "page" : void 0, "aria-label": `Page ${n}`, disabled: loading, onClick: () => {
        if (n !== page) onChange(n);
      }, style: { minWidth: "var(--mairie-control-s)" }, children: n }, n)) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _chunkMEZZDBCOcjs.BodySmall, { as: "span", "aria-current": "page", children: [
        "Page ",
        page,
        " / ",
        pages
      ] }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconButton, { preset: "next", size: "s", disabled: loading || page >= pages, onClick: () => onChange(page + 1) })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { role: "status", "aria-live": "polite", className: "sr-only", children: currentPage })
  ] });
};

// src/components/Panel/Panel.tsx


var Panel = ({ title, description, action, state = "default", stateProps, flush = false, icon, fill = false, divider = false, children, className = "", style, ...props }) => {
  const titleId = _react.useId.call(void 0, );
  const heading = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.SectionTitle, { id: titleId, children: title }),
    description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Help, { className: "mt-0.5", children: description })
  ] });
  const body = fill ? "flex flex-1 flex-col" : "";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "section",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Panel", props),
      "aria-labelledby": titleId,
      "aria-busy": state === "loading" || void 0,
      "data-state": state,
      "data-fill": fill || void 0,
      className: `flex flex-col border border-[var(--mairie-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)] ${fill ? "h-full" : ""} ${className}`.replace(/\s+/g, " ").trim(),
      style: { borderRadius: "var(--mairie-radius-xl)", ...style },
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "header", { "data-divider": divider || void 0, className: `flex items-start justify-between gap-4 px-5 pt-4 ${divider ? "mb-4 border-b border-[var(--mairie-border)]" : ""}`.trim(), style: { paddingBottom: "var(--mairie-space-m)" }, children: [
          icon ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 items-center", style: { gap: 12 }, children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconChip, { icon, size: "l" }),
            heading
          ] }) : heading,
          action && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "shrink-0", children: action })
        ] }),
        state === "default" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: `${flush ? "" : "px-5 pb-5"} ${body}`.trim(), children }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: `px-5 pb-5 ${body}`.trim(), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DataState, { size: "s", ...stateProps, state }) })
      ]
    }
  );
};

// src/components/PendingFeatureNotice/PendingFeatureNotice.tsx



var PendingFeatureNotice = ({ feature, title, description = "Cette fonctionnalit\xE9 sera disponible dans une prochaine version.", className = "", style, ...props }) => {
  const titleId = _react.useId.call(void 0, );
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "section", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "PendingFeatureNotice", props), "aria-labelledby": titleId, "data-feature": feature, className: `flex flex-col items-center gap-2 rounded-lg border border-dashed border-[var(--mairie-control-border)] bg-[var(--mairie-surface-raised)] text-center ${className}`.trim(), style: { padding: "var(--mairie-space-l)", borderRadius: "var(--mairie-radius-l)", ...style }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-[var(--mairie-muted)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Construction, size: "l" }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.PanelTitle, { id: titleId, children: title != null ? title : feature ? `${feature} : bient\xF4t disponible` : "Bient\xF4t disponible" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Help, { children: description })
  ] });
};

// src/components/ProfilePhotoField/ProfilePhotoField.tsx



var PROFILE_PHOTO_FORMAT_ERROR = "Ce format n\u2019est pas accept\xE9. Choisissez un fichier JPG ou PNG.";
var PROFILE_PHOTO_SIZE_ERROR = "Ce fichier d\xE9passe 2 Mo. Choisissez une image plus l\xE9g\xE8re.";
var DEFAULT_ACCEPT = ["image/jpeg", "image/png"];
var formatSize2 = (bytes) => bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1).replace(".0", "").replace(".", ",")} Mo` : `${Math.max(1, Math.round(bytes / 1e3))} Ko`;
var ProfilePhotoField = _react2.default.forwardRef(function ProfilePhotoField2({ label, value, initials, onChange, accept = DEFAULT_ACCEPT, maxSize = 2e6, error, hint, required, disabled, id, className = "", style, ...props }, ref) {
  var _a;
  const generated = _react2.default.useId();
  const inputId = id != null ? id : `photo-${generated}`;
  const [file, setFile] = _react2.default.useState(null);
  const [rejection, setRejection] = _react2.default.useState(null);
  const [dragging, setDragging] = _react2.default.useState(false);
  const shownError = (_a = error != null ? error : rejection) != null ? _a : void 0;
  const hasPhoto = Boolean(value) || Boolean(file);
  const pick = (list) => {
    const candidate = list == null ? void 0 : list[0];
    if (!candidate || disabled) return;
    if (!accept.includes(candidate.type)) {
      setRejection(PROFILE_PHOTO_FORMAT_ERROR);
      return;
    }
    if (candidate.size > maxSize) {
      setRejection(PROFILE_PHOTO_SIZE_ERROR);
      return;
    }
    setRejection(null);
    setFile(candidate);
    onChange(candidate);
  };
  const remove = () => {
    setRejection(null);
    setFile(null);
    onChange(null);
  };
  const link = "cursor-pointer font-semibold text-[var(--mairie-accent)] underline underline-offset-4";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Field, { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "ProfilePhotoField", props), htmlFor: inputId, label, hint, error: shownError, required, disabled, className, style, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      "data-dragging": dragging || void 0,
      "data-state": shownError ? "error" : hasPhoto ? "preview" : "empty",
      onDragOver: (event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      },
      onDragLeave: () => setDragging(false),
      onDrop: (event) => {
        event.preventDefault();
        setDragging(false);
        pick(event.dataTransfer.files);
      },
      className: `flex items-center rounded-[var(--mairie-radius-m)] border border-dashed bg-[var(--mairie-surface-raised)] ${shownError ? "border-[var(--mairie-error-text)]" : dragging ? "border-[var(--mairie-accent)]" : "border-[var(--mairie-control-border)]"}`,
      style: { gap: "var(--mairie-space-m)", padding: "var(--mairie-space-m)" },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Avatar, { src: value != null ? value : void 0, alt: "", fallback: initials, size: "xl" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "input",
          {
            ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
            ref,
            id: inputId,
            type: "file",
            accept: accept.join(","),
            required,
            disabled,
            "aria-invalid": shownError ? true : void 0,
            "aria-describedby": fieldDescriptionIds(inputId, hint, shownError),
            onChange: (event) => {
              pick(event.target.files);
              event.target.value = "";
            },
            className: "sr-only"
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex min-w-0 flex-1 flex-col", style: { gap: "var(--mairie-space-xs)", fontSize: "var(--mairie-text-s)" }, children: hasPhoto ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "truncate font-medium text-[var(--mairie-text)]", children: file ? `${file.name} \xB7 ${formatSize2(file.size)}` : "Photo de profil actuelle" }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center", style: { gap: "var(--mairie-space-xs)" }, children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "label", { htmlFor: inputId, className: link, children: "Remplacer" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "text-[var(--mairie-muted)]", children: "\xB7" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.CancelButton, { label: "Retirer", size: "xs", variant: "ghost", onClick: remove, disabled })
          ] })
        ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "inline-flex items-center font-medium text-[var(--mairie-text)]", style: { gap: "var(--mairie-space-xs)" }, children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Upload, size: "s", className: "text-[var(--mairie-muted)]" }),
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "label", { htmlFor: inputId, className: "cursor-pointer", children: [
              "Glisser un fichier ou ",
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: link, children: "parcourir" })
            ] })
          ] }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { className: "text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-xs)" }, children: [
            "PNG, JPG \xB7 ",
            formatSize2(maxSize),
            " max"
          ] })
        ] }) })
      ]
    }
  ) });
});

// src/components/ProgressMeter/ProgressMeter.tsx


var heights3 = { s: 4, m: 8, l: 12 };
var fills = {
  primary: "var(--mairie-action-background)",
  success: "var(--mairie-success-action-background)",
  warning: "var(--mairie-warning-text)",
  danger: "var(--mairie-error-action-background)",
  "module-dashboard": "var(--mairie-module-dashboard)",
  "module-projects": "var(--mairie-module-projects)",
  "module-calendar": "var(--mairie-module-calendar)",
  "module-messaging": "var(--mairie-module-messaging)",
  "module-training": "var(--mairie-module-training)"
};
var ProgressMeter = ({ label, value, size = "m", tone = "primary", showValue = true, className = "", ...props }) => {
  const id = _react.useId.call(void 0, );
  const percent = Math.round(Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0)));
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "ProgressMeter", props), "data-size": size, "data-tone": tone, className: `flex flex-col gap-1 ${className}`.trim(), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.BodySmall, { as: "span", id, weight: "medium", children: label }),
      showValue && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _chunkMEZZDBCOcjs.Caption, { tone: "default", children: [
        percent,
        " %"
      ] })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        role: "progressbar",
        "aria-labelledby": id,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": percent,
        "aria-valuetext": `${percent} %`,
        className: "w-full overflow-hidden rounded-full bg-[var(--mairie-surface-raised)]",
        style: { height: heights3[size] },
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "h-full rounded-full transition-[width]", style: { width: `${percent}%`, background: fills[tone] } })
      }
    )
  ] });
};

// src/components/QrCode/QrCode.tsx

var _qrcodegenerator = require('qrcode-generator'); var _qrcodegenerator2 = _interopRequireDefault(_qrcodegenerator);

var QUIET_ZONE = 4;
function QrCode({ value, size = 192, label = "Code QR", errorCorrection = "M", className = "", style, ...props }) {
  const path = _react2.default.useMemo(() => {
    const code = _qrcodegenerator2.default.call(void 0, 0, errorCorrection);
    code.addData(value, "Byte");
    code.make();
    const count = code.getModuleCount();
    let d = "";
    for (let row = 0; row < count; row += 1) {
      for (let column = 0; column < count; column += 1) {
        if (code.isDark(row, column)) d += `M${column + QUIET_ZONE} ${row + QUIET_ZONE}h1v1h-1z`;
      }
    }
    return { d, span: count + QUIET_ZONE * 2 };
  }, [value, errorCorrection]);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "QrCode", props), className: `inline-block shrink-0 overflow-hidden ${className}`.trim(), style: { width: size, height: size, borderRadius: "var(--mairie-radius-m)", border: "1px solid var(--mairie-border)", ...style }, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "svg", { role: "img", "aria-label": label, viewBox: `0 0 ${path.span} ${path.span}`, width: "100%", height: "100%", shapeRendering: "crispEdges", style: { display: "block" }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { width: path.span, height: path.span, fill: "var(--mairie-qr-light)" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: path.d, fill: "var(--mairie-qr-dark)" })
  ] }) });
}

// src/components/RadioGroup/RadioGroup.tsx


function RadioGroup({ label, name, options: options2, value, defaultValue, onChange, hint, error, size = "m", inline = false, variant = "default", required, disabled, className = "", style, ...props }) {
  const generated = _react2.default.useId();
  const box = choiceBox[size];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "fieldset", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "RadioGroup", props), disabled, "aria-invalid": error ? true : void 0, "aria-describedby": error ? `${generated}-error` : hint ? `${generated}-hint` : void 0, "data-size": size, "data-variant": variant, className: `m-0 min-w-0 border-0 p-0 ${disabled ? "opacity-60" : ""} ${className}`.trim(), style: { display: "flex", flexDirection: "column", gap: "var(--mairie-space-xs)", ...style }, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "legend", { className: "mb-1 font-medium text-[var(--mairie-text)]", style: { fontSize: `var(--mairie-text-${size === "xl" ? "l" : size === "xs" ? "xs" : "s"})` }, children: [
      label,
      required ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "text-[var(--mairie-error-text)]", children: " *" }) : null
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: `flex ${inline ? "flex-row flex-wrap" : "flex-col"}`, style: { gap: inline ? "var(--mairie-space-m)" : "var(--mairie-space-s)" }, children: options2.map((option) => {
      const id = `${generated}-${option.value}`;
      return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "label", { htmlFor: id, "data-card": variant === "card" ? "true" : void 0, className: variant === "card" ? `flex cursor-pointer items-start border border-[var(--mairie-control-border)] bg-[var(--mairie-surface)] has-[:checked]:border-[var(--mairie-accent)] has-[:checked]:bg-[var(--mairie-accent-surface)] has-[:checked]:shadow-[inset_0_0_0_1px_var(--mairie-accent)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--mairie-accent)] ${option.disabled ? "cursor-not-allowed opacity-60" : ""}` : "inline-flex cursor-pointer items-center", style: { gap: "var(--mairie-space-s)", fontSize: `var(--mairie-text-${size})`, ...variant === "card" ? { padding: "var(--mairie-space-m)", borderRadius: "var(--mairie-radius-m)" } : {} }, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "input",
          {
            id,
            type: "radio",
            name,
            value: option.value,
            checked: value === void 0 ? void 0 : value === option.value,
            defaultChecked: value === void 0 ? defaultValue === option.value : void 0,
            disabled: option.disabled,
            required,
            onChange: () => onChange == null ? void 0 : onChange(option.value),
            className: `m-0 shrink-0 cursor-pointer appearance-none rounded-full border border-[var(--mairie-control-border)] bg-[var(--mairie-control-background)] checked:border-[var(--mairie-action-background)] checked:bg-[var(--mairie-action-background)] checked:shadow-[inset_0_0_0_3px_var(--mairie-control-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed ${variant === "card" ? "mt-0.5" : ""}`,
            style: { width: box, height: box }
          }
        ),
        variant === "card" && option.leading ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-leading": true, className: "mairie-radio-leading inline-flex shrink-0 items-center", children: option.leading }) : null,
        variant === "card" ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex min-w-0 flex-1 flex-col", style: { gap: "var(--mairie-space-xs)" }, children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex flex-wrap items-center font-semibold text-[var(--mairie-text)]", style: { gap: "var(--mairie-space-s)" }, children: [
            option.icon && !option.leading ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: option.icon, size: "s" }) : null,
            option.label,
            option.badge ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusPill, { tone: "success", label: option.badge }) : null
          ] }),
          option.hint ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: option.hint }) : null,
          option.footer ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-card-footer": true, className: "mt-1 block", children: option.footer }) : null
        ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "text-[var(--mairie-text)]", children: [
          option.label,
          option.hint ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "block text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: option.hint }) : null
        ] })
      ] }, option.value);
    }) }),
    hint && !error ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${generated}-hint`, className: "text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: hint }) : null,
    error ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${generated}-error`, role: "alert", className: "text-[var(--mairie-error-text)]", style: { fontSize: "var(--mairie-text-s)" }, children: error }) : null
  ] });
}

// src/components/Rating/Rating.tsx



var formatMark = (value) => value.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
var starName = (value, max) => `${value} \xE9toile${value > 1 ? "s" : ""} sur ${max}`;
var textSize2 = { s: "s", m: "m", l: "l" };
var StarGlyph = ({ on, size }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  _lucidereact.Star,
  {
    "aria-hidden": "true",
    focusable: "false",
    className: "shrink-0",
    strokeWidth: 1.5,
    style: { width: `var(--mairie-icon-${size})`, height: `var(--mairie-icon-${size})`, color: on ? "var(--mairie-rating-active)" : "var(--mairie-rating-inactive)", fill: "currentColor" }
  }
);
var Rating = _react2.default.forwardRef(function Rating2({ label, value = 0, max = 5, onChange, readOnly, disabled = false, size = "m", showValue = true, name, className = "", style, ...props }, ref) {
  const generated = _react2.default.useId();
  const groupName = name != null ? name : `rating-${generated}`;
  const [hovered, setHovered] = _react2.default.useState(null);
  const interactive = Boolean(onChange) && !readOnly;
  if (!interactive) {
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ...props,
        ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Rating", props),
        ref,
        role: "img",
        "aria-label": `${label} : ${formatMark(value)} sur ${max}`,
        "data-variant": "display",
        "data-size": size,
        className: `inline-flex items-center font-semibold text-[var(--mairie-text)] ${className}`.trim(),
        style: { gap: "var(--mairie-space-xs)", fontSize: `var(--mairie-text-${textSize2[size]})`, ...style },
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StarGlyph, { on: value > 0, size }),
          showValue ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: formatMark(value) }) : null
        ]
      }
    );
  }
  const shown = hovered != null ? hovered : Math.round(value);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Rating", props),
      ref,
      role: "radiogroup",
      "aria-label": label,
      "aria-disabled": disabled || void 0,
      "data-variant": "input",
      "data-size": size,
      className: `inline-flex items-center ${disabled ? "opacity-50" : ""} ${className}`.trim(),
      style: { gap: 2, ...style },
      onMouseLeave: () => setHovered(null),
      children: Array.from({ length: max }, (_, index) => {
        const mark = index + 1;
        const id = `${groupName}-${mark}`;
        return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "relative inline-flex", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "input",
            {
              id,
              type: "radio",
              name: groupName,
              value: mark,
              checked: Math.round(value) === mark,
              disabled,
              onChange: () => onChange == null ? void 0 : onChange(mark),
              "aria-label": starName(mark, max),
              className: "peer absolute inset-0 m-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "label",
            {
              htmlFor: id,
              onMouseEnter: () => !disabled && setHovered(mark),
              className: "inline-flex cursor-pointer rounded-[var(--mairie-radius-s)] p-0.5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-[var(--mairie-accent)] peer-disabled:cursor-not-allowed",
              children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StarGlyph, { on: mark <= shown, size })
            }
          )
        ] }, mark);
      })
    }
  );
});

// src/components/RecoveryCodes/RecoveryCodes.tsx


var recoveryCodesText = (codes) => `${codes.join("\n")}
`;
function RecoveryCodes({ codes, filename = "codes-de-secours.txt", onCopy, onDownload, className = "", style, ...props }) {
  const { copied, copy } = useCopyFeedback({ onCopy });
  const download = () => {
    const url = URL.createObjectURL(new Blob([recoveryCodesText(codes)], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onDownload == null ? void 0 : onDownload();
  };
  const half = Math.ceil(codes.length / 2);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "RecoveryCodes", props), className: `flex flex-col border border-[var(--mairie-border)] bg-[var(--mairie-surface-raised)] ${className}`.trim(), style: { gap: "var(--mairie-space-m)", padding: "var(--mairie-space-m)", borderRadius: "var(--mairie-radius-m)", ...style }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ol", { "aria-label": "Codes de secours", className: "m-0 grid list-none grid-flow-col p-0 font-mono text-[var(--mairie-text)]", style: { gridTemplateRows: `repeat(${half}, auto)`, gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "var(--mairie-space-s) var(--mairie-space-l)", fontSize: "var(--mairie-text-m)" }, children: codes.map((code, index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "li", { className: "flex items-baseline", style: { gap: "var(--mairie-space-s)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: String(index + 1).padStart(2, "0") }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: code })
    ] }, `${index}-${code}`)) }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap", style: { gap: "var(--mairie-space-s)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { variant: "outline", tone: "neutral", icon: copied ? _lucidereact.Check : _lucidereact.Copy, label: copied ? "Codes copi\xE9s" : "Copier les codes", onClick: () => {
        void copy(recoveryCodesText(codes));
      } }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { variant: "outline", tone: "neutral", icon: _lucidereact.Download, label: "T\xE9l\xE9charger (.txt)", onClick: download })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { role: "status", "aria-live": "polite", className: "sr-only", children: copied ? "Codes de secours copi\xE9s" : "" })
  ] });
}

// src/components/Select/Select.tsx


var SelectContext = _react2.default.createContext({
  open: false,
  setOpen: () => {
  }
});
function Select({ children, value: controlledValue, onValueChange, defaultValue }) {
  const [internalValue, setInternalValue] = _react2.default.useState(defaultValue || "");
  const [open, setOpen] = _react2.default.useState(false);
  const triggerRef = _react2.default.useRef(null);
  const value = controlledValue !== void 0 ? controlledValue : internalValue;
  const handleValueChange = _react2.default.useCallback(
    (newValue) => {
      if (controlledValue === void 0) {
        setInternalValue(newValue);
      }
      onValueChange == null ? void 0 : onValueChange(newValue);
    },
    [controlledValue, onValueChange]
  );
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SelectContext.Provider, { value: { value, onValueChange: handleValueChange, open, setOpen, triggerRef }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Select"), "data-slot": "select", className: "relative inline-block w-full", children }) });
}
function SelectTrigger({
  className = "",
  size = "default",
  children,
  placeholder,
  ...props
}) {
  const { open, setOpen, triggerRef } = _react2.default.useContext(SelectContext);
  const handleClick = (e) => {
    var _a;
    e.stopPropagation();
    setOpen(!open);
    (_a = props.onClick) == null ? void 0 : _a.call(props, e);
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "button",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SelectTrigger", props),
      ref: triggerRef,
      "aria-haspopup": "listbox",
      "aria-expanded": open,
      "data-slot": "select-trigger",
      "data-size": size,
      type: "button",
      className: `flex w-full items-center justify-between gap-2 rounded-md border border-[var(--mairie-border)] bg-[var(--mairie-surface)] px-3 py-2 text-sm text-[var(--mairie-text)] whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-[var(--mairie-accent)]/50 disabled:cursor-not-allowed disabled:opacity-50 ${size === "default" ? "h-9" : "h-8"} ${className}`,
      onClick: handleClick,
      onKeyDown: (event) => {
        var _a;
        (_a = props.onKeyDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && ["ArrowDown", "ArrowUp"].includes(event.key)) {
          event.preventDefault();
          setOpen(true);
        }
      },
      children: [
        children,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "svg",
          {
            className: "size-4 opacity-50 shrink-0",
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            "aria-hidden": "true",
            focusable: "false",
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "path",
              {
                d: "M4 6L8 10L12 6",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            )
          }
        )
      ]
    }
  );
}
function SelectValue({ placeholder }) {
  const { value } = _react2.default.useContext(SelectContext);
  const itemsContext = _react2.default.useContext(SelectItemsContext);
  const selectedItem = itemsContext.items.find((item) => item.value === value);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SelectValue"), "data-slot": "select-value", className: "flex items-center gap-2 line-clamp-1", children: selectedItem ? selectedItem.label : placeholder || "S\xE9lectionner..." });
}
function SelectContent({
  className = "",
  children,
  position = "popper",
  ...props
}) {
  const { open, setOpen, triggerRef } = _react2.default.useContext(SelectContext);
  const contentRef = _react2.default.useRef(null);
  _react2.default.useEffect(() => {
    var _a, _b, _c;
    if (!open) return;
    const options2 = (_a = contentRef.current) == null ? void 0 : _a.querySelectorAll('[role="option"]');
    const selected = (_b = contentRef.current) == null ? void 0 : _b.querySelector('[aria-selected="true"]');
    (_c = selected != null ? selected : options2 == null ? void 0 : options2[0]) == null ? void 0 : _c.focus();
    const handleClickOutside = (event) => {
      var _a2;
      if (contentRef.current && !contentRef.current.contains(event.target) && !((_a2 = triggerRef == null ? void 0 : triggerRef.current) == null ? void 0 : _a2.contains(event.target))) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      var _a2, _b2;
      if (event.key === "Escape" && ((_a2 = contentRef.current) == null ? void 0 : _a2.contains(event.target))) {
        setOpen(false);
        (_b2 = triggerRef == null ? void 0 : triggerRef.current) == null ? void 0 : _b2.focus();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, setOpen, triggerRef]);
  if (!open) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      ref: contentRef,
      role: "listbox",
      "aria-label": "Options",
      "data-slot": "select-content",
      className: `absolute z-50 mt-1 max-h-60 min-w-[8rem] w-full overflow-auto rounded-md border border-[var(--mairie-border)] bg-[var(--mairie-surface)] shadow-md text-[var(--mairie-text)] p-1 ${className}`,
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SelectContent", props),
      onBlur: (event) => {
        var _a;
        (_a = props.onBlur) == null ? void 0 : _a.call(props, event);
        const next = event.relatedTarget;
        if (!event.currentTarget.contains(next) && next !== (triggerRef == null ? void 0 : triggerRef.current)) setOpen(false);
      },
      onKeyDown: (event) => {
        var _a, _b, _c, _d;
        (_a = props.onKeyDown) == null ? void 0 : _a.call(props, event);
        if (event.defaultPrevented || !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const options2 = Array.from((_c = (_b = contentRef.current) == null ? void 0 : _b.querySelectorAll('[role="option"]')) != null ? _c : []);
        const index = options2.indexOf(document.activeElement);
        const next = event.key === "Home" ? 0 : event.key === "End" ? options2.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + options2.length) % options2.length;
        (_d = options2[next]) == null ? void 0 : _d.focus();
      },
      children
    }
  );
}
var SelectItemsContext = _react2.default.createContext({
  items: [],
  registerItem: () => {
  }
});
function SelectItemsProvider({ children }) {
  const [items, setItems] = _react2.default.useState([]);
  const registerItem = _react2.default.useCallback((value, label) => {
    setItems((prev) => {
      const exists = prev.find((item) => item.value === value);
      if (exists) return prev;
      return [...prev, { value, label }];
    });
  }, []);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SelectItemsContext.Provider, { value: { items, registerItem }, children });
}
function SelectItem({ className = "", value, children, ...props }) {
  const { value: selectedValue, onValueChange, setOpen, triggerRef } = _react2.default.useContext(SelectContext);
  const { registerItem } = _react2.default.useContext(SelectItemsContext);
  _react2.default.useEffect(() => {
    registerItem(value, children);
  }, [value, children, registerItem]);
  const isSelected = value === selectedValue;
  const handleClick = () => {
    var _a;
    onValueChange == null ? void 0 : onValueChange(value);
    setOpen(false);
    (_a = triggerRef == null ? void 0 : triggerRef.current) == null ? void 0 : _a.focus();
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      role: "option",
      tabIndex: -1,
      "aria-selected": isSelected,
      "data-slot": "select-item",
      className: `relative flex w-full cursor-default items-center gap-2 rounded px-2 py-1.5 pr-8 text-sm outline-none select-none hover:bg-[var(--mairie-surface-raised)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] ${className}`,
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SelectItem", props),
      onClick: (event) => {
        var _a;
        (_a = props.onClick) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented) handleClick();
      },
      onKeyDown: (event) => {
        var _a;
        (_a = props.onKeyDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && ["Enter", " "].includes(event.key)) {
          event.preventDefault();
          handleClick();
        }
      },
      children: [
        isSelected && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "svg",
          {
            className: "size-4",
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            "aria-hidden": "true",
            focusable: "false",
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "path",
              {
                d: "M13.3332 4L5.99984 11.3333L2.6665 8",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            )
          }
        ) }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex items-center gap-2", children })
      ]
    }
  );
}
function SelectLabel({ className = "", ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      "data-slot": "select-label",
      className: `px-2 py-1.5 text-xs text-[var(--mairie-muted)] ${className}`,
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SelectLabel", props)
    }
  );
}
function SelectSeparator({ className = "", ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      "data-slot": "select-separator",
      className: `-mx-1 my-1 h-px bg-[var(--mairie-surface-raised)] pointer-events-none ${className}`,
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SelectSeparator", props)
    }
  );
}
function SelectGroup({ ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-slot": "select-group", ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SelectGroup", props) });
}
function SelectScrollUpButton() {
  return null;
}
function SelectScrollDownButton() {
  return null;
}
function SelectWithProvider(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SelectItemsProvider, { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Select, { ...props }) });
}

// src/components/SelectField/SelectField.tsx



function SelectFieldInner({ label, options: options2, value, defaultValue, onChange, placeholder = "Choisir\u2026", hint, error, size = "m", required, disabled, id, className = "", style, ...props }, ref) {
  const generated = _react2.default.useId();
  const selectId = id != null ? id : `select-${generated}`;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Field, { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SelectField", props), htmlFor: selectId, label, hint, error, required, size, disabled, className, style, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `relative ${controlClass(Boolean(error))}`, style: controlStyle(size), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "select",
      {
        ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
        ref,
        id: selectId,
        value,
        defaultValue: value === void 0 ? defaultValue != null ? defaultValue : "" : void 0,
        required,
        disabled,
        "aria-invalid": error ? true : void 0,
        "aria-describedby": fieldDescriptionIds(selectId, hint, error),
        onChange: (event) => onChange == null ? void 0 : onChange(event.target.value),
        className: "h-full w-full cursor-pointer appearance-none bg-transparent pr-8 outline-none",
        style: { fontSize: "inherit", minHeight: "inherit" },
        children: [
          placeholder !== null ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "option", { value: "", disabled: required, children: placeholder }) : null,
          options2.map((option) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "option", { value: option.value, disabled: option.disabled, children: option.label }, option.value))
        ]
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ChevronDown, size: "s", className: "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[var(--mairie-muted)]" })
  ] }) });
}
var SelectField = _react2.default.forwardRef(SelectFieldInner);

// src/components/SessionList/session-dates.ts

var isoDateTime = /^(\d{4})-(\d{2})-(\d{2})T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(?:\.\d+)?(?:Z|[+-](?:0\d|1[0-4]):[0-5]\d)$/;
function parseSessionTimestamp(value) {
  if (!value) return NaN;
  const match = isoDateTime.exec(value);
  if (!match) return NaN;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth2 = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  if (!daysInMonth2 || day < 1 || day > daysInMonth2) return NaN;
  return Date.parse(value);
}
function formatSessionDate(value, timeZone = _shared.getInstanceTimeZone.call(void 0, )) {
  const epoch = parseSessionTimestamp(value);
  if (!Number.isFinite(epoch)) return null;
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone }).format(new Date(epoch));
}

// src/components/SessionList/SessionList.tsx



// src/components/SessionList/components/SessionDate/SessionDate.tsx

function SessionDate({ value, timeZone }) {
  const label = formatSessionDate(value, timeZone);
  return label && value ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "time", { dateTime: value, children: label }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: "Date indisponible" });
}

// src/components/SessionList/components/SessionCard/SessionCard.tsx

function SessionCard({ device, deviceIcon, current, status, statusLabel, ipAddress, createdAt, endAt, endLabel, timeZone, action, onSelect, selectLabel }) {
  const muted = "text-[var(--mairie-muted)]";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: `flex items-center gap-3 px-4 py-2.5 ${onSelect ? "cursor-pointer hover:bg-[var(--mairie-surface-raised)]" : ""}`, onClick: onSelect, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "grid size-9 shrink-0 place-items-center rounded-[var(--mairie-radius-m)] bg-[var(--mairie-surface-raised)] text-[var(--mairie-muted)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: deviceIcon, size: "s" }) }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center gap-2", children: [
        onSelect ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", "aria-label": selectLabel, onClick: (event) => {
          event.stopPropagation();
          onSelect();
        }, className: "min-w-0 truncate rounded-sm text-left font-semibold text-[var(--mairie-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]", children: device }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "min-w-0 truncate font-semibold text-[var(--mairie-text)]", children: device }),
        current ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusPill, { tone: "primary", size: "s", label: "Cet appareil" }) : null,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusBadge, { status, label: statusLabel, size: "s" })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { className: `flex flex-wrap gap-x-3 ${muted}`, style: { fontSize: "var(--mairie-text-xs)" }, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: ipAddress }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { children: [
          "Cr\xE9\xE9e le ",
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SessionDate, { value: createdAt, timeZone })
        ] }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { children: [
          endLabel,
          " ",
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SessionDate, { value: endAt, timeZone })
        ] })
      ] })
    ] }),
    action ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "shrink-0", onClick: (event) => event.stopPropagation(), children: action }) : null
  ] });
}

// src/components/SessionList/SessionList.tsx

var SESSION_COLUMN_WIDTHS = [342, 149, 186, 201, 134];
var headCell = "px-2 py-2.5";
var bodyCell = "px-2 py-[11px]";
function sessionState(session, now) {
  if (session.revoked_at) return "revoked";
  const expiry = parseSessionTimestamp(session.expires_at);
  if (!Number.isFinite(expiry)) return "unknown";
  return expiry <= now ? "expired" : "active";
}
function nextSessionExpiryDelay(sessions, now) {
  let earliest = Infinity;
  for (const session of sessions) {
    if (session.revoked_at) continue;
    const expiry = parseSessionTimestamp(session.expires_at);
    if (expiry > now && expiry < earliest) earliest = expiry;
  }
  return Number.isFinite(earliest) ? Math.min(earliest - now + 1, 2147483647) : null;
}
var sessionStateLabels = { active: "Active", expired: "Expir\xE9e", revoked: "R\xE9voqu\xE9e", unknown: "\xC9tat ind\xE9termin\xE9" };
var sessionStateStatuses = { active: "active", expired: "expired", revoked: "revoked", unknown: "unknown" };
function useNow(sessions, fixed) {
  const [now, setNow] = _react2.default.useState(() => fixed != null ? fixed : Date.now());
  _react2.default.useEffect(() => {
    if (fixed !== void 0 || !sessions || typeof document === "undefined" || typeof window === "undefined") return;
    let timer;
    const refresh = () => {
      const current = Date.now();
      setNow(current);
      clearTimeout(timer);
      const delay2 = nextSessionExpiryDelay(sessions, current);
      if (delay2 !== null) timer = setTimeout(refresh, delay2);
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") refresh();
    };
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [sessions, fixed]);
  return fixed != null ? fixed : now;
}
function useNarrowScreen() {
  const [narrow, setNarrow] = _react2.default.useState(false);
  _react2.default.useEffect(() => {
    var _a;
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setNarrow(query.matches);
    update();
    (_a = query.addEventListener) == null ? void 0 : _a.call(query, "change", update);
    return () => {
      var _a2;
      return (_a2 = query.removeEventListener) == null ? void 0 : _a2.call(query, "change", update);
    };
  }, []);
  return narrow;
}
var guessDeviceIcon = (session) => /\biPad\b|\bTablet\b/.test(session.device_info) ? _lucidereact.Tablet : /\bMobile\b|\biPhone\b|\bAndroid\b/.test(session.device_info) ? _lucidereact.Smartphone : _lucidereact.Monitor;
function sessionEnd(session, state, columnLabel) {
  if (state === "revoked") return { at: session.revoked_at, label: "R\xE9voqu\xE9e le" };
  if (state === "expired") return { at: session.expires_at, label: "Expir\xE9e le" };
  return { at: session.expires_at, label: columnLabel === "Expiration" ? "Expire le" : `${columnLabel} le` };
}
var SessionList = ({
  sessions,
  loading = false,
  currentSessionId = null,
  currentFirst = true,
  onRevoke,
  revokingId = null,
  onSelect,
  layout = "default",
  deviceLabel = (session) => session.device_info,
  deviceIcon = guessDeviceIcon,
  dateColumnLabel = "Expiration",
  onRetry,
  emptyMessage = "Aucune session \xE0 afficher.",
  emptyTitle = emptyMessage,
  emptyDescription,
  unavailableMessage = "Les sessions sont temporairement indisponibles.",
  unavailableTitle = unavailableMessage,
  unavailableDescription,
  showIds = false,
  timeZone,
  caption = "Sessions de connexion",
  now: fixedNow,
  className = "",
  ...props
}) => {
  const now = useNow(sessions, fixedNow);
  const narrow = useNarrowScreen();
  const compact = layout === "compact" || narrow;
  const frame = _chunkMEZZDBCOcjs.joinClasses.call(void 0, "session-list overflow-hidden rounded-lg border border-[var(--mairie-border)] bg-[var(--mairie-surface)]", className);
  const marker = _chunkMEZZDBCOcjs.componentMarker.call(void 0, "SessionList", props);
  if (loading && !sessions) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, ...marker, className: frame, "aria-busy": "true", "data-layout": compact ? "compact" : "default", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "p-4", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Skeleton.TableRow, { label: "Chargement des sessions\u2026", columns: compact ? 2 : 5 }) }) });
  }
  if (!sessions) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, ...marker, className: frame, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      DataState,
      {
        state: "unavailable",
        size: "s",
        role: "status",
        title: unavailableTitle,
        description: unavailableDescription != null ? unavailableDescription : null,
        action: onRetry ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.RetryButton, { size: "s", onClick: onRetry }) : void 0
      }
    ) });
  }
  if (sessions.length === 0) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, ...marker, className: frame, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DataState, { state: "empty", size: "s", title: emptyTitle, description: emptyDescription != null ? emptyDescription : null }) });
  }
  const isCurrent = (session) => currentSessionId !== null && session.id === currentSessionId;
  const ordered = currentFirst && currentSessionId !== null ? [...sessions].sort((a, b) => Number(isCurrent(b)) - Number(isCurrent(a))) : sessions;
  const name = (session) => {
    const label = deviceLabel(session);
    return typeof label === "string" ? label : session.device_info;
  };
  const revokeButton = (session) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _chunkMEZZDBCOcjs.Button,
    {
      label: revokingId === session.id ? "D\xE9connexion\u2026" : "D\xE9connecter",
      icon: _lucidereact.LogOut,
      size: "s",
      variant: "outline",
      tone: "danger",
      loading: revokingId === session.id,
      "aria-label": `D\xE9connecter la session ${name(session)}`,
      onClick: (event) => {
        event.stopPropagation();
        onRevoke == null ? void 0 : onRevoke(session);
      }
    }
  );
  const rows = ordered.map((session) => {
    const state = sessionState(session, now);
    const current = isCurrent(session);
    return { session, state, current, revocable: Boolean(onRevoke) && state === "active" && !current, end: sessionEnd(session, state, dateColumnLabel) };
  });
  if (compact) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, ...marker, className: frame, "data-layout": "compact", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { "aria-label": caption, className: "divide-y divide-[var(--mairie-border)] text-sm", children: rows.map(({ session, state, current, revocable, end }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { "data-session-state": state, "data-current": current || void 0, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      SessionCard,
      {
        device: deviceLabel(session),
        deviceIcon: deviceIcon(session),
        current,
        status: sessionStateStatuses[state],
        statusLabel: sessionStateLabels[state],
        ipAddress: session.ip_address,
        createdAt: session.created_at,
        endAt: end.at,
        endLabel: end.label,
        timeZone,
        action: revocable ? revokeButton(session) : void 0,
        onSelect: onSelect ? () => onSelect(session) : void 0,
        selectLabel: `Voir le d\xE9tail de la session ${name(session)}`
      }
    ) }, session.id)) }) });
  }
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, ...marker, className: _chunkMEZZDBCOcjs.joinClasses.call(void 0, frame, "overflow-x-auto"), "data-layout": "default", children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "table", { className: "min-w-[760px] w-full text-left text-sm", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "caption", { className: "sr-only", children: caption }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "colgroup", { children: [
      SESSION_COLUMN_WIDTHS.map((width) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "col", { style: { width: width + 16 } }, width)),
      onRevoke || onSelect ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "col", {}) : null
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "thead", { className: "bg-[var(--mairie-surface-raised)] text-xs font-semibold text-[var(--mairie-muted)]", children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "tr", { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "th", { scope: "col", className: `${headCell} pl-3.5`, children: "Appareil" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "th", { scope: "col", className: headCell, children: "Adresse IP" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "th", { scope: "col", className: headCell, children: "Cr\xE9\xE9e le" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "th", { scope: "col", className: headCell, children: dateColumnLabel }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "th", { scope: "col", className: headCell, children: "\xC9tat" }),
      onRevoke || onSelect ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "th", { scope: "col", className: `${headCell} pr-3.5`, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: "Actions" }) }) : null
    ] }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "tbody", { className: "divide-y divide-[var(--mairie-border)]", children: rows.map(({ session, state, current, revocable, end }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "tr",
      {
        "data-session-state": state,
        "data-current": current || void 0,
        className: onSelect ? "cursor-pointer hover:bg-[var(--mairie-surface-raised)]" : void 0,
        onClick: onSelect ? () => onSelect(session) : void 0,
        children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "td", { className: `${bodyCell} pl-3.5`, children: [
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center gap-2", children: [
              onSelect ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", "aria-label": `Voir le d\xE9tail de la session ${name(session)}`, onClick: (event) => {
                event.stopPropagation();
                onSelect(session);
              }, className: "rounded-sm text-left font-semibold text-[var(--mairie-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]", children: deviceLabel(session) }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "font-semibold text-[var(--mairie-text)]", children: deviceLabel(session) }),
              current ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusPill, { tone: "primary", size: "s", label: "Cet appareil" }) : null
            ] }),
            showIds ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-0.5 font-mono text-xs text-[var(--mairie-muted)]", children: session.id }) : null
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: `${bodyCell} text-[var(--mairie-text)]`, children: session.ip_address }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: `${bodyCell} text-[var(--mairie-text)]`, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SessionDate, { value: session.created_at, timeZone }) }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: `${bodyCell} text-[var(--mairie-text)]`, children: state === "active" || state === "unknown" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SessionDate, { value: end.at, timeZone }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
            end.label,
            " ",
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SessionDate, { value: end.at, timeZone })
          ] }) }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: bodyCell, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusBadge, { status: sessionStateStatuses[state], label: sessionStateLabels[state], size: "s" }) }),
          onRevoke || onSelect ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: `${bodyCell} pr-3.5 text-right`, children: revocable ? revokeButton(session) : onSelect ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.ChevronRight, size: "s", className: "ml-auto text-[var(--mairie-muted)]", "data-session-open": "" }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-[var(--mairie-muted)]", "aria-hidden": "true", children: "\u2014" }) }) : null
        ]
      },
      session.id
    )) })
  ] }) });
};

// src/components/SessionDetails/user-agent.ts
var major = (version) => version == null ? void 0 : version.split(".")[0];
var dotted = (version) => version == null ? void 0 : version.replace(/_/g, ".");
var browsers = [
  [/\bEdg(?:e|A|iOS)?\/([\d.]+)/, "Edge"],
  [/\b(?:OPR|Opera)\/([\d.]+)/, "Opera"],
  [/\bSamsungBrowser\/([\d.]+)/, "Samsung Internet"],
  [/\b(?:Firefox|FxiOS)\/([\d.]+)/, "Firefox"],
  [/\b(?:Chrome|CriOS)\/([\d.]+)/, "Chrome"],
  [/\bVersion\/([\d.]+).*\bSafari\//, "Safari"]
];
function describeOs(ua) {
  let match;
  if (match = ua.match(/\b(?:iPhone|CPU) OS ([\d_]+)/)) return `iOS ${dotted(match[1])}`;
  if (/\biPad\b/.test(ua) && (match = ua.match(/\bOS ([\d_]+)/))) return `iPadOS ${dotted(match[1])}`;
  if (match = ua.match(/\bAndroid ([\d.]+)/)) return `Android ${match[1]}`;
  if (/\bCrOS\b/.test(ua)) return "ChromeOS";
  if (/\bWindows NT 10\.0\b/.test(ua)) return "Windows";
  if (match = ua.match(/\bWindows NT ([\d.]+)/)) return `Windows NT ${match[1]}`;
  if (match = ua.match(/\bMac OS X ([\d_]+)/)) return `macOS ${dotted(match[1])}`;
  if (/\bLinux\b/.test(ua)) return "Linux";
  return "Syst\xE8me inconnu";
}
function describeDevice(ua) {
  if (/\biPad\b|\bTablet\b/.test(ua) || /\bAndroid\b/.test(ua) && !/\bMobile\b/.test(ua)) return "Tablette";
  if (/\biPhone\b|\bMobile\b/.test(ua)) return "T\xE9l\xE9phone";
  return "Ordinateur";
}
function describeUserAgent(userAgent) {
  const ua = (userAgent != null ? userAgent : "").trim();
  if (!ua) return { browser: "Navigateur inconnu", os: "Syst\xE8me inconnu", deviceType: "Ordinateur" };
  let browser = ua;
  for (const [pattern, name] of browsers) {
    const match = ua.match(pattern);
    if (match) {
      browser = `${name} ${major(match[1])}`;
      break;
    }
  }
  return { browser, os: describeOs(ua), deviceType: describeDevice(ua) };
}

// src/components/SessionDetails/SessionDetails.tsx


var unknown = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-[var(--mairie-muted)]", children: "Non disponible" });
function SessionDetails({ session, current = false, timeZone, now, className = "", ...props }) {
  const [openedAt] = _react2.default.useState(() => Date.now());
  const state = sessionState(session, now != null ? now : openedAt);
  const device = describeUserAgent(session.device_info);
  const date = (value) => {
    var _a;
    return (_a = formatSessionDate(value, timeZone)) != null ? _a : unknown;
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SessionDetails", props), className: `flex flex-col ${className}`.trim(), style: { gap: "var(--mairie-space-m)" }, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center", style: { gap: "var(--mairie-space-s)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusBadge, { status: sessionStateStatuses[state], label: sessionStateLabels[state] }),
      current ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, StatusPill, { tone: "primary", label: "Cet appareil" }) : null
    ] }),
    current ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.InfoAlert, { title: "Session en cours", description: "C\u2019est la session de cet appareil. La d\xE9connecter vous ram\xE8ne \xE0 l\u2019\xE9cran de connexion." }) : null,
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DescriptionList, { items: [
      { label: "Navigateur", value: device.browser },
      { label: "Syst\xE8me", value: device.os },
      { label: "Type d\u2019appareil", value: device.deviceType },
      { label: "Adresse IP", value: session.ip_address || unknown },
      { label: "Localisation", value: session.location || unknown },
      { label: "Connexion", value: date(session.created_at) },
      { label: "Derni\xE8re activit\xE9", value: date(session.last_active_at) },
      { label: state === "revoked" ? "D\xE9connect\xE9e le" : state === "expired" ? "Expir\xE9e le" : "Expiration", value: date(state === "revoked" ? session.revoked_at : session.expires_at) },
      {
        label: "Identifiant",
        value: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CopyField, { label: "Identifiant", hideLabel: true, value: session.id, copyLabel: "Copier l\u2019identifiant", copiedLabel: "Identifiant copi\xE9" })
      }
    ] })
  ] });
}

// src/components/SessionExpiredNotice/SessionExpiredNotice.tsx



var SessionExpiredNotice = ({ loginHref, onReconnect, title = "Votre session a expir\xE9", description = "Pour des raisons de s\xE9curit\xE9, vous avez \xE9t\xE9 d\xE9connect\xE9 apr\xE8s une p\xE9riode d\u2019inactivit\xE9. Reconnectez-vous pour continuer.", reconnectLabel = "Se reconnecter", className = "", style, ...props }) => {
  const titleId = _react.useId.call(void 0, );
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "section", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SessionExpiredNotice", props), role: "alert", "aria-labelledby": titleId, className: `mx-auto flex max-w-md flex-col items-center gap-3 rounded-lg border border-[var(--mairie-border)] bg-[var(--mairie-surface)] text-center ${className}`.trim(), style: { padding: "var(--mairie-space-xl)", borderRadius: "var(--mairie-radius-l)", ...style }, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-[var(--mairie-warning-text)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Clock, size: "xl" }) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.SectionTitle, { id: titleId, children: title }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Help, { children: description }),
    loginHref ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { href: loginHref, className: "mt-2 inline-flex items-center justify-center rounded-md bg-[var(--mairie-action-background)] px-4 font-semibold text-[var(--mairie-on-action)] hover:bg-[var(--mairie-action-hover-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]", style: { height: "var(--mairie-control-m)", fontSize: "var(--mairie-text-m)" }, children: reconnectLabel }) : onReconnect ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { className: "mt-2", label: reconnectLabel, onClick: onReconnect }) : null
  ] });
};

// src/components/Switch/Switch.tsx


var tracks = {
  xs: { height: 16, width: 28.8, inset: 2 },
  s: { height: 20, width: 36, inset: 2 },
  m: { height: 26, width: 44, inset: 3 },
  l: { height: 28, width: 50.4, inset: 2 },
  xl: { height: 32, width: 57.6, inset: 2 }
};
var Switch = _react2.default.forwardRef(function Switch2({ label, checked, defaultChecked = false, onChange, hint, size = "m", name, disabled, id, className = "", style, onClick, layout = "inline", ...props }, ref) {
  const generated = _react2.default.useId();
  const switchId = id != null ? id : `switch-${generated}`;
  const [internal, setInternal] = _react2.default.useState(defaultChecked);
  const on = checked != null ? checked : internal;
  const { height, width, inset } = tracks[size];
  const knob = height - inset * 2;
  const toggle = (event) => {
    onClick == null ? void 0 : onClick(event);
    if (event.defaultPrevented || disabled) return;
    if (checked === void 0) setInternal(!on);
    onChange == null ? void 0 : onChange(!on);
  };
  const control = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "button",
    {
      ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
      ref,
      id: switchId,
      type: "button",
      role: "switch",
      "aria-checked": on,
      "aria-describedby": hint ? `${switchId}-hint` : void 0,
      disabled,
      onClick: toggle,
      className: `relative inline-flex shrink-0 items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed ${on ? "bg-[var(--mairie-accent)]" : "bg-[var(--mairie-control-border)]"}`,
      style: { width, height, padding: inset },
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "block rounded-full bg-[var(--mairie-surface)] shadow transition-transform", style: { width: knob, height: knob, transform: on ? `translateX(${width - height}px)` : "translateX(0)" } })
    }
  );
  const hidden = name ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { type: "hidden", name, value: on ? "true" : "false" }) : null;
  const hintText = hint ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${switchId}-hint`, className: "text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: hint }) : null;
  if (layout === "row") {
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Switch", props), className: `flex items-center justify-between ${disabled ? "opacity-60" : ""} ${className}`.trim(), style: { gap: "var(--mairie-space-m)", ...style }, "data-size": size, "data-layout": "row", children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 flex-col", style: { gap: 2 }, children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "label", { htmlFor: switchId, className: "cursor-pointer font-medium text-[var(--mairie-text)]", style: { fontSize: "var(--mairie-text-s)" }, children: label }),
        hintText
      ] }),
      control,
      hidden
    ] });
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Switch", props), className: `flex flex-col ${disabled ? "opacity-60" : ""} ${className}`.trim(), style: { gap: "var(--mairie-space-xs)", ...style }, "data-size": size, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "inline-flex items-center", style: { gap: "var(--mairie-space-s)" }, children: [
      control,
      hidden,
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "label", { htmlFor: switchId, className: "cursor-pointer text-[var(--mairie-text)]", style: { fontSize: `var(--mairie-text-${size})` }, children: label })
    ] }),
    hintText
  ] });
});

// src/components/SettingToggle/SettingToggle.tsx


function SettingToggle({ label, description, checked, onChange, onError, disabled = false, id, className = "", icon, iconTone = "neutral", iconColor }) {
  const control = _react2.default.useRef(null);
  const [optimistic, setOptimistic] = _react2.default.useState(null);
  const [saving, setSaving] = _react2.default.useState(false);
  const shown = optimistic != null ? optimistic : checked;
  const change = async (next) => {
    setOptimistic(next);
    setSaving(true);
    try {
      await onChange(next);
    } catch (error) {
      onError == null ? void 0 : onError(error);
    } finally {
      setOptimistic(null);
      setSaving(false);
    }
  };
  const interactive = !disabled && !saving;
  const onRowClick = (event) => {
    var _a;
    if (!interactive) return;
    const target = event.target;
    if (target.closest("button, label, a, input")) return;
    (_a = control.current) == null ? void 0 : _a.click();
  };
  return (
    // The row is a pointer shortcut only: keyboard users reach the switch itself (no extra tab stop).
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SettingToggle"),
        "data-interactive": interactive || void 0,
        onClick: onRowClick,
        className: `-mx-3 flex items-center px-3 py-3 transition-colors ${interactive ? "cursor-pointer hover:bg-[var(--mairie-accent-surface)] active:brightness-95" : ""} ${saving ? "cursor-progress" : ""} ${className}`.replace(/\s+/g, " ").trim(),
        style: { gap: 12, borderRadius: "var(--mairie-radius-m)", transitionDuration: "var(--mairie-motion-fast)" },
        children: [
          icon ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconChip, { icon, tone: iconTone, color: iconColor }) : null,
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            Switch,
            {
              ref: control,
              id,
              layout: "row",
              label,
              hint: description,
              checked: shown,
              disabled,
              "aria-busy": saving || void 0,
              "data-saving": saving || void 0,
              onClick: (event) => {
                if (saving) event.preventDefault();
              },
              onChange: (next) => {
                void change(next);
              },
              className: "min-w-0 flex-1"
            }
          )
        ]
      }
    )
  );
}
function SettingToggleGroup({ title, children, className = "", ...props }) {
  const titleId = _react2.default.useId();
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "SettingToggleGroup", props), role: "group", "aria-labelledby": title ? titleId : void 0, className: `flex flex-col ${className}`.trim(), children: [
    title ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Overline, { id: titleId, as: "div", className: "mb-1", children: title }) : null,
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex flex-col divide-y divide-[var(--mairie-border)]", children })
  ] });
}

// src/components/Slider/Slider.tsx


var Slider = _react2.default.forwardRef(function Slider2({ label, min, max, step = 1, value, defaultValue, onChange, format = (current) => String(current), hint, size = "m", disabled, id, className = "", style, ...props }, ref) {
  const generated = _react2.default.useId();
  const inputId = id != null ? id : `slider-${generated}`;
  const [internal, setInternal] = _react2.default.useState(defaultValue != null ? defaultValue : min);
  const current = value != null ? value : internal;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Slider", props), className: `flex flex-col ${disabled ? "opacity-60" : ""} ${className}`.trim(), style: { gap: "var(--mairie-space-xs)", ...style }, "data-size": size, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center justify-between", style: { gap: "var(--mairie-space-s)" }, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "label", { htmlFor: inputId, className: "font-medium text-[var(--mairie-text)]", style: { fontSize: `var(--mairie-text-${size})` }, children: label }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "output", { htmlFor: inputId, className: "font-medium text-[var(--mairie-muted)]", style: { fontSize: `var(--mairie-text-${size === "xs" ? "xs" : "s"})` }, children: format(current) })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "input",
      {
        ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
        ref,
        id: inputId,
        type: "range",
        min,
        max,
        step,
        value: current,
        disabled,
        "aria-describedby": hint ? `${inputId}-hint` : void 0,
        "aria-valuetext": (() => {
          const text = format(current);
          return typeof text === "string" || typeof text === "number" ? String(text) : void 0;
        })(),
        onChange: (event) => {
          const next = Number(event.target.value);
          if (value === void 0) setInternal(next);
          onChange == null ? void 0 : onChange(next);
        },
        className: "w-full cursor-pointer accent-[var(--mairie-action-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed",
        style: { height: "var(--mairie-control-xs)" }
      }
    ),
    hint ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${inputId}-hint`, className: "text-[var(--mairie-muted)]", style: { fontSize: "var(--mairie-text-s)" }, children: hint }) : null
  ] });
});

// src/components/Spinner/Spinner.tsx

var Spinner = ({ size = "m", label, className = "", style, ...props }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
  "span",
  {
    ...props,
    ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Spinner", props),
    role: label ? "status" : void 0,
    "aria-hidden": label ? void 0 : true,
    "data-size": size,
    className: `inline-block shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent text-[var(--mairie-accent)] ${className}`.trim(),
    style: { width: `var(--mairie-icon-${size})`, height: `var(--mairie-icon-${size})`, ...style },
    children: label && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: label })
  }
);

// src/components/Tabs/Tabs.tsx


var tabsIds = (id, key) => ({ tab: `${id}-tab-${key}`, panel: `${id}-panel-${key}` });
var heights4 = { s: 36, m: 44, l: 52 };
var useIsomorphicLayoutEffect = typeof window === "undefined" ? _react2.default.useEffect : _react.useLayoutEffect;
function Tabs({ label, items, value, onChange, size = "m", panels, id: idProp, hostPanel = false, variant = "underline", sticky = false, className = "", style, ...props }) {
  const generated = _react.useId.call(void 0, );
  const id = idProp != null ? idProp : generated;
  const pill = variant === "pill";
  const listRef = _react.useRef.call(void 0, null);
  const [indicator, setIndicator] = _react.useState.call(void 0, null);
  useIsomorphicLayoutEffect(() => {
    if (!pill) return void 0;
    const measure = () => {
      var _a;
      const tab = (_a = listRef.current) == null ? void 0 : _a.querySelector('[role="tab"][aria-selected="true"]');
      setIndicator(tab && tab.offsetWidth > 0 ? { left: tab.offsetLeft, width: tab.offsetWidth } : null);
    };
    measure();
    if (typeof ResizeObserver === "undefined" || !listRef.current) return void 0;
    const observer = new ResizeObserver(measure);
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [pill, value, items.length]);
  const tabId = (key) => `${id}-tab-${key}`;
  const panelId = (key) => `${id}-panel-${key}`;
  const focusTab = (key) => {
    var _a;
    onChange(key);
    (_a = document.getElementById(tabId(key))) == null ? void 0 : _a.focus();
  };
  const enabled = items.filter((item) => !item.disabled);
  const move = (from, step) => {
    if (enabled.length === 0) return;
    const current = enabled.findIndex((item) => item.key === items[from].key);
    focusTab(enabled[(current + step + enabled.length) % enabled.length].key);
  };
  const edge = (last) => {
    if (enabled.length) focusTab(enabled[last ? enabled.length - 1 : 0].key);
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Tabs", props),
      id: idProp ? `${idProp}-tabs` : void 0,
      "data-size": size,
      "data-variant": variant,
      "data-sticky": pill && sticky || void 0,
      className: `${pill && sticky ? "sticky top-0 z-10" : ""} ${className}`.trim() || void 0,
      style,
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "div",
          {
            ref: listRef,
            role: "tablist",
            "aria-label": label,
            className: pill ? "relative flex max-w-full overflow-x-auto border border-[var(--mairie-border)] bg-[var(--mairie-surface)] shadow-md" : "flex flex-wrap gap-1 border-b border-[var(--mairie-border)]",
            style: pill ? { padding: 6, gap: 4, borderRadius: "var(--mairie-radius-l)" } : void 0,
            children: [
              pill && indicator && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                "span",
                {
                  "aria-hidden": "true",
                  "data-indicator": "",
                  className: "pointer-events-none absolute border border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)]",
                  style: { top: 6, bottom: 6, left: indicator.left, width: indicator.width, borderRadius: "var(--mairie-radius-m)", transitionProperty: "left, width", transitionDuration: "var(--mairie-motion-base)", transitionTimingFunction: "var(--mairie-ease-standard)" }
                }
              ),
              items.map((item, index) => {
                const selected = item.key === value;
                const look = pill ? `relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed disabled:opacity-50 ${selected ? `text-[var(--mairie-accent)] ${indicator ? "border-transparent" : "border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)]"}` : "border-transparent text-[var(--mairie-muted)] hover:text-[var(--mairie-text)]"}` : `-mb-px inline-flex items-center gap-2 border-b-2 px-3 font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed disabled:opacity-50 ${selected ? "border-[var(--mairie-accent)] text-[var(--mairie-accent)]" : "border-transparent text-[var(--mairie-muted)] hover:text-[var(--mairie-text)]"}`;
                const box = pill ? { height: 38, paddingInline: 14, borderRadius: "var(--mairie-radius-m)", fontSize: `var(--mairie-text-${size})` } : { height: heights4[size], fontSize: `var(--mairie-text-${size})` };
                return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                  "button",
                  {
                    id: tabId(item.key),
                    role: "tab",
                    type: "button",
                    "aria-selected": selected,
                    "aria-controls": panels || hostPanel && selected ? panelId(item.key) : void 0,
                    tabIndex: selected ? 0 : -1,
                    disabled: item.disabled,
                    onClick: () => onChange(item.key),
                    onKeyDown: (event) => {
                      if (event.key === "ArrowRight") {
                        event.preventDefault();
                        move(index, 1);
                      }
                      if (event.key === "ArrowLeft") {
                        event.preventDefault();
                        move(index, -1);
                      }
                      if (event.key === "Home") {
                        event.preventDefault();
                        edge(false);
                      }
                      if (event.key === "End") {
                        event.preventDefault();
                        edge(true);
                      }
                    },
                    className: look,
                    style: box,
                    children: [
                      item.icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: item.icon, size }),
                      item.label,
                      typeof item.count === "number" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-tab-count": "", className: "rounded-full border border-[var(--mairie-border)] bg-[var(--mairie-surface-raised)] font-semibold text-[var(--mairie-muted)]", style: { fontSize: 12, lineHeight: "18px", paddingInline: 7 }, children: item.count })
                    ]
                  },
                  item.key
                );
              })
            ]
          }
        ),
        panels && items.map((item) => item.key === value ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { id: panelId(item.key), role: "tabpanel", "aria-labelledby": tabId(item.key), tabIndex: 0, className: "pt-4", children: panels[item.key] }, item.key) : null)
      ]
    }
  );
}

// src/components/Tag/Tag.tsx



var heights5 = { s: 22, m: 26, l: 30 };
var Tag = _react2.default.forwardRef(function Tag2({ label, size = "m", onRemove, removeLabel, shape = "rounded", tone = "neutral", className = "", style, ...props }, ref) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "span",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Tag", props),
      ref,
      "data-size": size,
      "data-shape": shape,
      "data-tone": tone,
      className: `inline-flex shrink-0 items-center gap-1 border font-medium leading-none ${shape === "pill" ? "rounded-full" : "rounded-md"} ${tone === "purple" ? "border-transparent bg-[var(--mairie-purple-surface)] text-[var(--mairie-purple-text)]" : "border-[var(--mairie-control-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)]"} ${className}`.replace(/\s+/g, " ").trim(),
      style: { height: heights5[size], paddingInline: "var(--mairie-space-s)", fontSize: `var(--mairie-text-${size === "l" ? "m" : "s"})`, ...style },
      children: [
        label,
        onRemove && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", "aria-label": removeLabel != null ? removeLabel : `Retirer ${label}`, onClick: onRemove, className: "-mr-1 inline-flex items-center justify-center rounded-sm text-[var(--mairie-muted)] hover:text-[var(--mairie-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mairie-accent)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.X, size: "xs" }) })
      ]
    }
  );
});
var TagList = ({ label, items, size = "m", onRemove, emptyText, className = "", ...props }) => {
  if (items.length === 0) return emptyText ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Help, { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "TagList", props), children: emptyText }) : null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "TagList", props), "aria-label": label, className: `flex flex-wrap gap-2 ${className}`.trim(), children: items.map((item) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Tag, { label: item, size, onRemove: onRemove ? () => onRemove(item) : void 0 }) }, item)) });
};

// src/components/TextArea/TextArea.tsx


var minHeights = { xs: 64, s: 88, m: 112, l: 136, xl: 160 };
var TextArea = _react2.default.forwardRef(function TextArea2({ label, hint, error, size = "m", required, disabled, id, className = "", style, ...props }, ref) {
  const generated = _react2.default.useId();
  const inputId = id != null ? id : `field-${generated}`;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Field, { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "TextArea", props), htmlFor: inputId, label, hint, error, required, size, disabled, className, style, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "textarea",
    {
      ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
      ref,
      id: inputId,
      required,
      disabled,
      "aria-invalid": error ? true : void 0,
      "aria-describedby": fieldDescriptionIds(inputId, hint, error),
      className: `resize-y py-2 ${controlClass(Boolean(error))}`,
      style: { minHeight: `${minHeights[size]}px`, fontSize: `var(--mairie-text-${size})`, paddingInline: "var(--mairie-space-s)" }
    }
  ) });
});

// src/components/Toast/Toast.tsx



var ToastAnnouncementContext = _react.createContext.call(void 0, true);
var toastTone = (tone, variant) => tone != null ? tone : variant === "error" ? "danger" : variant != null ? variant : "info";
var icons2 = { primary: _lucidereact.Info, secondary: _lucidereact.Info, neutral: _lucidereact.Info, success: _lucidereact.CircleCheck, warning: _lucidereact.TriangleAlert, danger: _lucidereact.CircleX, info: _lucidereact.Info };
var colours = {
  primary: { background: "var(--mairie-accent-surface)", color: "var(--mairie-accent)" },
  secondary: { background: "var(--mairie-secondary-surface)", color: "var(--mairie-secondary)" },
  neutral: { background: "var(--mairie-surface)", color: "var(--mairie-text)" },
  success: { background: "var(--mairie-success-surface)", color: "var(--mairie-success-text)" },
  warning: { background: "var(--mairie-warning-surface)", color: "var(--mairie-warning-text)" },
  danger: { background: "var(--mairie-error-surface)", color: "var(--mairie-error-text)" },
  info: { background: "var(--mairie-info-surface)", color: "var(--mairie-info-text)" }
};
var Toast = _react.forwardRef.call(void 0, function Toast2({ message, title, tone: toneProp, variant, closeLabel = "Fermer la notification", onClose, progress, progressDuration = 0, action, className = "", style, onKeyDown, ...props }, ref) {
  const announce = _react.useContext.call(void 0, ToastAnnouncementContext);
  const tone = toastTone(toneProp, variant);
  const urgent = tone === "danger";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Toast", props),
      ref,
      role: announce ? urgent ? "alert" : "status" : "group",
      "aria-label": announce ? props["aria-label"] : title != null ? title : message,
      "aria-live": announce ? urgent ? "assertive" : "polite" : void 0,
      "aria-atomic": announce ? true : void 0,
      "data-tone": tone,
      onKeyDown: (event) => {
        onKeyDown == null ? void 0 : onKeyDown(event);
        if (!event.defaultPrevented && event.key === "Escape" && onClose) {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      },
      className: `relative flex flex-col overflow-hidden border border-[var(--mairie-border)] shadow-lg ${className}`.trim(),
      style: { borderRadius: "var(--mairie-radius-l)", ...colours[tone], ...style },
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-start gap-3", style: { padding: "var(--mairie-space-m)" }, children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "shrink-0 pt-0.5", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: icons2[tone], size: "m" }) }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0 flex-1 break-words", children: [
            title && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "font-semibold", style: { fontSize: "var(--mairie-text-s)" }, children: title }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { style: { fontSize: "var(--mairie-text-s)" }, children: message })
          ] }),
          action && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Button, { variant: "ghost", tone: tone === "danger" ? "danger" : "primary", size: "s", label: action.label, onClick: () => {
            action.onClick();
            onClose == null ? void 0 : onClose();
          }, className: "shrink-0 self-center" }),
          onClose && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", "aria-label": closeLabel, onClick: onClose, className: "inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.X, size: "s" }) })
        ] }),
        typeof progress === "number" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "aria-hidden": "true", "data-testid": "toast-progress", className: "h-1 w-full bg-current/15", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mairie-toast-progress h-full bg-current", style: { width: `${Math.max(0, Math.min(1, progress)) * 100}%`, transition: progressDuration > 0 ? `width ${progressDuration}ms linear` : "none" } }) })
      ]
    }
  );
});

// src/components/ToastProvider/ToastProvider.tsx


// src/components/ToastProvider/components/TimedToast/TimedToast.tsx


// src/components/ToastProvider/toast-entries.ts
var isDanger = (options2) => toastTone(options2.tone, options2.variant) === "danger";

// src/components/ToastProvider/components/TimedToast/TimedToast.tsx

function TimedToast({ entry, inactive, closeLabel, close, register }) {
  var _a;
  const [hovered, setHovered] = _react.useState.call(void 0, false);
  const [focused, setFocused] = _react.useState.call(void 0, false);
  const { duration, showProgress, ...toastProps } = entry.options;
  const total = !isDanger(entry.options) && typeof duration === "number" && Number.isFinite(duration) && duration > 0 ? duration : null;
  const remaining = _react.useRef.call(void 0, total);
  const paused = inactive || hovered || focused;
  const [bar, setBar] = _react.useState.call(void 0, { progress: 1, duration: 0 });
  _react.useEffect.call(void 0, () => {
    if (paused || remaining.current === null) {
      if (remaining.current !== null && total) setBar({ progress: remaining.current / total, duration: 0 });
      return;
    }
    const started = Date.now();
    setBar({ progress: 0, duration: remaining.current });
    const timer = setTimeout(() => close(entry.id, "timeout"), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (Date.now() - started));
    };
  }, [close, entry.id, paused, total]);
  const progress = total && (showProgress != null ? showProgress : true) ? bar : null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Toast,
    {
      ...toastProps,
      ref: (node) => register(entry.id, node),
      closeLabel: (_a = entry.options.closeLabel) != null ? _a : closeLabel,
      progress: progress == null ? void 0 : progress.progress,
      progressDuration: progress == null ? void 0 : progress.duration,
      onClose: () => close(entry.id, "manual"),
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }
    }
  );
}

// src/components/ToastProvider/ToastProvider.tsx

var TOAST_DEFAULT_DURATION = 5e3;
var GAP = 16;
var TOP_BAR = 64;
function useFooterHeight(enabled) {
  const [height, setHeight] = _react.useState.call(void 0, 0);
  _react.useEffect.call(void 0, () => {
    if (!enabled || typeof document === "undefined") return;
    const footer = document.querySelector(".app-shell-footer, .app-accessible-footer");
    if (!footer) return;
    const measure = () => setHeight(Math.ceil(footer.getBoundingClientRect().height));
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(footer);
    return () => observer.disconnect();
  }, [enabled]);
  return height;
}
var Context = _react.createContext.call(void 0, null);
function ToastProvider({ children, regionLabel, closeLabel = "Fermer la notification", defaultDuration = null, placement = "bottom-end" }) {
  const prefix = _react.useId.call(void 0, );
  const sequence = _react.useRef.call(void 0, 0);
  const [entries, setEntries] = _react.useState.call(void 0, []);
  const [windowActive, setWindowActive] = _react.useState.call(void 0, () => typeof document === "undefined" || document.hasFocus());
  const [visible, setVisible] = _react.useState.call(void 0, true);
  const nodes = _react.useRef.call(void 0, /* @__PURE__ */ new Map());
  const footerHeight = useFooterHeight(placement === "bottom-end" && entries.length > 0);
  const entriesRef = _react.useRef.call(void 0, entries);
  _react.useLayoutEffect.call(void 0, () => {
    entriesRef.current = entries;
  }, [entries]);
  const restoration = _react.useRef.call(void 0, null);
  _react.useEffect.call(void 0, () => {
    const blur = () => setWindowActive(false);
    const focus = () => setWindowActive(true);
    const visibility = () => setVisible(document.visibilityState !== "hidden");
    visibility();
    window.addEventListener("blur", blur);
    window.addEventListener("focus", focus);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("blur", blur);
      window.removeEventListener("focus", focus);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const register = _react.useCallback.call(void 0, (id, node) => {
    if (node) nodes.current.set(id, node);
    else nodes.current.delete(id);
  }, []);
  const close = _react.useCallback.call(void 0, (id, reason) => {
    var _a;
    const entry = entriesRef.current.find((item) => item.id === id);
    const active = document.activeElement;
    if (reason === "manual" && (entry == null ? void 0 : entry.trigger) && active && ((_a = nodes.current.get(id)) == null ? void 0 : _a.contains(active))) restoration.current = { trigger: entry.trigger, previous: active };
    setEntries((current) => current.filter((item) => item.id !== id));
  }, []);
  _react.useLayoutEffect.call(void 0, () => {
    const pending = restoration.current;
    restoration.current = null;
    if (!pending) return;
    const { trigger, previous } = pending;
    if ((document.activeElement === document.body || document.activeElement === previous) && trigger.isConnected && !trigger.matches(':disabled, [aria-disabled="true"]') && !trigger.closest('[hidden], [inert], [aria-hidden="true"]')) trigger.focus();
  }, [entries]);
  const notify = _react.useCallback.call(void 0, (options2) => {
    const id = `${prefix}-${++sequence.current}`;
    const active = document.activeElement;
    const trigger = active instanceof HTMLElement && active !== document.body && active !== document.documentElement ? active : null;
    setEntries((current) => [...current, { id, options: { ...options2, duration: options2.duration === void 0 ? defaultDuration : options2.duration }, trigger }]);
    return id;
  }, [defaultDuration, prefix]);
  const dismiss = _react.useCallback.call(void 0, (id) => close(id, "programmatic"), [close]);
  const shortcut = _react.useCallback.call(void 0, (tone, timed, fallback) => (message, options2 = {}) => notify({ ...options2, message: message || options2.message || fallback, tone, duration: options2.duration === void 0 ? timed ? TOAST_DEFAULT_DURATION : null : options2.duration }), [notify]);
  const value = _react.useMemo.call(void 0, () => ({
    notify,
    dismiss,
    error: shortcut("danger", false, "Une erreur est survenue."),
    success: shortcut("success", true, "Action effectu\xE9e."),
    warning: shortcut("warning", false, "Attention"),
    info: shortcut("info", true, "Information")
  }), [notify, dismiss, shortcut]);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Context.Provider, { value, children: [
    children,
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "ToastProvider"), className: "sr-only", role: "status", "aria-live": "polite", "aria-atomic": "false", "aria-relevant": "additions", children: entries.filter((entry) => !isDanger(entry.options)).map((entry) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
      entry.options.title ? `${entry.options.title} ` : "",
      entry.options.message
    ] }, entry.id)) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "ToastProvider"), className: "sr-only", role: "alert", "aria-live": "assertive", "aria-atomic": "false", "aria-relevant": "additions", children: entries.filter((entry) => isDanger(entry.options)).map((entry) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
      entry.options.title ? `${entry.options.title} ` : "",
      entry.options.message
    ] }, entry.id)) }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ToastAnnouncementContext.Provider, { value: false, children: entries.length > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "section",
      {
        ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "ToastProvider"),
        "aria-label": regionLabel,
        "data-placement": placement,
        className: "fixed inset-x-4 z-50 max-h-[70vh] overflow-y-auto sm:left-auto sm:right-6 sm:w-96",
        style: placement === "bottom-end" ? { bottom: footerHeight + GAP } : { top: TOP_BAR + GAP },
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ol", { className: "space-y-3", children: entries.map((entry) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, TimedToast, { entry, inactive: !windowActive || !visible, closeLabel, close, register }) }, entry.id)) })
      }
    ) })
  ] });
}
function useToast() {
  const context = _react.useContext.call(void 0, Context);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}

// src/components/ToolTip/ToolTip.tsx


var ToolTip = ({ text, children, placement = "top", align = "start", ...props }) => {
  const [hovered, setHovered] = _react.useState.call(void 0, false);
  const [focused, setFocused] = _react.useState.call(void 0, false);
  const visible = hovered || focused;
  const id = _react.useId.call(void 0, );
  _react.useEffect.call(void 0, () => {
    if (!visible) return void 0;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setHovered(false);
      setFocused(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible]);
  const trigger = _react2.default.isValidElement(children) ? _react2.default.cloneElement(children, {
    "aria-describedby": [children.props["aria-describedby"], id].filter(Boolean).join(" ")
  }) : children;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "ToolTip", props),
      className: "relative inline-block",
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocus: () => setFocused(true),
      onBlur: () => setFocused(false),
      children: [
        trigger,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "div",
          {
            id,
            role: "tooltip",
            hidden: !visible,
            "data-placement": placement,
            "data-align": align,
            className: `absolute z-50 ${placement === "bottom" ? "top-full pt-2" : "bottom-full pb-2"} ${align === "end" ? "right-0" : "left-0"}`,
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mairie-tooltip-bubble whitespace-nowrap bg-[var(--mairie-neutral-action)] font-medium text-[var(--mairie-on-neutral)] shadow-lg", style: { padding: "6px 10px", borderRadius: "var(--mairie-radius-s)", fontSize: 13 }, children: text })
          }
        )
      ]
    }
  );
};

// src/components/UserIdentity/UserIdentity.tsx


var nameSize = { xs: "xs", s: "s", m: "s", l: "m", xl: "l" };
var UserIdentity2 = ({ name, email, avatarSrc, size = "m", variant = "full", emailIcon = false, className = "", ...props }) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "UserIdentity", props), "data-size": size, "data-variant": variant, className: `inline-flex min-w-0 items-center gap-2 ${className}`.trim(), title: variant === "photo" ? name : props.title, children: [
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Avatar, { src: avatarSrc, alt: name, size }),
  variant !== "photo" && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex min-w-0 flex-col", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { size: nameSize[size], weight: "medium", truncate: true, children: name }),
    variant === "full" && email && (emailIcon ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _chunkMEZZDBCOcjs.Caption, { className: "inline-flex min-w-0 items-center gap-1", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Icon, { icon: _lucidereact.Mail, size: "xs" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "truncate", children: email })
    ] }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Caption, { truncate: true, children: email }))
  ] })
] });






















































































































































exports.icons = icons; exports.AvatarStack = AvatarStack; exports.AvatarGroup = AvatarGroup; exports.frenchMonths = frenchMonths; exports.frenchWeekdays = frenchWeekdays; exports.frenchWeekdayInitials = frenchWeekdayInitials; exports.parseIsoDate = parseIsoDate; exports.toIsoDate = toIsoDate; exports.todayIso = todayIso; exports.addDays = addDays; exports.addMonths = addMonths; exports.startOfWeek = startOfWeek; exports.weekdayIndex = weekdayIndex; exports.startOfMonth = startOfMonth; exports.endOfMonth = endOfMonth; exports.monthWeeks = monthWeeks; exports.rangeDayCount = rangeDayCount; exports.minIso = minIso; exports.maxIso = maxIso; exports.isDateDisabled = isDateDisabled; exports.clampIso = clampIso; exports.formatFullDate = formatFullDate; exports.formatShortDate = formatShortDate; exports.formatMonthYear = formatMonthYear; exports.formatDateRange = formatDateRange; exports.formatDayCount = formatDayCount; exports.Calendar = Calendar; exports.Card = Card; exports.Checkbox = Checkbox; exports.IconButton = IconButton; exports.CloseIconButton = CloseIconButton; exports.MoreIconButton = MoreIconButton; exports.EditIconButton = EditIconButton; exports.DeleteIconButton = DeleteIconButton; exports.PreviousIconButton = PreviousIconButton; exports.NextIconButton = NextIconButton; exports.SearchIconButton = SearchIconButton; exports.NotificationsIconButton = NotificationsIconButton; exports.CopyField = CopyField; exports.DataState = DataState; exports.Skeleton = Skeleton; exports.DataTable = DataTable; exports.fieldDescriptionIds = fieldDescriptionIds; exports.Field = Field; exports.controlClass = controlClass; exports.controlStyle = controlStyle; exports.datePickerShortcuts = datePickerShortcuts; exports.DatePicker = DatePicker; exports.dateRangePresets = dateRangePresets; exports.DateRangePicker = DateRangePicker; exports.parseDateValue = parseDateValue; exports.formatRelative = formatRelative; exports.formatDateTime = formatDateTime; exports.DateTime = DateTime; exports.DescriptionList = DescriptionList; exports.Divider = Divider; exports.drawerWidths = drawerWidths; exports.Drawer = Drawer; exports.TextField = TextField; exports.EmailField = EmailField; exports.PasswordField = PasswordField; exports.NewPasswordField = NewPasswordField; exports.SearchField = SearchField; exports.PhoneField = PhoneField; exports.DateField = DateField; exports.TimeField = TimeField; exports.NumberField = NumberField; exports.NameField = NameField; exports.FieldPresets = FieldPresets; exports.FileField = FileField; exports.FilterSelect = FilterSelect; exports.FormActions = FormActions; exports.FormSection = FormSection; exports.ganttPercent = ganttPercent; exports.formatGanttDate = formatGanttDate; exports.ganttStates = ganttStates; exports.GanttBar = GanttBar; exports.GanttMilestone = GanttMilestone; exports.GanttToday = GanttToday; exports.Gantt = Gantt; exports.IconChip = IconChip; exports.StatusPill = StatusPill; exports.statuses = statuses; exports.StatusBadge = StatusBadge; exports.priorities = priorities; exports.PriorityPill = PriorityPill; exports.KanbanColumn = KanbanColumn; exports.LinkButton = LinkButton; exports.MetricCard = MetricCard; exports.MultiSelect = MultiSelect; exports.SegmentedControl = SegmentedControl; exports.notificationGroupLabels = notificationGroupLabels; exports.notificationGroup = notificationGroup; exports.groupNotifications = groupNotifications; exports.NotificationList = NotificationList; exports.onboardingSlides = onboardingSlides; exports.Onboarding = Onboarding; exports.OneTimeCodeField = OneTimeCodeField; exports.PageHeader = PageHeader; exports.PageHero = PageHero; exports.paginationSummary = paginationSummary; exports.Pagination = Pagination; exports.Panel = Panel; exports.PendingFeatureNotice = PendingFeatureNotice; exports.PROFILE_PHOTO_FORMAT_ERROR = PROFILE_PHOTO_FORMAT_ERROR; exports.PROFILE_PHOTO_SIZE_ERROR = PROFILE_PHOTO_SIZE_ERROR; exports.ProfilePhotoField = ProfilePhotoField; exports.ProgressMeter = ProgressMeter; exports.QrCode = QrCode; exports.RadioGroup = RadioGroup; exports.Rating = Rating; exports.RecoveryCodes = RecoveryCodes; exports.SelectTrigger = SelectTrigger; exports.SelectValue = SelectValue; exports.SelectContent = SelectContent; exports.SelectItem = SelectItem; exports.SelectLabel = SelectLabel; exports.SelectSeparator = SelectSeparator; exports.SelectGroup = SelectGroup; exports.SelectScrollUpButton = SelectScrollUpButton; exports.SelectScrollDownButton = SelectScrollDownButton; exports.SelectWithProvider = SelectWithProvider; exports.SelectField = SelectField; exports.parseSessionTimestamp = parseSessionTimestamp; exports.sessionState = sessionState; exports.nextSessionExpiryDelay = nextSessionExpiryDelay; exports.sessionStateLabels = sessionStateLabels; exports.sessionStateStatuses = sessionStateStatuses; exports.SessionList = SessionList; exports.describeUserAgent = describeUserAgent; exports.SessionDetails = SessionDetails; exports.SessionExpiredNotice = SessionExpiredNotice; exports.Switch = Switch; exports.SettingToggle = SettingToggle; exports.SettingToggleGroup = SettingToggleGroup; exports.Slider = Slider; exports.Spinner = Spinner; exports.tabsIds = tabsIds; exports.Tabs = Tabs; exports.Tag = Tag; exports.TagList = TagList; exports.TextArea = TextArea; exports.Toast = Toast; exports.TOAST_DEFAULT_DURATION = TOAST_DEFAULT_DURATION; exports.ToastProvider = ToastProvider; exports.useToast = useToast; exports.ToolTip = ToolTip; exports.UserIdentity = UserIdentity2;
//# sourceMappingURL=chunk-23VUU57D.cjs.map