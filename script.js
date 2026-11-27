// --- ASCIITAB V2: SCRIPT CORE ---

// Default Configuration
const defaultSettings = {
    mode: 'standard', // 'standard' | 'ascii-only'
    searchTrigger: 'ctrl-k', // 'ctrl-k' | '/' | 'space'
    theme: 'mocha',
    font: 'normal',
    density: 'normal',
    ascii: true,
    asciiSize: 8,
    animations: 'on',
    showSearchBar: true,
    clock24h: true,
    clockSeconds: false,
    clockDate: true,
    showClock: true,
    showHelpBar: true,
    quickAccessStyle: 'letter', // 'letter' | 'custom' | 'name'
    showQuickAccessLabels: false, // show name label under letter/custom tiles
    engine: 'google',
    newtab: false,
    suggestions: true,
    autofocus: true,
    enableCommands: true
};

const defaultQuickLinks = [
    { title: "GitHub", url: "https://github.com" },
    { title: "YouTube", url: "https://youtube.com" },
    { title: "ChatGPT", url: "https://chatgpt.com" },
    { title: "Reddit", url: "https://reddit.com" },
    { title: "Gmail", url: "https://mail.google.com" }
];

const defaultCustomCommands = [
    { cmd: "!gh", desc: "GitHub Search", url: "https://github.com/search?q=" },
    { cmd: "!yt", desc: "YouTube Search", url: "https://youtube.com/results?search_query=" },
    { cmd: "!r", desc: "Reddit Subreddit", url: "https://reddit.com/r/" },
    { cmd: "!g", desc: "Google Search", url: "https://google.com/search?q=" },
    { cmd: "!ai", desc: "ChatGPT", url: "https://chatgpt.com/?q=" },
    { cmd: "!w", desc: "Wikipedia", url: "https://en.wikipedia.org/wiki/" },
    { cmd: "!wa", desc: "Wolfram Alpha", url: "https://www.wolframalpha.com/input/?i=" },
    { cmd: "!maps", desc: "Google Maps", url: "https://www.google.com/maps/search/" },
    { cmd: "!mail", desc: "Gmail Search", url: "https://mail.google.com/mail/u/0/#search/" }
];

const baseSystemCommands = [
    { cmd: "@ae", desc: "Open ASCII Hero Editor modal" },
    { cmd: "@ascii", desc: "Open ASCII Hero Editor modal" },
    { cmd: "@h", desc: "Show command and keyboard help modal" },
    { cmd: "@help", desc: "Show command and keyboard help modal" },
    { cmd: "@s", desc: "Open dedicated Settings page" },
    { cmd: "@settings", desc: "Open dedicated Settings page" },
    { cmd: "@theme", desc: "Switch theme: mocha, macchiato, frappe, latte (or cycle)" },
    { cmd: "@mode", desc: "Switch mode: standard or ascii-only (or toggle)" },
    { cmd: "@q", desc: "Open Quick Access (folders & websites)" },
    { cmd: "@quick", desc: "Open Quick Access (folders & websites)" },
    { cmd: "@f", desc: "Browse/filter Quick Access folders" },
    { cmd: "@folders", desc: "Browse/filter Quick Access folders" },
    { cmd: "@c", desc: "Clear search input" },
    { cmd: "@clear", desc: "Clear search input" },
    { cmd: "@r", desc: "Reload page" },
    { cmd: "@reload", desc: "Reload page" },
    { cmd: "@reset", desc: "Restore default preferences" }
];

const asciiPresets = {
    default: `  /$$$$$$                      /$$ /$$ /$$$$$$$$        /$$      
 /$$__  $$                    |__/|__/|__  $$__/       | $$      
| $$  \\ $$  /$$$$$$$  /$$$$$$$ /$$ /$$   | $$  /$$$$$$ | $$$$$$$ 
| $$$$$$$$ /$$_____/ /$$_____/| $$| $$   | $$ |____  $$| $$__  $$
| $$__  $$|  $$$$$$ | $$      | $$| $$   | $$  /$$$$$$$| $$  \\ $$
| $$  | $$ \\____  $$| $$      | $$| $$   | $$ /$$__  $$| $$  | $$
| $$  | $$ /$$$$$$$/|  $$$$$$$| $$| $$   | $$|  $$$$$$$| $$$$$$$/
|__/  |__/|_______/  \\_______/|__/|__/   |__/ \\_______/|_______/`,
    minimal: `                    |
____________    __ -+-  ____________
\\_____     /   /_ \\ |   \\     _____/
 \\_____    \\____/  \\____/    _____/
  \\_____                    _____/
     \\___________  ___________/
               /____\\`,
    tux: `         _nnnn_
        dGGGGMMb
       @p~qp~~qMb
       M|@||@) M|
       @,----.JM|
      JS^\\__/  qKL
     dZP        qKRb
    dZP          qKKb
   fZP            SMMb
   HZM            MMMM
   FqM            MMMM
 __| ".        |\\dS"qML
 |    \`.       | \`' \\Zq
_)      \\.___.,|     .'
\\____   )MMMMMP|   .'
     \`-'       \`--' hjm`,
    earth: `              _v->#H#P? "':o<>\\_
          .,dP\` \`''  "'-o.+H6&MMMHo_
        oHMH9'         \`?&bHMHMMMMMMHo.
      oMP"' '           ooMP*#&HMMMMMMM?.
    ,M*          -     \`*MSdob//\`^&##MMMH\\
   d*'                .,MMMMMMH#o>#ooMMMMMb
  HM-                :HMMMMMMMMMMMMMMM&HM[R\\
 d"Z\\.               9MMMMMMMMMMMMMMMMM[HMM|:
-H    -              MMMMMMMMMMMMMMMMMMMbMP' :
:??Mb#               \`9MMMMMMMMMMMMMMMMMMH#! .
: MMMMH#,              "*""""\`#HMMMMMMMMMMH  -
||MMMMMM6\\.                    {MMMMMMMMMH'  :
:|MMMMMMMMMMHo                 \`9MMMMMMMM'   .
. HMMMMMMMMMMP'                 !MMMMMMMM    \`
- \`#MMMMMMMMM                   HMMMMMMM*,/  :
 :  ?MMMMMMMF                   HMMMMMM',P' :
  .  HMMMMR'                    {MMMMP' ^' -
   : \`HMMMT                     iMMH'     .'
    -.\`HMH                               .
      -:*H                            . '
        -\`\\,,    .                  .-
          ' .  _                 .- \`
              '\`~\\.__,obb#q==~'''`,
    dragon: `$$$$$$$$$$$$$$$$""$o$o$o$o$o$oo$$""$$$$$$$$$$$$$$$
$$$$$$$$$$$$""o$$$$$$$$$$"$"$$$$$$$o$"$$$$$$$$$$$$
$$$$$$$$"$o$$$$""$oo $ ""      """$$$oo"$$$$$$$$$
$$$$$$$"o$$$$"   ""o  $oo o o       ""$$$o"$$$$$$$
$$$$$"o$$$"       oo$$$$$$$$$$o        "$$$o"$$$$$
$$$$"o$$$  $  o$$$$$$$$$$$$$$"$$oo       "$$$ $$$$
$$$"$$$"   "$$$$$$$$$$$$$$$$o$o$$$"        $$$o$$$
$$ $$$    o$$$$$$$$$$$$$$$$$$$$$$$$o o   o  "$$o"$
$"$$$"    o$$$$$$$$$"$$$$$$"" "$$$$$$"$$$$$  $$$"$
$o$$"    o$$$$$$$$$$o""$$$""""ooo"$$$$$$$$"   $$$"
$o$$"    o$$$$$$$$$$            ""oo"$"$o""   $$$o
o$$$     o$$$$$$$$$$                """""$    o$$o
o$$$    o$$$$$$$$$$$$o                   "o "oo$$o
o$$$  oo$$$$$$$$$$$$$$$$ooooooo$$$$$oo    $"$ "$$o
o$$$"  ""  $$$$$$$$$$$$$$$$$$$$$$$$$$$$o    " $$$
$ $$$       "$$$$$$$$$$$$$$$$$$$$$$$$$$$o    o$$"$
$$"$$o       "$$$$$$$$$$$$$$$$$$$$$$$$$$$o   $$$o$
$$o$$$o       $$""$$$$$$$$$$$$$$$$$$$$$$$o  $$$ $$
$$$o"$$o    "$""  "$""$$$$$$$$$$$$$$$$$$$oo$$$"$$$
$$$$o"$$$o        "     $$$$$$$$$$$$$$$$$o$$"o$$$$
$$$$$$o"$$$o         oo$$$$$$$$$$$$$$$$$$$$"o$$$$$
$$$$$$$$o"$$$$ooooo$$$$$$$$$$$$$$$$$$$$$$"o$$$$$$$
$$$$$$$$$$o""$$$$$$$$$$$$$$$$$$$$$$$$$"oo$$$$$$$$$
$$$$$$$$$$$$$o$""$$$$$$$$$$$$$$$$$""oo$$$$$$$$$$$$
$$$$$$$$$$$$$$$$$o$o$"$"$"$"$oo$o$$$$$$$$$$$$$$$$`,
    custom: `  /\\_/\\  
 ( o.o ) 
  > ^ <  AsciiTab V2`
};

