# AsciiTab V2 — Less Interface. More Intention.

A keyboard-first browser startpage engineered for developers, featuring Catppuccin theming, ASCII aesthetics, dual homepage modes, instant floating search, dedicated settings, and zero bloat.

![Theme Mocha](https://img.shields.io/badge/theme-Mocha-cba6f7?logoColor=cdd6f4&style=flat)
![Theme Macchiato](https://img.shields.io/badge/theme-Macchiato-c6a0f6?logoColor=cad3f5&style=flat)
![Theme Frappé](https://img.shields.io/badge/theme-Frappe-ca9ee6?logoColor=c6d3ef&style=flat)
![Theme Latte](https://img.shields.io/badge/theme-Latte-8839ef?logoColor=4c4f69&style=flat)
![Version](https://img.shields.io/badge/version-4.1.0-green?style=flat)
![Manifest V3](https://img.shields.io/badge/manifest-v3-blue?style=flat)
![Target](https://img.shields.io/badge/browsers-Firefox%20%7C%20Zen-orange?style=flat)

---

## ⚡ What's New in V2

- **ASCII Only Mode (Mode 2)**: A true distraction-free experience. When opening a new tab in ASCII Only Mode, **strictly only the ASCII artwork** appears on the Catppuccin background. No search bar, clock, date, quick links, hints, or buttons are rendered on the initial screen.
- **Floating Search Popup**: In ASCII Only Mode (or via keyboard shortcut anywhere), pressing <kbd>Ctrl</kbd> + <kbd>K</kbd> (or <kbd>/</kbd>) reveals a clean, floating search modal centered with automatic focus. Pressing <kbd>ESC</kbd> cleanly dismisses the popup and restores the pristine screen.
- **Minimal Quick Access & Speed Dial**:
  - **Single Item Rendering**: Zero duplicate labels. The redundant website name row and card wrappers have been removed for an ultra-clean, minimal aesthetic.
  - **Three Configurable Display Styles**:
    - **Style A — Letter icons**: Compact rounded-square tiles with the first letter derived from item name; clean native tooltip on hover.
    - **Style B — Custom icons**: Assign custom image icons (PNG, JPEG, WebP, SVG, ICO) with automated canvas normalization, instant local offline storage, and automatic fallback to letter icons if missing.
    - **Style C — Name only**: Minimal text shortcuts without square tiles or borders.
  - **Standard Mode**: Displays up to 5 visible Quick Access slots beneath the search bar. The "More" button appears strictly when additional items exist. Folders open into an in-place contents view.
  - **Subtle Keyboard Help Bar**: Footer shortcut hints styled with `opacity: 0.6` using Catppuccin theme variables, fading into focus on hover/keyboard navigation.
  - **ASCII Only Mode**: Strictly artwork-only on initial load. Accessible via commands `@q` (Quick Access), `@q <query>` (filter), `@q more` (overflow items), and `@f` (browse folders) inside the floating search popup with arrow-key and Enter navigation.
  - **Full Settings Management**: Add, edit, delete, reorder, upload custom icons, assign items to folders, and choose which 5 appear directly on the homepage.
- **Dedicated Settings Page (`settings.html`)**: Rebuilt preferences into a separate, full-page browser settings interface accessible via <kbd>Ctrl</kbd> + <kbd>,</kbd>, `@s`, browser Add-ons options (`options_ui`), or startpage links:
  - **General**: Default homepage mode and search trigger shortcut.
  - **Appearance**: Catppuccin flavours (`Mocha`, `Macchiato`, `Frappé`, `Latte`), font scaling, density, and animation settings.
  - **Homepage**: Independent visibility toggles for ASCII artwork, search bar, clock, date, seconds, quick links, and shortcut hints.
  - **Search**: Search engines (Google / DuckDuckGo), suggestions toggle, tab destination, and autofocus controls.
  - **Shortcuts**: Detailed shortcut cheat sheet with browser conflict notes.
  - **Custom Commands**: Full manager to view, add, edit, and delete prefix commands (`!gh`, `!yt`, `!r`, `!g`, `!ai`, etc.).
  - **Quick Access**: Select display style (Letter, Custom, Name), toggle optional labels under tiles, upload/remove custom icons, manage folders and websites, and configure up to 5 homepage slots.
  - **Quick Links**: Manage legacy/optional quick links row.
  - **ASCII Hub**: Choose from built-in ASCII hero presets or write and preview custom ASCII artwork.
  - **Backup & Maintenance**: Export/Import JSON configs, default preferences reset, and factory reset.
  - **About**: Version information (`4.1.0`), description, and repository links.
- **Zero Idle Background Overhead**: Completely eliminated all legacy sidebar widgets, CPU/RAM simulators, audio visualizers, and timers.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action | Context |
|:---|:---|:---|
| <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>/</kbd> | Open floating search popup / Focus central search | Mode 2 / Global |
| <kbd>ESC</kbd> | Dismiss search popup, suggestions, or panels | Popup / Search |
| <kbd>Ctrl</kbd> + <kbd>,</kbd> or <kbd>@s</kbd> | Open dedicated Preferences page (`settings.html`) | Global |
| <kbd>?</kbd> or <kbd>@h</kbd> | Open Keyboard & Search Commands help reference | Standard Mode |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Navigate query suggestions or Quick Access results | Search / Popup active |
| <kbd>Enter</kbd> | Execute search query, open shortcut, or run command | Search / Popup active |

---

## 🔍 Commands

### System Commands (`@`)
- `@q` or `@quick` / `@qa` — Open Quick Access popup (or `@q <query>` to filter, `@q more` for overflow items)
- `@f` or `@folders` / `@folder` — Browse or filter saved folders in popup
- `@h` or `@help` — Open Keyboard & Command Reference modal
- `@s` or `@settings` / `@conf` / `@config` — Open dedicated Preferences page
- `@ae` or `@ascii` / `@edit` / `@art` — Open ASCII Hero Editor & Presets
- `@theme <mocha|macchiato|frappe|latte|dark|light>` — Switch Catppuccin theme (or omit argument to cycle)
- `@mode <standard|ascii-only>` — Switch homepage mode (or omit argument to toggle)
- `@c` or `@clear` — Clear search input
- `@r` or `@reload` — Reload the startpage
- `@reset` — Restore default preferences

### Built-in Search Prefixes (`!`)
- `!gh <query>` — Search GitHub repositories
- `!yt <query>` — Search YouTube videos
- `!r <subreddit>` — Open Reddit subreddit
- `!g <query>` — Search Google
- `!ai <prompt>` — Prompt ChatGPT
- `!w <topic>` — Search Wikipedia
- `!wa <expression>` — Query Wolfram Alpha
- `!maps <location>` — Search Google Maps
- `!mail <query>` — Search Gmail

*(You can add, edit, or remove custom search commands in the dedicated Preferences page).*

---

## 🎯 Zen Browser & Firefox Setup & Browser Shortcut Notes

### Using as a Firefox / Zen Browser Extension (Unpacked)
1. Open Zen Browser or Firefox.
2. Navigate to `about:debugging#/runtime/this-firefox`.
3. Click **"Load Temporary Add-on..."**.
4. Select [manifest.json](file:///c:/Users/notsi/Documents/Startpage/manifest.json) from this folder.
5. Press <kbd>Ctrl</kbd> + <kbd>T</kbd> to open a new tab.

### Browser Shortcut Compatibility Note
In Firefox and Zen Browser:
- Native `Ctrl + K` is commonly reserved by the browser to focus the awesomebar web search.
- When on the startpage document, AsciiTab captures <kbd>Ctrl</kbd> + <kbd>K</kbd> to open the floating popup. If your browser window grabs <kbd>Ctrl</kbd> + <kbd>K</kbd> at the window chrome level, **AsciiTab also natively supports <kbd>/</kbd> (slash) or <kbd>Space</kbd>**, which immediately opens the floating search popup and focuses the input.

---

## 📁 Repository Structure

```
├── manifest.json         # Firefox & Zen Manifest V3 configuration with options_ui
├── index.html            # Minimalist dual-mode startpage entry point
├── style.css             # Catppuccin design system, Mode 2 styling, and floating popup
├── script.js             # Core search, popup engine, suggestions, and cross-tab sync
├── settings.html         # Dedicated full-page preferences interface
├── settings.css          # Catppuccin styling for preferences page
├── settings.js           # Settings manager, storage persistence, and command suite
├── icons/                # Extension icon assets (16px, 48px, 128px)
├── AsciiTab.png          # Extension icon
├── README.md             # Project documentation
├── DOCUMENTATION.md      # Technical architecture documentation
├── PRIVACY_POLICY.md     # Extension privacy policy
├── REVIEWERS.md          # Notes for browser add-on reviewers
└── LICENSE               # MPL-2.0 license
```

---

## 🛡️ Privacy & Performance

- **100% Local**: No external telemetry, trackers, or user tracking.
- **Minimal Permissions**: Requests only `storage` and `https://suggestqueries.google.com/*` (for optional search suggestions) in `manifest.json`.
- **Zero Idle Background Overhead**: No polling loops, timers, or background canvas renders.
- **Offline First**: All user preferences, links, custom commands, and custom ASCII artwork remain stored in your local browser profile.

---

## License

[MPL-2.0](./LICENSE)
