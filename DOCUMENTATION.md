# AsciiTab V2: Technical Architecture & Specification 📄

## 1. Vision & Architecture

AsciiTab V2 implements the design philosophy: **"Less interface. More intention."**

Guided by user feedback and annotated design specifications, the startpage has evolved into a zero-bloat, keyboard-first developer startpage with two primary viewing experiences.

### Core Architectural Pillars
- **Zero-Dependency Vanilla Web Stack**: Pure HTML5, CSS3 Variables, and ES6+ JavaScript. No build step or heavy node runtime required.
- **Two Distinct Homepage Modes**:
  1. **Standard Mode**: ASCII hero artwork, digital clock, date, search bar, optional quick links, and shortcut hints.
  2. **ASCII Only Mode**: Pristine, distraction-free view displaying solely the ASCII artwork. Search interface is hidden until triggered by keyboard shortcut (`/`, `Ctrl+K`), animated into view, and dismissible with `ESC`.
- **Individual Element Visibility**: Every retained element (ASCII hero, search bar, clock, date, seconds, quick links, keyboard hints) has an independent toggle in Preferences. Hidden elements are cleanly removed from DOM flow (`display: none`), maintaining vertical balance without empty container gaps.
- **Zero Idle Background Overhead**: Completely eliminated all widget polling loops, audio visualizer canvas frames, and CPU/RAM mock cycles.
- **Multi-Stage Standards-Compliant Autofocus**: Native HTML `autofocus` with JavaScript render hooks across `DOMContentLoaded`, window `load`, `focus`, and `visibilitychange`.

---

## 2. Customer Feedback & Zen Browser Autofocus Analysis

### The Problem
A Zen Browser user reported that opening a new tab (<kbd>Ctrl</kbd> + <kbd>T</kbd>) did not automatically focus the central search input, requiring a mouse click before typing.

### Investigation & Root Cause
1. In Gecko-based browsers (Firefox and Zen Browser), browser-level tab chrome (the address bar / awesomebar) takes precedence upon new-tab creation if the browser window or tab bar is configured to focus the URL bar on new tabs.
2. In extension pages overriding `newtab` (`chrome_url_overrides.newtab`), browsers enforce user-activation policies where programmatic `.focus()` calls can be ignored if the tab chrome has grabbed native window focus.
3. In Mode 2 (ASCII Only Mode), autofocusing an invisible search input would break the minimalist immersion; focus must be dispatched only upon intentional keyboard trigger.

### V2 Implementation & Solution
1. **HTML Native Declaration**: Kept standard `autofocus` attribute on `<input id="cmd">`.
2. **Multi-Stage Execution Hooks**:
   - Immediate execution at script load.
   - `requestAnimationFrame` render tick.
   - 80ms timeout to catch the tab chrome handoff.
   - `window.addEventListener('focus')` and `visibilitychange` hooks so that when switching back to the tab, focus returns to the search input.
3. **Dedicated Trigger Shortcuts**:
   - In Mode 2, pressing `/` or `Ctrl+K` immediately displays the search container with an entrance transition and focuses the input.
   - In Standard Mode, pressing `/` or `Ctrl+K` from anywhere outside form inputs immediately brings focus to the search bar.
4. **Documented Limitations**:
   - If Zen Browser is configured to force focus into its native address bar on new tabs, no page-level JavaScript can override native browser chrome due to security sandboxing. Users can press `/` to instantly snap focus to the startpage input.

---

## 3. UI Redesign & Removal Audit

### Mandatory Removals (100% Eliminated):
- Left and right navigation sidebars (`#left-nav`, `#right-aside`).
- Weather widget and simulated temperature metrics.
- Timer & Pomodoro widgets.
- Media player and local audio file picker.
- Audio frequency visualizer canvas and animation loop.
- Simulated CPU / RAM system statistics.
- Homepage task list & scratchpad widgets.
- Multi-column dashboard grid.

### Retained & Polished in V2:
- **ASCII Hero**: Multiple built-in presets (`default`, `minimal`, `tux`, `earth`, `dragon`, `custom`) and live font size scaling.
- **Digital Clock & Date**: Configurable 12h/24h format, optional seconds, optional date.
- **Central Search Bar**: Catppuccin-themed input box with subtle focus ring glow, clear typography, and prefix hints.
- **Custom Search Commands**: Full management suite to view, add, edit, and delete custom prefix search commands (`!gh`, `!yt`, `!w`, `!wa`, `!r`, `!g`, `!ai`, `!maps`, `!mail`).
- **Compact Quick Links**: Optional single row of keyboard-accessible links.
- **Sectioned Preferences Modal**: Structured into Sections A through G.

---

## 4. Preferences Architecture (Sections A — G)