// Safe storage utilities
function getSafeStorage(key, fallback) {
    try {
        const item = localStorage.getItem(key);
        if (!item || item === "undefined" || item === "null") return fallback;
        return JSON.parse(item);
    } catch (e) {
        console.warn(`[AsciiTab] Error reading localStorage [${key}]`, e);
        return fallback;
    }
}

function setSafeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error(`[AsciiTab] Error writing localStorage [${key}]`, e);
    }
}

// Migrate settings/links
function initializeState() {
    let saved = getSafeStorage('settings', {});
    let settings = Object.assign({}, defaultSettings, saved);
    if (typeof settings.enableCommands === 'undefined') {
        settings.enableCommands = true;
    }

    let quickLinks = getSafeStorage('quickLinks', null);
    if (!quickLinks || !Array.isArray(quickLinks) || quickLinks.length === 0) {
        const oldLinks = getSafeStorage('links', null);
        if (Array.isArray(oldLinks) && oldLinks.length > 0 && oldLinks[0].links) {
            quickLinks = [];
            oldLinks.forEach(cat => {
                if (Array.isArray(cat.links)) {
                    cat.links.forEach(l => {
                        if (quickLinks.length < 8) quickLinks.push({ title: l.name, url: l.url });
                    });
                }
            });
        }
        if (!quickLinks || quickLinks.length === 0) {
            quickLinks = defaultQuickLinks;
        }
        setSafeStorage('quickLinks', quickLinks);
    }

    let customCmds = getSafeStorage('customCommands', defaultCustomCommands);
    if (!Array.isArray(customCmds) || customCmds.length === 0) {
        customCmds = defaultCustomCommands;
        setSafeStorage('customCommands', customCmds);
    }

    // Quick Access Items — migrate from quickLinks if no QA data exists
    let qaItems = getSafeStorage('quickAccessItems', null);
    if (!qaItems || !Array.isArray(qaItems)) {
        // Migrate existing quickLinks into Quick Access website items
        qaItems = [];
        if (Array.isArray(quickLinks) && quickLinks.length > 0) {
            quickLinks.forEach((link, idx) => {
                qaItems.push({
                    id: generateQAId(),
                    name: link.title || 'Untitled',
                    type: 'website',
                    url: link.url || '',
                    parentFolder: null,
                    order: idx,
                    onHomepage: idx < 5, // first 5 go to homepage
                    homepageOrder: idx < 5 ? idx : -1
                });
            });
        }
        setSafeStorage('quickAccessItems', qaItems);
    }
    // Ensure all items have required fields (backward compat)
    qaItems = qaItems.map((item, idx) => ({
        id: item.id || generateQAId(),
        name: item.name || 'Untitled',
        type: item.type || 'website',
        url: item.url || '',
        parentFolder: item.parentFolder || null,
        order: typeof item.order === 'number' ? item.order : idx,
        onHomepage: typeof item.onHomepage === 'boolean' ? item.onHomepage : false,
        homepageOrder: typeof item.homepageOrder === 'number' ? item.homepageOrder : -1,
        customIcon: item.customIcon || null
    }));

    return { settings, quickLinks, customCmds, qaItems };
}

// Generate unique IDs for Quick Access items
function generateQAId() {
    return 'qa_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 6);
}

// Get the first letter for display
function getItemLetter(name) {
    if (!name || typeof name !== 'string') return '?';
    const trimmed = name.trim();
    if (trimmed.length === 0) return '?';
    return trimmed.charAt(0).toUpperCase();
}

let { settings: currentSettings, quickLinks: currentQuickLinks, customCmds: currentCustomCommands, qaItems: currentQAItems } = initializeState();
let selectedSuggestionIndex = -1;
let suggestionFetchController = null;
let isPopupSearchActive = false;

// DOM Elements
const cmdInput = document.getElementById('cmd');
const popupCmdInput = document.getElementById('popup-cmd');
const searchContainer = document.getElementById('search-container');
const suggestionsBox = document.getElementById('suggestions');
const popupSuggestionsBox = document.getElementById('popup-suggestions');
const searchPopupBackdrop = document.getElementById('search-popup-backdrop');
const clockDisplay = document.getElementById('clock');
const dateDisplay = document.getElementById('date');
const datetimeContainer = document.getElementById('datetime-container');
const asciiArtDisplay = document.getElementById('ascii-art');
const quickLinksNav = document.getElementById('quick-links');
const footerHints = document.getElementById('footer-hints');
const backdrop = document.getElementById('backdrop');

// --- AUTOFOCUS ENGINE ---
// Only focus search input in Standard Mode when search bar is enabled and autofocus is on
function enforceFocus() {
    if (currentSettings.mode === 'ascii-only') {
        // Mode 2 must NEVER focus any search input on load
        return;
    }

    if (!cmdInput || currentSettings.autofocus === false || !currentSettings.showSearchBar) return;
    if (isModalOpen() || isPopupSearchActive) return;

    cmdInput.focus();

    requestAnimationFrame(() => {
        if (document.activeElement !== cmdInput && !isModalOpen() && !isPopupSearchActive && currentSettings.mode !== 'ascii-only') {
            cmdInput.focus();
        }
    });

    setTimeout(() => {
        if (document.activeElement !== cmdInput && !isModalOpen() && !isPopupSearchActive && currentSettings.mode !== 'ascii-only') {
            cmdInput.focus();
        }
    }, 80);
}

function isModalOpen() {
    return Boolean(document.querySelector('.modal[style*="display: block"]'));
}

// Trigger initial focus only if in standard mode
if (currentSettings.mode === 'standard') {
    enforceFocus();
}

// --- FLOATING SEARCH POPUP CONTROLS ---
function openSearchPopup() {
    if (!searchPopupBackdrop || !popupCmdInput) return;
    isPopupSearchActive = true;
    searchPopupBackdrop.classList.add('is-active');
    popupCmdInput.value = '';
    closeSuggestions();
    
    // Immediate and next-tick focus
    popupCmdInput.focus();
    requestAnimationFrame(() => {
        popupCmdInput.focus();
    });
    setTimeout(() => {
        popupCmdInput.focus();
    }, 40);
}

function closeSearchPopup() {
    if (!searchPopupBackdrop) return;
    isPopupSearchActive = false;
    searchPopupBackdrop.classList.remove('is-active');
    closeSuggestions();
    closeQAPopup();
    if (popupCmdInput) {
        popupCmdInput.value = '';
        popupCmdInput.blur();
    }
}

// Open Dedicated Settings Page
function openSettingsPage() {
    try {
        if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getURL) {
            window.location.href = chrome.runtime.getURL('settings.html');
            return;
        }
    } catch (e) {}
    window.location.href = 'settings.html';
}

// --- SEARCH & ENGINES ---
function getSearchEngines() {
    return {
        google: "https://google.com/search?q=",
        duckduckgo: "https://duckduckgo.com/?q=",
        bing: "https://www.bing.com/search?q=",
        brave: "https://search.brave.com/search?q="
    };
}

function executeSearch(query) {
    if (!query) return;
    const engines = getSearchEngines();
    const baseUrl = engines[currentSettings.engine] || engines.google;
    openDestination(baseUrl + encodeURIComponent(query));
}

function openDestination(url) {
    if (currentSettings.newtab) {
        window.open(url, '_blank');
    } else {
        window.location.href = url;
    }
}

// --- COMMAND PARSING ---
function handleCommandSubmit(rawInput, isFromPopup = false) {
    const input = (rawInput || '').trim();
    if (!input) return;

    const parts = input.split(/\s+/);
    const trigger = parts[0].toLowerCase();
    const query = parts.slice(1).join(" ");

    // System commands (@) ALWAYS execute
    if (trigger === "@h" || trigger === "@help") {
        if (isFromPopup) closeSearchPopup();
        openHelpModal();
        clearInputs();
        return;
    }
    if (trigger === "@s" || trigger === "@settings" || trigger === "@conf" || trigger === "@config") {
        if (isFromPopup) closeSearchPopup();
        openSettingsPage();
        clearInputs();
        return;
    }
    if (trigger === "@ae" || trigger === "@ascii" || trigger === "@edit" || trigger === "@art") {
        if (isFromPopup) closeSearchPopup();
        openAsciiModal();
        clearInputs();
        return;
    }
    if (trigger === "@c" || trigger === "@clear") {
        clearInputs();
        closeSuggestions();
        if (isFromPopup) closeSearchPopup();
        return;
    }
    if (trigger === "@r" || trigger === "@reload") {
        clearInputs();
        if (isFromPopup) closeSearchPopup();
        window.location.reload();
        return;
    }
    if (trigger === "@q" || trigger === "@quick" || trigger === "@qa") {
        if (!isFromPopup) {
            openSearchPopup();
        }
        if (popupCmdInput) {
            popupCmdInput.value = query ? `@q ${query}` : '@q';
        }
        openQAPopup(query, false);
        return;
    }
    if (trigger === "@f" || trigger === "@folders" || trigger === "@folder") {
        if (!isFromPopup) {
            openSearchPopup();
        }
        if (popupCmdInput) {
            popupCmdInput.value = query ? `@f ${query}` : '@f';
        }
        openQAPopup(query, true);
        return;
    }
    if (trigger === "@mode") {
        const requested = query.toLowerCase().trim();
        if (requested === 'standard' || requested === 'ascii-only') {
            currentSettings.mode = requested;
        } else {
            // Toggle between modes
            currentSettings.mode = currentSettings.mode === 'standard' ? 'ascii-only' : 'standard';
        }
        saveAndApplySettings();
        clearInputs();
        if (isFromPopup) closeSearchPopup();
        return;
    }
    if (trigger === "@theme") {
        const allowed = ['mocha', 'macchiato', 'frappe', 'latte'];
        const requested = query.toLowerCase().trim();
        if (allowed.includes(requested)) {
            currentSettings.theme = requested;
        } else if (requested === 'dark') {
            currentSettings.theme = 'mocha';
        } else if (requested === 'light') {
            currentSettings.theme = 'latte';
        } else {
            // Cycle through themes
            const currIdx = allowed.indexOf(currentSettings.theme);
            const nextIdx = (currIdx + 1) % allowed.length;
            currentSettings.theme = allowed[nextIdx];
        }
        saveAndApplySettings();
        clearInputs();
        if (isFromPopup) closeSearchPopup();
        return;
    }
    if (trigger === "@reset") {
        if (confirm("Restore default preferences? (Commands and links will be kept)")) {
            currentSettings = Object.assign({}, defaultSettings);
            saveAndApplySettings();
            clearInputs();
            if (isFromPopup) closeSearchPopup();
        }
        return;
    }

    // Unrecognized system command (@) -> open help reference instead of searching Google
    if (trigger.startsWith('@')) {
        if (isFromPopup) closeSearchPopup();
        clearInputs();
        openHelpModal();
        return;
    }

    // Custom search commands (!)
    if (currentSettings.enableCommands !== false && Array.isArray(currentCustomCommands)) {
        const custom = currentCustomCommands.find(c => c && c.cmd && c.cmd.toLowerCase() === trigger);
        if (custom && custom.url) {
            if (isFromPopup) closeSearchPopup();
            clearInputs();
            if (query) {
                openDestination(custom.url + encodeURIComponent(query));
            } else {
                openDestination(custom.url.split('?')[0]);
            }
            return;
        }
    }

    // Default: Web Search
    if (isFromPopup) closeSearchPopup();
    clearInputs();
    executeSearch(input);
}

function clearInputs() {
    if (cmdInput) cmdInput.value = '';
    if (popupCmdInput) popupCmdInput.value = '';
}

// --- SUGGESTIONS ---
let suggestionDebounceTimer = null;
let currentJsonpScript = null;

function getActiveTargetBox() {
    if (isPopupSearchActive && popupSuggestionsBox) {
        return { box: popupSuggestionsBox, input: popupCmdInput };
    }
    return { box: suggestionsBox, input: cmdInput };
}