- **Section A — General**: Homepage Mode (`standard` vs `ascii-only`), Search trigger key configuration (`/`, `ctrl-k`, `space`).
- **Section B — Appearance & Theme**: Catppuccin flavours (`mocha`, `macchiato`, `frappe`, `latte`), Font size (`small`, `normal`, `large`), Interface density (`compact`, `normal`, `spaced`), Transitions (`on`, `off`).
- **Section C — Homepage Visibility**: Independent toggles for ASCII Hero, Search Bar (Standard Mode), Digital Clock, Calendar Date, Quick Links Row, Keyboard Help Bar.
- **Section D — Clock & Display**: 12-Hour vs. 24-Hour time format, Show seconds toggle.
- **Section E — Search Behavior**: Default search engine (Google / DuckDuckGo), Search suggestions toggle, Target (Current tab / New tab), Automatic search focus toggle.
- **Section F — Custom Search Commands**: Command list with prefix, description, URL template, with integrated Add and Edit controls.
- **Section G — Reset and Maintenance**: Export Config JSON, Import Config JSON, Restore Default Preferences (safely resets toggles without deleting commands), and Factory Reset.

---

## 5. Storage & Migration Safety

Data persistence is managed via `localStorage`:
- `settings`: Holds core preferences. Missing keys merge with `defaultSettings`.
- `customCommands`: Persisted list of prefix commands.
- `quickAccessItems`: Complete unified collection of folders and website shortcuts. Safely migrated from legacy `quickLinks` if not present.
- `quickLinks`: Kept for backward compatibility and optional row display.
- `customAscii`: Preserves user-created custom ASCII artwork.
- Note: Old task and note data in `localStorage` remain untouched so no user data is deleted.

---

## 6. Keyboard Navigation Reference

- **Search Activation**: <kbd>/</kbd> or <kbd>Ctrl</kbd> + <kbd>K</kbd>
- **Preferences / Settings**: <kbd>Ctrl</kbd> + <kbd>,</kbd> or <kbd>@s</kbd>
- **Help / Commands**: <kbd>?</kbd> or <kbd>@h</kbd>
- **Quick Access Commands**: <kbd>@q</kbd> (open/filter), <kbd>@f</kbd> (folders)
- **Dismiss / Close**: <kbd>ESC</kbd>
- **Suggestions & QA Navigation**: <kbd>↑</kbd> and <kbd>↓</kbd>
- **Execution**: <kbd>Enter</kbd>

---

## 7. Minimal Speed Dial & Quick Access Specification (V2)

### Core Model & Storage
- **Unified collection** shared across Standard Mode and ASCII Only Mode.
- Stored under `quickAccessItems` with stable IDs (`qa_<timestamp>_<rand>`).
- Schema:
  - `id`: Unique identifier.
  - `name`: Display name.
  - `type`: `'folder'` or `'website'`.
  - `url`: Destination URL (for website items).
  - `parentFolder`: Target folder ID (or `null` for top-level).
  - `customIcon`: Data URL string for custom icon (or `null`).
  - `order`: Sibling ordering index.
  - `onHomepage`: Boolean flag for the up to 5 visible slots.
  - `homepageOrder`: Explicit order index (0–4) for homepage slots.

### Three Display Styles (`quickAccessStyle` in Settings)
1. **Style A — Letter icons (`'letter'`)**:
   - Single compact tile (36×36px) containing the first letter derived from `getItemLetter(name)`.
   - No separate text labels or duplicate rows beneath the tiles.
   - Clean native browser tooltip on hover displaying item name.
2. **Style B — Custom icons (`'custom'`)**:
   - Users can upload local images (PNG, JPEG, WebP, SVG, ICO).
   - Offscreen canvas normalizes images to 64×64 PNG data URLs (~2–3KB) to prevent storage quota overflow.
   - Displayed inside the compact tile dimensions with `object-fit: contain`.
   - Automatic fallback to first-letter icon if missing or invalid.
3. **Style C — Name only (`'name'`)**:
   - Minimal text shortcut links without tiles or card borders.
   - Styled with Catppuccin theme variables and subtle hover transitions.

### Homepage Hierarchy & Minimalism
- **Standard Mode Order**:
  1. ASCII hero artwork.
  2. Clock and date (configured via preferences).
  3. Main search bar.
  4. Minimal Quick Access section (maximum 5 items; "More" button rendered only when overflow items exist; no duplicate name row).
  5. Subtle keyboard help bar (`opacity: 0.6`, subtle hover/focus transition to `0.95`).
- **ASCII Only Mode**: Strictly artwork-only on initial load. Accessible via `@q` (Quick Access), `@q <query>` (filter), `@q more` (overflow items), and `@f` (browse folders) inside the floating search popup.

### Settings Management
- Dedicated section in `settings.html`:
  - Quick Access Display Style selector (`Letter icons`, `Custom icons`, `Name only`).
  - Visual status badge (`X / 5 Slots Used`).
  - Hierarchical listing (folders with indented shortcuts and custom icon preview).
  - Reordering (Move Up / Down).
  - Homepage pin / unpin controls with 5-slot constraint enforcement.
  - Custom icon upload, live preview, canvas resizing, and removal buttons.
  - Safe folder deletion with confirmation.
  - Full backup & export/import integration.