function fetchGoogleSuggestions(query) {
    if (!currentSettings.suggestions || query.length < 2) {
        closeSuggestions();
        return;
    }

    clearTimeout(suggestionDebounceTimer);
    suggestionDebounceTimer = setTimeout(() => {
        if (suggestionFetchController) {
            suggestionFetchController.abort();
        }
        suggestionFetchController = new AbortController();

        fetch(`https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(query)}`, {
            signal: suggestionFetchController.signal
        })
        .then(res => {
            if (!res.ok) throw new Error("Fetch error: " + res.status);
            return res.json();
        })
        .then(data => {
            const results = data[1] || [];
            renderSuggestions(results.slice(0, 5).map(item => ({ text: item, value: item })));
        })
        .catch(err => {
            if (err.name === 'AbortError') return;
            // Cleanly close suggestions on network failure, never violate MV3 CSP
            closeSuggestions();
        });
    }, 150);
}

function renderSuggestions(items) {
    const { box, input } = getActiveTargetBox();
    if (!box || !items || items.length === 0) {
        closeSuggestions();
        return;
    }

    box.innerHTML = '';
    items.forEach((item) => {
        const div = document.createElement('div');
        div.className = 'suggestion';
        div.setAttribute('role', 'option');
        div.dataset.value = item.value;

        const labelSpan = document.createElement('span');
        labelSpan.textContent = item.text;
        div.appendChild(labelSpan);

        if (item.desc) {
            const descSpan = document.createElement('span');
            descSpan.className = 'sugg-desc';
            descSpan.textContent = item.desc;
            div.appendChild(descSpan);
        }

        div.addEventListener('click', () => {
            const val = item.value;
            const isPopup = Boolean(isPopupSearchActive && popupSuggestionsBox);
            if (val.startsWith('!')) {
                input.value = val + " ";
                input.focus();
                closeSuggestions();
            } else if (val.startsWith('@')) {
                closeSuggestions();
                handleCommandSubmit(val, isPopup);
            } else {
                input.value = val;
                closeSuggestions();
                executeSearch(val);
            }
        });

        box.appendChild(div);
    });

    box.style.display = 'block';
    selectedSuggestionIndex = -1;
}

function closeSuggestions() {
    if (suggestionsBox) {
        suggestionsBox.style.display = 'none';
        suggestionsBox.innerHTML = '';
    }
    if (popupSuggestionsBox) {
        popupSuggestionsBox.style.display = 'none';
        popupSuggestionsBox.innerHTML = '';
    }
    selectedSuggestionIndex = -1;
}

function updateSuggestionSelection(elements) {
    elements.forEach((el, idx) => {
        el.classList.toggle('selected', idx === selectedSuggestionIndex);
    });
}

// --- CLOCK & DATE ---
function updateClock() {
    if (currentSettings.mode === 'ascii-only') return;

    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = currentSettings.clockSeconds ? ":" + now.getSeconds().toString().padStart(2, '0') : "";

    let timeText = "";
    if (currentSettings.clock24h) {
        timeText = `${hours.toString().padStart(2, '0')}:${minutes}${seconds}`;
    } else {
        const ampm = hours >= 12 ? ' PM' : ' AM';
        hours = hours % 12 || 12;
        timeText = `${hours.toString().padStart(2, '0')}:${minutes}${seconds}${ampm}`;
    }

    if (clockDisplay) clockDisplay.textContent = timeText;

    if (dateDisplay) {
        if (currentSettings.clockDate) {
            const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
            dateDisplay.textContent = now.toLocaleDateString(undefined, options);
            dateDisplay.style.display = 'block';
        } else {
            dateDisplay.style.display = 'none';
        }
    }
}

// --- ASCII HERO RENDERING ---
function renderAsciiHero() {
    if (!asciiArtDisplay) return;

    // In ASCII Only Mode, hero is strictly displayed
    if (currentSettings.mode === 'ascii-only') {
        asciiArtDisplay.style.display = 'block';
        const customArt = localStorage.getItem('customAscii');
        asciiArtDisplay.textContent = customArt || asciiPresets.default;
        return;
    }

    // Standard Mode toggle
    if (!currentSettings.ascii) {
        asciiArtDisplay.style.display = 'none';
        return;
    }

    asciiArtDisplay.style.display = 'block';
    const customArt = localStorage.getItem('customAscii');
    asciiArtDisplay.textContent = customArt || asciiPresets.default;
}

// --- QUICK LINKS RENDERING ---
function renderQuickLinks() {
    if (!quickLinksNav) return;
    if (currentSettings.mode === 'ascii-only' || !currentSettings.showQuickLinks || !currentQuickLinks || currentQuickLinks.length === 0) {
        quickLinksNav.style.display = 'none';
        return;
    }

    quickLinksNav.innerHTML = '';
    currentQuickLinks.forEach(link => {
        const a = document.createElement('a');
        a.className = 'quick-link-item';
        a.href = link.url;
        a.textContent = link.title;
        if (currentSettings.newtab) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
        }
        quickLinksNav.appendChild(a);
    });
    quickLinksNav.style.display = 'flex';
}

// --- QUICK ACCESS: SPEED DIAL RENDERING ---
function saveQAItems() {
    setSafeStorage('quickAccessItems', currentQAItems);
}

function getHomepageItems() {
    return currentQAItems
        .filter(item => item.onHomepage && !item.parentFolder)
        .sort((a, b) => a.homepageOrder - b.homepageOrder)
        .slice(0, 5);
}

function getNonHomepageTopLevel() {
    return currentQAItems
        .filter(item => !item.onHomepage && !item.parentFolder)
        .sort((a, b) => a.order - b.order);
}

function getTopLevelItems() {
    return currentQAItems
        .filter(item => !item.parentFolder)
        .sort((a, b) => a.order - b.order);
}

function getFolderChildren(folderId) {
    return currentQAItems
        .filter(item => item.parentFolder === folderId)
        .sort((a, b) => a.order - b.order);
}

function getAllFolders() {
    return currentQAItems
        .filter(item => item.type === 'folder')
        .sort((a, b) => a.order - b.order);
}

function populateTileIcon(container, item) {
    container.innerHTML = '';
    if (item.customIcon) {
        const mask = document.createElement('span');
        mask.className = 'speed-dial-custom-icon';
        mask.style.webkitMaskImage = `url("${item.customIcon}")`;
        mask.style.maskImage = `url("${item.customIcon}")`;
        mask.setAttribute('aria-hidden', 'true');
        container.appendChild(mask);
    } else {
        container.textContent = getItemLetter(item.name);
    }
}

function createSpeedDialElement(item, clickHandler, inPanel = false) {
    const el = document.createElement('div');
    el.className = 'speed-dial-item' + (item.type === 'folder' ? ' is-folder' : '');
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `${item.name} (${item.type})`);
    el.setAttribute('title', item.name);
    el.dataset.qaId = item.id;

    const style = currentSettings.quickAccessStyle || 'letter';

    if (inPanel) {
        // Inside More / Folder panels, show compact tile + clean text label
        const tile = document.createElement('div');
        tile.className = `speed-dial-tile ${item.type === 'folder' ? 'icon-folder' : 'icon-website'}`;
        populateTileIcon(tile, item);

        const label = document.createElement('span');
        label.className = 'speed-dial-more-label';
        label.textContent = item.name;

        el.appendChild(tile);
        el.appendChild(label);
    } else if (style === 'name') {
        // Style C: Minimal name only — no square tile, no duplicate label
        const nameLink = document.createElement('span');
        nameLink.className = 'speed-dial-name-link';
        nameLink.textContent = item.type === 'folder' ? `${item.name}/` : item.name;
        el.appendChild(nameLink);
    } else {
        // Style A (letter) & Style B (custom icon): compact tile, optional name label
        const tile = document.createElement('div');
        tile.className = `speed-dial-tile ${item.type === 'folder' ? 'icon-folder' : 'icon-website'}`;
        populateTileIcon(tile, item);
        el.appendChild(tile);

        if (currentSettings.showQuickAccessLabels) {
            const tileLabel = document.createElement('span');
            tileLabel.className = 'speed-dial-tile-label';
            tileLabel.textContent = item.name;
            el.appendChild(tileLabel);
        }
    }

    const handler = (e) => {
        e.preventDefault();
        if (clickHandler) {
            clickHandler(item);
        } else if (item.type === 'folder') {
            openSpeedDialFolder(item);
        } else if (item.type === 'website' && item.url) {
            openDestination(item.url);
        }
    };

    el.addEventListener('click', handler);
    el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handler(e);
        }
    });

    return el;
}

function renderSpeedDial() {
    const grid = document.getElementById('speed-dial-grid');
    const speedDial = document.getElementById('speed-dial');
    if (!grid || !speedDial) return;

    // Hide in ASCII-only mode or when Quick Links Row is toggled off
    if (currentSettings.mode === 'ascii-only' || !currentSettings.showQuickLinks) {
        speedDial.style.display = 'none';
        return;
    }

    const homepageItems = getHomepageItems();
    const overflowItems = getNonHomepageTopLevel();

    // If no items at all, hide the speed dial entirely
    if (homepageItems.length === 0 && overflowItems.length === 0) {
        speedDial.style.display = 'none';
        return;
    }

    if (homepageItems.length === 0) {
        speedDial.style.display = 'none';
        return;
    }

    speedDial.style.display = 'block';
    grid.innerHTML = '';

    // Render homepage items (max 5)
    homepageItems.forEach(item => {
        grid.appendChild(createSpeedDialElement(item, null, false));
    });

    // Add More button if there are overflow items
    if (overflowItems.length > 0) {
        const moreBtn = document.createElement('button');
        const style = currentSettings.quickAccessStyle || 'letter';
        moreBtn.className = 'speed-dial-more-btn' + (style === 'name' ? ' name-style' : '');
        moreBtn.tabIndex = 0;
        moreBtn.setAttribute('aria-label', `More shortcuts (${overflowItems.length} more)`);
        moreBtn.setAttribute('title', `More shortcuts (${overflowItems.length} more)`);

        if (style === 'name') {
            moreBtn.textContent = '… more';
        } else {
            moreBtn.textContent = '…';
        }

        moreBtn.addEventListener('click', () => toggleMorePanel());
        grid.appendChild(moreBtn);
    }
}

function toggleMorePanel() {
    const panel = document.getElementById('speed-dial-more-panel');
    if (!panel) return;

    if (panel.style.display === 'none' || !panel.style.display) {
        openMorePanel();
    } else {
        closeMorePanel();
    }
}

function openMorePanel() {
    closeFolderPanel();
    const panel = document.getElementById('speed-dial-more-panel');
    const grid = document.getElementById('speed-dial-more-grid');
    if (!panel || !grid) return;

    const overflowItems = getNonHomepageTopLevel();
    grid.innerHTML = '';

    if (overflowItems.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'speed-dial-empty';
        empty.textContent = 'No additional shortcuts';
        grid.appendChild(empty);
    } else {
        overflowItems.forEach(item => {
            grid.appendChild(createSpeedDialElement(item, null, true));
        });
        attachPanelKeyboardNav(grid, panel);
    }

    panel.style.display = 'block';
    // Focus first item
    requestAnimationFrame(() => {
        const first = grid.querySelector('.speed-dial-item');
        if (first) first.focus();
    });
}

function closeMorePanel() {
    const panel = document.getElementById('speed-dial-more-panel');
    if (panel) panel.style.display = 'none';
}

function openSpeedDialFolder(folder) {
    closeMorePanel();
    const panel = document.getElementById('speed-dial-folder-panel');
    const grid = document.getElementById('speed-dial-folder-grid');
    const titleEl = document.getElementById('speed-dial-folder-title');
    if (!panel || !grid) return;

    if (titleEl) titleEl.textContent = folder.name;

    const children = getFolderChildren(folder.id);
    grid.innerHTML = '';

    if (children.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'speed-dial-empty';
        empty.textContent = 'This folder is empty';
        grid.appendChild(empty);
    } else {
        children.forEach(item => {
            grid.appendChild(createSpeedDialElement(item, null, true));
        });
        attachPanelKeyboardNav(grid, panel);
    }

    panel.style.display = 'block';
    // Focus first item
    requestAnimationFrame(() => {
        const first = grid.querySelector('.speed-dial-item');
        if (first) first.focus();
    });
}

function closeFolderPanel() {
    const panel = document.getElementById('speed-dial-folder-panel');
    if (panel) panel.style.display = 'none';
}

/**
 * Attaches arrow-key + Escape keyboard navigation to a panel grid.
 * Columns are computed dynamically from the grid layout.
 */
function attachPanelKeyboardNav(grid, panel) {
    // Remove any previously attached listener to avoid duplicates
    if (grid._panelKeyHandler) {
        grid.removeEventListener('keydown', grid._panelKeyHandler);
    }

    grid._panelKeyHandler = function(e) {
        const items = Array.from(grid.querySelectorAll('.speed-dial-item'));
        if (items.length === 0) return;

        const current = document.activeElement;
        const idx = items.indexOf(current);

        // Compute columns from grid layout
        let cols = 1;
        if (items.length > 1) {
            const firstTop = items[0].getBoundingClientRect().top;
            cols = items.filter(el => el.getBoundingClientRect().top === firstTop).length || 1;
        }

        let next = -1;

        if (e.key === 'ArrowRight') {
            e.preventDefault();
            next = idx + 1;
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            next = idx - 1;
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            next = idx + cols;
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            next = idx - cols;
        } else if (e.key === 'Escape') {
            e.preventDefault();
            if (panel) panel.style.display = 'none';
            return;
        } else {
            return;
        }

        if (next >= 0 && next < items.length) {
            items[next].focus();
            // Scroll into view if needed
            items[next].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
    };

    grid.addEventListener('keydown', grid._panelKeyHandler);
}

// --- QUICK ACCESS: POPUP RENDERING (for @q / @f commands) ---
let qaPopupSelectedIndex = -1;
let isQAPopupActive = false;

function openQAPopup(filterQuery, foldersOnly) {
    const resultsBox = document.getElementById('popup-qa-results');
    if (!resultsBox) return;

    isQAPopupActive = true;
    qaPopupSelectedIndex = -1;
    closeSuggestions(); // close normal suggestions

    let items;
    if (foldersOnly) {
        items = getAllFolders();
    } else {
        items = getTopLevelItems();
    }

    // Apply filter if provided
    if (filterQuery && filterQuery.trim()) {
        const q = filterQuery.trim().toLowerCase();
        if (q === 'more') {
            items = getNonHomepageTopLevel();
        } else {
            // Search all items (including children) by name
            items = currentQAItems.filter(item => {
                return item.name.toLowerCase().includes(q) ||
                    (item.url && item.url.toLowerCase().includes(q));
            });
        }
    }

    renderQAPopupItems(resultsBox, items);
}

function renderQAPopupItems(container, items) {
    container.innerHTML = '';

    if (items.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'speed-dial-empty';
        empty.textContent = 'No matching items found';
        container.appendChild(empty);
        container.style.display = 'block';
        return;
    }

    items.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'popup-qa-item';
        row.tabIndex = -1;
        row.dataset.qaId = item.id;
        row.dataset.qaIdx = idx;

        const icon = document.createElement('div');
        icon.className = `popup-qa-icon ${item.type === 'folder' ? 'icon-folder' : 'icon-website'}`;
        populateTileIcon(icon, item);

        const info = document.createElement('div');
        info.className = 'popup-qa-info';

        const name = document.createElement('div');
        name.className = 'popup-qa-name';
        name.textContent = item.name;

        const detail = document.createElement('div');
        detail.className = 'popup-qa-detail';
        if (item.type === 'folder') {
            const childCount = getFolderChildren(item.id).length;
            detail.textContent = `${childCount} item${childCount !== 1 ? 's' : ''}`;
        } else {
            detail.textContent = item.url || '';
        }

        info.appendChild(name);
        info.appendChild(detail);

        const typeBadge = document.createElement('span');
        typeBadge.className = 'popup-qa-type';
        typeBadge.textContent = item.type === 'folder' ? 'folder' : 'site';

        row.appendChild(icon);
        row.appendChild(info);
        row.appendChild(typeBadge);

        row.addEventListener('click', () => activateQAPopupItem(item));
        container.appendChild(row);
    });

    container.style.display = 'block';
}

function activateQAPopupItem(item) {
    if (item.type === 'folder') {
        // Show folder contents in the popup
        const children = getFolderChildren(item.id);
        const resultsBox = document.getElementById('popup-qa-results');
        if (resultsBox) {
            qaPopupSelectedIndex = -1;
            renderQAPopupItems(resultsBox, children);
        }
    } else if (item.type === 'website' && item.url) {
        closeQAPopup();
        closeSearchPopup();
        openDestination(item.url);
    }
}

function closeQAPopup() {
    const resultsBox = document.getElementById('popup-qa-results');
    if (resultsBox) {
        resultsBox.style.display = 'none';
        resultsBox.innerHTML = '';
    }
    isQAPopupActive = false;
    qaPopupSelectedIndex = -1;
}

function navigateQAPopup(direction) {
    const resultsBox = document.getElementById('popup-qa-results');
    if (!resultsBox) return;
    const items = resultsBox.querySelectorAll('.popup-qa-item');
    if (items.length === 0) return;

    if (direction === 'down') {
        qaPopupSelectedIndex = (qaPopupSelectedIndex + 1) % items.length;
    } else {
        qaPopupSelectedIndex = (qaPopupSelectedIndex - 1 + items.length) % items.length;
    }

    items.forEach((el, idx) => {
        el.classList.toggle('selected', idx === qaPopupSelectedIndex);
    });

    // Scroll into view
    if (items[qaPopupSelectedIndex]) {
        items[qaPopupSelectedIndex].scrollIntoView({ block: 'nearest' });
    }
}

function selectQAPopupItem() {
    const resultsBox = document.getElementById('popup-qa-results');
    if (!resultsBox) return false;
    const items = resultsBox.querySelectorAll('.popup-qa-item');
    if (qaPopupSelectedIndex >= 0 && items[qaPopupSelectedIndex]) {
        const id = items[qaPopupSelectedIndex].dataset.qaId;
        const item = currentQAItems.find(i => i.id === id);
        if (item) {
            activateQAPopupItem(item);
            return true;
        }
    }
    return false;
}

// --- MODALS & DIALOGS ---
function openModal(modalId) {
    closeSuggestions();
    if (backdrop) backdrop.style.display = 'block';
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        const firstInput = modal.querySelector('input:not([type="hidden"]), select, textarea, button');
        if (firstInput) firstInput.focus();
    }
}

function closeAllModals() {
    if (backdrop) backdrop.style.display = 'none';
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
    enforceFocus();
}

function openHelpModal() {
    const container = document.getElementById('help-content');
    if (!container) return;
    container.innerHTML = '';

    const createSection = (title, items) => {
        const h5 = document.createElement('div');
        h5.className = 'help-section-title';
        h5.textContent = `[ ${title} ]`;
        container.appendChild(h5);

        items.forEach(item => {
            const row = document.createElement('div');
            row.className = 'help-row';
            const k = document.createElement('span');
            k.className = 'help-row-key';
            k.textContent = item.cmd || item.key;
            const desc = document.createElement('span');
            desc.textContent = item.desc;
            row.appendChild(k);
            row.appendChild(desc);

            if (item.cmd) {
                row.style.cursor = 'pointer';
                row.setAttribute('title', `Click to run ${item.cmd}`);
                row.addEventListener('click', () => {
                    closeAllModals();
                    handleCommandSubmit(item.cmd, false);
                });
            }

            container.appendChild(row);
        });
    };

    createSection('NAVIGATION SHORTCUTS', [
        { key: "Ctrl + K / /", desc: "Open floating search popup or focus search" },
        { key: "Ctrl + ,", desc: "Open dedicated Preferences page" },
        { key: "ESC", desc: "Close popup, modals, or dismiss suggestions" },
        { key: "↑ / ↓", desc: "Navigate suggestions" }
    ]);

    createSection('SYSTEM COMMANDS (@)', baseSystemCommands);
    createSection('SEARCH COMMANDS (!)', currentCustomCommands);

    openModal('help-modal');
}

function openAsciiModal() {
    const ta = document.getElementById('ascii-editor-textarea');
    if (ta) {
        ta.value = localStorage.getItem('customAscii') || asciiPresets.default;
    }
    const sizeDisplay = document.getElementById('ascii-size-display');
    if (sizeDisplay) sizeDisplay.textContent = (currentSettings.asciiSize || 8) + 'px';
    openModal('ascii-modal');
    if (ta) {
        setTimeout(() => ta.focus(), 60);
    }
}

// --- SETTINGS APPLICATION ---
function applySettings() {
    const isAsciiOnly = currentSettings.mode === 'ascii-only';
    
    // Set classes on both body (for theme/font CSS rules) and html (for mode-hiding CSS rules)
    const modeClass = currentSettings.mode || 'standard';
    document.body.className = `theme-${currentSettings.theme} font-${currentSettings.font} density-${currentSettings.density} mode-${modeClass}`;
    document.documentElement.className = `mode-${modeClass}`;
    // Remove pre-paint background suppression style (no longer needed after real classes applied)
    const prePaintStyle = document.getElementById('prepaint-bg');
    if (prePaintStyle) prePaintStyle.remove();
    document.documentElement.style.setProperty('--ascii-size', (currentSettings.asciiSize || 8) + 'px');
    document.documentElement.style.setProperty('--transition-speed', currentSettings.animations === 'on' ? '0.15s' : '0s');

    if (isAsciiOnly) {
        // Mode 2: strictly ASCII artwork initially
        if (searchContainer) searchContainer.style.display = 'none';
        if (datetimeContainer) datetimeContainer.style.display = 'none';
        if (quickLinksNav) quickLinksNav.style.display = 'none';
        if (footerHints) footerHints.style.display = 'none';
    } else {
        // Mode 1: Standard Mode
        if (searchContainer) {
            searchContainer.style.display = currentSettings.showSearchBar ? 'block' : 'none';
        }

        if (datetimeContainer) {
            const hasClock = Boolean(currentSettings.showClock);
            const hasDate = Boolean(currentSettings.clockDate);
            if (!hasClock && !hasDate) {
                datetimeContainer.style.display = 'none';
            } else {
                datetimeContainer.style.display = 'flex';
                if (clockDisplay) clockDisplay.style.display = hasClock ? 'block' : 'none';
                if (dateDisplay) dateDisplay.style.display = hasDate ? 'block' : 'none';
            }
        }

        renderSpeedDial();
        renderQuickLinks();

        if (footerHints) {
            footerHints.style.display = currentSettings.showHelpBar ? 'flex' : 'none';
        }
    }

    renderAsciiHero();
    updateClock();
}

function saveAndApplySettings() {
    setSafeStorage('settings', currentSettings);
    applySettings();
}

// Attach input handler to a search input
function attachSearchInputHandler(inputEl, isPopup) {
    if (!inputEl) return;

    // Form submit listener fallback for Enter keypress
    const parentForm = inputEl.closest('form');
    if (parentForm) {
        parentForm.addEventListener('submit', e => {
            e.preventDefault();
            closeSuggestions();
            handleCommandSubmit(inputEl.value, isPopup);
        });
    }

    inputEl.addEventListener('input', () => {
        const val = inputEl.value.trim();
        if (!val) {
            closeSuggestions();
            if (isPopup) closeQAPopup();
            return;
        }

        const parts = val.split(/\s+/);
        const trig = parts[0].toLowerCase();

        // Handle @q and @f in floating search popup
        if (trig === '@q' || trig === '@f') {
            const isFolderOnly = trig === '@f';
            const query = parts.slice(1).join(" ");
            if (isPopup) {
                closeSuggestions();
                openQAPopup(query, isFolderOnly);
                return;
            }
        } else if (isPopup && isQAPopupActive) {
            closeQAPopup();
        }

        if (val.startsWith('@theme ')) {
            const themeOpts = [
                { cmd: "@theme mocha", desc: "Catppuccin Mocha (Dark)" },
                { cmd: "@theme macchiato", desc: "Catppuccin Macchiato (Medium Dark)" },
                { cmd: "@theme frappe", desc: "Catppuccin Frappé (Low Contrast Dark)" },
                { cmd: "@theme latte", desc: "Catppuccin Latte (Light)" }
            ];
            const matches = themeOpts.filter(t => t.cmd.toLowerCase().startsWith(val.toLowerCase()));
            renderSuggestions((matches.length > 0 ? matches : themeOpts).map(m => ({ text: m.cmd, desc: m.desc, value: m.cmd })));
        } else if (val.startsWith('@mode ')) {
            const modeOpts = [
                { cmd: "@mode standard", desc: "Standard layout (Clock, Search, Quick Access)" },
                { cmd: "@mode ascii-only", desc: "Minimalist ASCII-Only hero mode" }
            ];
            const matches = modeOpts.filter(m => m.cmd.toLowerCase().startsWith(val.toLowerCase()));
            renderSuggestions((matches.length > 0 ? matches : modeOpts).map(m => ({ text: m.cmd, desc: m.desc, value: m.cmd })));
        } else if (val.startsWith('@')) {
            const matches = baseSystemCommands.filter(c => c.cmd.toLowerCase().startsWith(val.split(/\s+/)[0].toLowerCase()));
            renderSuggestions(matches.map(m => ({ text: m.cmd, desc: m.desc, value: m.cmd })));
        } else if (val.startsWith('!')) {
            const matches = currentCustomCommands.filter(c => c.cmd.toLowerCase().startsWith(val.split(/\s+/)[0].toLowerCase()));
            renderSuggestions(matches.map(m => ({ text: m.cmd, desc: m.desc, value: m.cmd })));
        } else {
            fetchGoogleSuggestions(val);
        }
    });

    inputEl.addEventListener('keydown', e => {
        const { box } = getActiveTargetBox();
        const items = box ? box.querySelectorAll('.suggestion') : [];

        if (e.key === 'ArrowDown') {
            if (isPopup && isQAPopupActive) {
                e.preventDefault();
                navigateQAPopup('down');
                return;
            }
            if (items.length > 0) {
                e.preventDefault();
                selectedSuggestionIndex = (selectedSuggestionIndex + 1) % items.length;
                updateSuggestionSelection(items);
            }
        } else if (e.key === 'ArrowUp') {
            if (isPopup && isQAPopupActive) {
                e.preventDefault();
                navigateQAPopup('up');
                return;
            }
            if (items.length > 0) {
                e.preventDefault();
                selectedSuggestionIndex = (selectedSuggestionIndex - 1 + items.length) % items.length;
                updateSuggestionSelection(items);
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (isPopup && isQAPopupActive && qaPopupSelectedIndex >= 0) {
                if (selectQAPopupItem()) return;
            }
            if (selectedSuggestionIndex >= 0 && items[selectedSuggestionIndex]) {
                const text = items[selectedSuggestionIndex].dataset.value;
                if (text.startsWith('!')) {
                    inputEl.value = text + " ";
                    closeSuggestions();
                    inputEl.focus();
                    return;
                } else if (text.startsWith('@')) {
                    closeSuggestions();
                    handleCommandSubmit(text, isPopup);
                    return;
                } else {
                    inputEl.value = text;
                    closeSuggestions();
                    executeSearch(text);
                    return;
                }
            }
            closeSuggestions();
            handleCommandSubmit(inputEl.value, isPopup);
        } else if (e.key === 'Escape') {
            if (isPopup && isQAPopupActive) {
                closeQAPopup();
                e.stopPropagation();
                return;
            }
            if (box && box.style.display === 'block') {
                closeSuggestions();
                e.stopPropagation();
                return;
            }
            if (isPopup) {
                closeSearchPopup();
                e.stopPropagation();
            }
        }
    });
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
    const mainInput = document.getElementById('cmd');
    const popupInput = document.getElementById('popup-cmd');
    attachSearchInputHandler(mainInput, false);
    attachSearchInputHandler(popupInput, true);

    // Global Keybindings
    document.addEventListener('keydown', e => {
        // Escape handling
        if (e.key === 'Escape') {
            const morePanel = document.getElementById('speed-dial-more-panel');
            const folderPanel = document.getElementById('speed-dial-folder-panel');
            if (morePanel && morePanel.style.display === 'block') {
                closeMorePanel();
                return;
            }
            if (folderPanel && folderPanel.style.display === 'block') {
                closeFolderPanel();
                return;
            }
            if (isPopupSearchActive) {
                closeSearchPopup();
                return;
            }
            if (isModalOpen()) {
                closeAllModals();
                closeSuggestions();
                return;
            }
            closeSuggestions();
            return;
        }

        const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        const isTyping = activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select';

        // Settings Shortcut: Ctrl + , or Cmd + ,
        if ((e.ctrlKey || e.metaKey) && e.key === ',') {
            e.preventDefault();
            openSettingsPage();
            return;
        }

        // Help Modal: ? (when not typing)
        if (e.key === '?' && !isTyping) {
            e.preventDefault();
            openHelpModal();
            return;
        }

        // Search trigger shortcut check
        const trigger = currentSettings.searchTrigger || 'ctrl-k';
        const isCtrlK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
        const isSlash = (e.key === '/' || e.code === 'Slash') && !isTyping;
        const isSpace = (e.key === ' ' || e.code === 'Space') && !isTyping && trigger === 'space';

        let triggerMatched = false;
        if (isCtrlK) triggerMatched = true; // Preferred default everywhere
        if (trigger === '/' && isSlash) triggerMatched = true;
        if (trigger === 'space' && isSpace) triggerMatched = true;
        if (trigger === 'ctrl-k' && isSlash) triggerMatched = true; // Support / as convenient alias

        if (triggerMatched) {
            e.preventDefault();
            if (currentSettings.mode === 'ascii-only') {
                openSearchPopup();
            } else {
                if (currentSettings.showSearchBar && cmdInput) {
                    enforceFocus();
                } else {
                    openSearchPopup();
                }
            }
            return;
        }
    });

    // Close buttons
    document.querySelectorAll('.modal-close-btn, .ascii-cancel-btn').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });

    if (backdrop) backdrop.addEventListener('click', closeAllModals);

    const popupCloseHint = document.getElementById('popup-search-close-hint');
    if (popupCloseHint) popupCloseHint.addEventListener('click', closeSearchPopup);

    if (searchPopupBackdrop) {
        searchPopupBackdrop.addEventListener('click', e => {
            if (e.target === searchPopupBackdrop) {
                closeSearchPopup();
            }
        });
    }

    const helpOpenSettingsBtn = document.getElementById('help-open-settings-btn');
    if (helpOpenSettingsBtn) {
        helpOpenSettingsBtn.addEventListener('click', openSettingsPage);
    }

    const hint = document.getElementById('search-hint');
    if (hint && cmdInput) {
        hint.addEventListener('click', () => cmdInput.focus());
    }

    // ASCII Editor Actions
    document.querySelectorAll('.preset-btn[data-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
            const presetName = btn.dataset.preset;
            const ta = document.getElementById('ascii-editor-textarea');
            if (ta && asciiPresets[presetName]) {
                ta.value = asciiPresets[presetName];
            }
        });
    });

    document.querySelectorAll('.preset-btn[data-delta]').forEach(btn => {
        btn.addEventListener('click', () => {
            const delta = parseInt(btn.dataset.delta, 10);
            currentSettings.asciiSize = Math.max(4, Math.min(32, (currentSettings.asciiSize || 8) + delta));
            saveAndApplySettings();
            const sizeDisplay = document.getElementById('ascii-size-display');
            if (sizeDisplay) sizeDisplay.textContent = currentSettings.asciiSize + 'px';
        });
    });

    const asciiClearBtn = document.getElementById('ascii-clear');
    if (asciiClearBtn) {
        asciiClearBtn.addEventListener('click', () => {
            const ta = document.getElementById('ascii-editor-textarea');
            if (ta) ta.value = '';
        });
    }

    const asciiSaveBtn = document.getElementById('ascii-save');
    if (asciiSaveBtn) {
        asciiSaveBtn.addEventListener('click', () => {
            const ta = document.getElementById('ascii-editor-textarea');
            if (ta) {
                localStorage.setItem('customAscii', ta.value);
                currentSettings.ascii = true;
                saveAndApplySettings();
                closeAllModals();
            }
        });
    }

    // Footer Hint Click Actions
    const hintHelp = document.getElementById('hint-help');
    if (hintHelp) {
        hintHelp.addEventListener('click', openHelpModal);
    }
    const hintSettings = document.getElementById('hint-settings');
    if (hintSettings) {
        hintSettings.addEventListener('click', openSettingsPage);
    }
    const hintAscii = document.getElementById('hint-ascii');
    if (hintAscii) {
        hintAscii.addEventListener('click', openAsciiModal);
    }

    // Speed Dial Panel Close Controls
    const moreCloseBtn = document.getElementById('speed-dial-more-close');
    if (moreCloseBtn) moreCloseBtn.addEventListener('click', closeMorePanel);

    const folderCloseBtn = document.getElementById('speed-dial-folder-close');
    if (folderCloseBtn) folderCloseBtn.addEventListener('click', closeFolderPanel);

    const folderBackBtn = document.getElementById('speed-dial-folder-back');
    if (folderBackBtn) folderBackBtn.addEventListener('click', () => {
        closeFolderPanel();
    });

    // Close suggestions and speed dial panels on outside click
    document.addEventListener('click', e => {
        if (!e.target.closest('.search-container') && !e.target.closest('.search-popup-card')) {
            closeSuggestions();
        }
        if (!e.target.closest('#speed-dial') && !e.target.closest('#speed-dial-more-panel') && !e.target.closest('#speed-dial-folder-panel')) {
            closeMorePanel();
            closeFolderPanel();
        }
    });

    // Window focus restoration for Standard Mode
    window.addEventListener('focus', () => {
        if (!isModalOpen() && !isPopupSearchActive && currentSettings.mode === 'standard') {
            enforceFocus();
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && !isModalOpen() && !isPopupSearchActive && currentSettings.mode === 'standard') {
            enforceFocus();
        }
    });

    // Cross-tab synchronization with dedicated settings.html
    window.addEventListener('storage', (e) => {
        if (e.key === 'settings' || e.key === 'customCommands' || e.key === 'quickLinks' || e.key === 'customAscii' || e.key === 'quickAccessItems') {
            const updated = initializeState();
            currentSettings = updated.settings;
            currentQuickLinks = updated.quickLinks;
            currentCustomCommands = updated.customCmds;
            currentQAItems = updated.qaItems;
            applySettings();
        }
    });
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    applySettings();
    setupEventListeners();
    setInterval(updateClock, 1000);
    if (currentSettings.mode === 'standard') {
        enforceFocus();
    }
});

// Window load fallback focus (Standard Mode only)
window.addEventListener('load', () => {
    if (currentSettings.mode === 'standard') {
        enforceFocus();
    }
});
