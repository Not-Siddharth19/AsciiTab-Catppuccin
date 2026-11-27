// --- ASCIITAB V2: DEDICATED SETTINGS ENGINE ---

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
    showQuickLinks: true,
    showHelpBar: true,
    engine: 'google',
    newtab: false,
    suggestions: true,
    autofocus: true,
    enableCommands: true,
    quickAccessStyle: 'letter',
    showQuickAccessLabels: false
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

function getSafeStorage(key, fallback) {
    try {
        const item = localStorage.getItem(key);
        if (!item || item === "undefined" || item === "null") return fallback;
        return JSON.parse(item);
    } catch (e) {
        console.warn(`[AsciiTab Settings] Error reading localStorage [${key}]`, e);
        return fallback;
    }
}

function setSafeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error(`[AsciiTab Settings] Error writing localStorage [${key}]`, e);
    }
}

let currentSettings = Object.assign({}, defaultSettings, getSafeStorage('settings', {}));
let currentQuickLinks = getSafeStorage('quickLinks', defaultQuickLinks);
let currentCustomCommands = getSafeStorage('customCommands', defaultCustomCommands);

function generateQAId() {
    return 'qa_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 6);
}

function getItemLetter(name) {
    if (!name || typeof name !== 'string') return '?';
    const trimmed = name.trim();
    if (trimmed.length === 0) return '?';
    return trimmed.charAt(0).toUpperCase();
}

let currentQAItems = getSafeStorage('quickAccessItems', null);
if (!currentQAItems || !Array.isArray(currentQAItems)) {
    currentQAItems = [];
    if (Array.isArray(currentQuickLinks) && currentQuickLinks.length > 0) {
        currentQuickLinks.forEach((link, idx) => {
            currentQAItems.push({
                id: generateQAId(),
                name: link.title || 'Untitled',
                type: 'website',
                url: link.url || '',
                parentFolder: null,
                order: idx,
                onHomepage: idx < 5,
                homepageOrder: idx < 5 ? idx : -1
            });
        });
    }
    setSafeStorage('quickAccessItems', currentQAItems);
}
// Normalize items
currentQAItems = currentQAItems.map((item, idx) => ({
    id: item.id || generateQAId(),
    name: item.name || 'Untitled',
    type: item.type || 'website',
    url: item.url || '',
    parentFolder: item.parentFolder || null,
    customIcon: item.customIcon || null,
    order: typeof item.order === 'number' ? item.order : idx,
    onHomepage: typeof item.onHomepage === 'boolean' ? item.onHomepage : false,
    homepageOrder: typeof item.homepageOrder === 'number' ? item.homepageOrder : -1
}));

function showSaveNotice() {
    const el = document.getElementById('save-indicator');
    if (!el) return;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
        el.classList.remove('show');
    }, 1500);
}

function saveAndApply() {
    setSafeStorage('settings', currentSettings);
    document.body.className = `theme-${currentSettings.theme} font-${currentSettings.font}`;
    showSaveNotice();
}

function populateForm() {
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
    const setChecked = (id, val) => { const el = document.getElementById(id); if (el) el.checked = Boolean(val); };

    // General
    setVal('setting-mode', currentSettings.mode || 'standard');
    setVal('setting-search-trigger', currentSettings.searchTrigger || 'ctrl-k');

    // Appearance
    setVal('setting-theme', currentSettings.theme || 'mocha');
    setVal('setting-font', currentSettings.font || 'normal');
    setVal('setting-density', currentSettings.density || 'normal');
    setVal('setting-animations', currentSettings.animations || 'on');

    // Homepage Visibility
    setChecked('toggle-ascii', currentSettings.ascii !== false);
    setChecked('toggle-search-bar', currentSettings.showSearchBar !== false);
    setChecked('toggle-clock', currentSettings.showClock !== false);
    setChecked('toggle-date', currentSettings.clockDate !== false);
    setChecked('toggle-seconds', Boolean(currentSettings.clockSeconds));
    setVal('setting-time-format', currentSettings.clock24h ? '24h' : '12h');
    setChecked('toggle-quick-links', currentSettings.showQuickLinks !== false);
    setChecked('toggle-help-bar', currentSettings.showHelpBar !== false);
    setVal('setting-qa-style', currentSettings.quickAccessStyle || 'letter');
    setChecked('toggle-qa-labels', Boolean(currentSettings.showQuickAccessLabels));

    // Search Behavior
    setVal('setting-engine', currentSettings.engine || 'google');
    setChecked('toggle-suggestions', currentSettings.suggestions !== false);
    setVal('setting-target', currentSettings.newtab ? 'new' : 'current');
    setChecked('toggle-autofocus', currentSettings.autofocus !== false);

    document.body.className = `theme-${currentSettings.theme} font-${currentSettings.font}`;
    renderCommandList();
    renderQuickLinksList();
}

function updateSettingsFromInputs() {
    const getVal = (id, fallback) => { const el = document.getElementById(id); return el ? el.value : fallback; };
    const getChecked = (id, fallback) => { const el = document.getElementById(id); return el ? el.checked : fallback; };

    currentSettings.mode = getVal('setting-mode', 'standard');
    currentSettings.searchTrigger = getVal('setting-search-trigger', 'ctrl-k');
    currentSettings.theme = getVal('setting-theme', 'mocha');
    currentSettings.font = getVal('setting-font', 'normal');
    currentSettings.density = getVal('setting-density', 'normal');
    currentSettings.animations = getVal('setting-animations', 'on');

    currentSettings.ascii = getChecked('toggle-ascii', true);
    currentSettings.showSearchBar = getChecked('toggle-search-bar', true);
    currentSettings.showClock = getChecked('toggle-clock', true);
    currentSettings.clockDate = getChecked('toggle-date', true);
    currentSettings.clockSeconds = getChecked('toggle-seconds', false);
    currentSettings.clock24h = getVal('setting-time-format', '24h') === '24h';
    currentSettings.showQuickLinks = getChecked('toggle-quick-links', true);
    currentSettings.showHelpBar = getChecked('toggle-help-bar', true);
    currentSettings.quickAccessStyle = getVal('setting-qa-style', 'letter');
    currentSettings.showQuickAccessLabels = getChecked('toggle-qa-labels', false);

    currentSettings.engine = getVal('setting-engine', 'google');
    currentSettings.suggestions = getChecked('toggle-suggestions', true);
    currentSettings.newtab = getVal('setting-target', 'current') === 'new';
    currentSettings.autofocus = getChecked('toggle-autofocus', true);

    saveAndApply();
}

// Commands Manager
function resetCommandForm() {
    const title = document.getElementById('cm-form-title');
    const editIdx = document.getElementById('cm-edit-index');
    const prefixInput = document.getElementById('cm-prefix');
    const descInput = document.getElementById('cm-desc');
    const urlInput = document.getElementById('cm-url');
    const cancelBtn = document.getElementById('cm-cancel-edit-btn');
    const addBtn = document.getElementById('cm-add-btn');

    if (title) title.textContent = 'Add New Custom Command';
    if (editIdx) editIdx.value = '-1';
    if (prefixInput) prefixInput.value = '';
    if (descInput) descInput.value = '';
    if (urlInput) urlInput.value = '';
    if (cancelBtn) cancelBtn.style.display = 'none';
    if (addBtn) addBtn.textContent = '+ Add Command';
}

function populateCommandForEdit(idx) {
    const cmd = currentCustomCommands[idx];
    if (!cmd) return;

    const title = document.getElementById('cm-form-title');
    const editIdx = document.getElementById('cm-edit-index');
    const prefixInput = document.getElementById('cm-prefix');
    const descInput = document.getElementById('cm-desc');
    const urlInput = document.getElementById('cm-url');
    const cancelBtn = document.getElementById('cm-cancel-edit-btn');
    const addBtn = document.getElementById('cm-add-btn');

    if (title) title.textContent = `Edit Command [${cmd.cmd}]`;
    if (editIdx) editIdx.value = idx.toString();
    if (prefixInput) prefixInput.value = cmd.cmd;
    if (descInput) descInput.value = cmd.desc;
    if (urlInput) urlInput.value = cmd.url;
    if (cancelBtn) cancelBtn.style.display = 'inline-block';
    if (addBtn) addBtn.textContent = 'Save Command';

    if (prefixInput) prefixInput.focus();
}

function renderCommandList() {
    const list = document.getElementById('cm-list');
    if (!list) return;
    list.innerHTML = '';

    currentCustomCommands.forEach((c, idx) => {
        const item = document.createElement('div');
        item.className = 'cmd-item';

        const info = document.createElement('div');
        info.className = 'cmd-item-info';

        const key = document.createElement('span');
        key.className = 'cmd-item-key';
        key.textContent = c.cmd;

        const desc = document.createElement('span');
        desc.className = 'cmd-item-desc';
        desc.textContent = c.desc;

        const url = document.createElement('span');
        url.className = 'cmd-item-url';
        url.textContent = c.url;

        info.appendChild(key);
        info.appendChild(desc);
        info.appendChild(url);

        const actions = document.createElement('div');
        actions.className = 'cmd-actions';

        const editBtn = document.createElement('button');
        editBtn.className = 'mini-btn';
        editBtn.textContent = 'Edit';
        editBtn.title = 'Edit command';
        editBtn.addEventListener('click', () => populateCommandForEdit(idx));

        const delBtn = document.createElement('button');
        delBtn.className = 'mini-btn btn-danger';
        delBtn.textContent = '✕';
        delBtn.title = 'Delete command';
        delBtn.addEventListener('click', () => {
            currentCustomCommands.splice(idx, 1);
            setSafeStorage('customCommands', currentCustomCommands);
            renderCommandList();
            resetCommandForm();
            showSaveNotice();
        });

        actions.appendChild(editBtn);
        actions.appendChild(delBtn);

        item.appendChild(info);
        item.appendChild(actions);
        list.appendChild(item);
    });
}

// Quick Links Manager
function renderQuickLinksList() {
    const list = document.getElementById('ql-list');
    if (!list) return;
    list.innerHTML = '';

    currentQuickLinks.forEach((link, idx) => {
        const item = document.createElement('div');
        item.className = 'cmd-item';

        const info = document.createElement('div');
        info.className = 'cmd-item-info';

        const title = document.createElement('span');
        title.className = 'cmd-item-key';
        title.textContent = link.title;

        const url = document.createElement('span');
        url.className = 'cmd-item-url';
        url.textContent = link.url;

        info.appendChild(title);
        info.appendChild(url);

        const delBtn = document.createElement('button');
        delBtn.className = 'mini-btn btn-danger';
        delBtn.textContent = '✕';
        delBtn.title = 'Delete link';
        delBtn.addEventListener('click', () => {
            currentQuickLinks.splice(idx, 1);
            setSafeStorage('quickLinks', currentQuickLinks);
            renderQuickLinksList();
            showSaveNotice();
        });

        item.appendChild(info);
        item.appendChild(delBtn);
        list.appendChild(item);
    });
}

// --- QUICK ACCESS MANAGER (SPEED DIAL & FOLDERS) ---

function saveQAState() {
    // Re-index homepageOrder for all items currently pinned to homepage
    let hpOrder = 0;
    currentQAItems
        .filter(i => i.onHomepage && !i.parentFolder)
        .sort((a, b) => (typeof a.homepageOrder === 'number' ? a.homepageOrder : 0) - (typeof b.homepageOrder === 'number' ? b.homepageOrder : 0))
        .forEach(item => {
            item.homepageOrder = hpOrder++;
        });

    currentQAItems.forEach(item => {
        if (!item.onHomepage || item.parentFolder) {
            item.homepageOrder = -1;
        }
    });

    setSafeStorage('quickAccessItems', currentQAItems);
    renderQAList();
    showSaveNotice();
}

function renderQAList() {
    const listEl = document.getElementById('qa-list');
    const badgeEl = document.getElementById('qa-slots-badge');
    const folderSelect = document.getElementById('qa-folder-select');
    if (!listEl) return;

    // Count homepage items
    const homepageItems = currentQAItems.filter(i => i.onHomepage && !i.parentFolder);
    if (badgeEl) {
        badgeEl.textContent = `${homepageItems.length} / 5 Slots Used`;
        badgeEl.style.color = homepageItems.length === 5 ? 'var(--green)' : 'var(--mauve)';
    }

    // Populate folder dropdown
    if (folderSelect) {
        const currentSelectedFolder = folderSelect.value;
        folderSelect.innerHTML = '<option value="">None (Top-Level)</option>';
        const folders = currentQAItems.filter(i => i.type === 'folder').sort((a, b) => a.order - b.order);
        folders.forEach(f => {
            const opt = document.createElement('option');
            opt.value = f.id;
            opt.textContent = `📁 ${f.name}`;
            folderSelect.appendChild(opt);
        });
        folderSelect.value = currentSelectedFolder;
    }

    listEl.innerHTML = '';

    if (currentQAItems.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'qa-empty-notice';
        empty.textContent = 'No Quick Access shortcuts or folders saved yet. Use the form below to create your first shortcut!';
        listEl.appendChild(empty);
        return;
    }

    // Grouping: Top level items first, sorted by order; under each folder, render its children indented
    const topLevel = currentQAItems.filter(i => !i.parentFolder).sort((a, b) => a.order - b.order);
    const orphanChildren = currentQAItems.filter(i => i.parentFolder && !currentQAItems.some(f => f.id === i.parentFolder));
    orphanChildren.forEach(c => { c.parentFolder = null; });

    topLevel.forEach((item, topIdx) => {
        listEl.appendChild(createQARowElement(item, false, topIdx, topLevel.length));

        if (item.type === 'folder') {
            const children = currentQAItems
                .filter(c => c.parentFolder === item.id)
                .sort((a, b) => a.order - b.order);
            children.forEach((child, childIdx) => {
                listEl.appendChild(createQARowElement(child, true, childIdx, children.length, item.name));
            });
        }
    });
}

function createQARowElement(item, isChild, index, siblingCount, parentName = '') {
    const row = document.createElement('div');
    row.className = 'qa-item-row';
    if (isChild) {
        row.style.marginLeft = '28px';
        row.style.background = 'var(--mantle)';
        row.style.borderLeft = '2px solid var(--mauve)';
    }

    const left = document.createElement('div');
    left.className = 'qa-item-left';

    // Icon tile
    const icon = document.createElement('div');
    icon.className = `qa-icon-tile ${item.type === 'folder' ? 'icon-folder' : 'icon-website'}`;
    if (item.customIcon) {
        const maskIcon = document.createElement('span');
        maskIcon.className = 'speed-dial-custom-icon';
        maskIcon.style.webkitMaskImage = `url("${item.customIcon}")`;
        maskIcon.style.maskImage = `url("${item.customIcon}")`;
        maskIcon.setAttribute('aria-hidden', 'true');
        icon.appendChild(maskIcon);
    } else {
        icon.textContent = getItemLetter(item.name);
    }
    left.appendChild(icon);

    // Info
    const info = document.createElement('div');
    info.className = 'qa-item-info';

    const nameRow = document.createElement('div');
    nameRow.className = 'qa-item-name-row';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'qa-item-name';
    nameSpan.textContent = item.name;
    nameRow.appendChild(nameSpan);

    // Type badge
    const typeBadge = document.createElement('span');
    typeBadge.className = `qa-tag ${item.type === 'folder' ? 'qa-tag-folder' : 'qa-tag-website'}`;
    typeBadge.textContent = item.type;
    nameRow.appendChild(typeBadge);

    // Location / Homepage badge
    if (isChild) {
        const childBadge = document.createElement('span');
        childBadge.className = 'qa-tag qa-tag-child';
        childBadge.textContent = `In: ${parentName}`;
        nameRow.appendChild(childBadge);
    } else if (item.onHomepage) {
        const hpBadge = document.createElement('span');
        hpBadge.className = 'qa-tag qa-tag-homepage';
        hpBadge.textContent = `Homepage #${(typeof item.homepageOrder === 'number' && item.homepageOrder >= 0 ? item.homepageOrder : 0) + 1}`;
        nameRow.appendChild(hpBadge);
    } else {
        const moreBadge = document.createElement('span');
        moreBadge.className = 'qa-tag qa-tag-more';
        moreBadge.textContent = 'In "More"';
        nameRow.appendChild(moreBadge);
    }

    info.appendChild(nameRow);

    const detailSpan = document.createElement('span');
    detailSpan.className = 'qa-item-detail';
    if (item.type === 'folder') {
        const childCount = currentQAItems.filter(c => c.parentFolder === item.id).length;
        detailSpan.textContent = `${childCount} item${childCount !== 1 ? 's' : ''} inside`;
    } else {
        detailSpan.textContent = item.url || '';
    }
    info.appendChild(detailSpan);
    left.appendChild(info);
    row.appendChild(left);

    // Actions
    const actions = document.createElement('div');
    actions.className = 'qa-item-actions';

    // Homepage Pin / Unpin Toggle (only top-level items can be on homepage)
    if (!isChild) {
        const pinBtn = document.createElement('button');
        pinBtn.className = `qa-action-btn ${item.onHomepage ? 'btn-primary' : ''}`;
        pinBtn.title = item.onHomepage ? 'Remove from Homepage slots' : 'Pin to Homepage speed dial (max 5)';
        pinBtn.textContent = item.onHomepage ? '★ Homepage' : '☆ Pin';
        pinBtn.addEventListener('click', () => {
            if (!item.onHomepage) {
                const count = currentQAItems.filter(i => i.onHomepage && !i.parentFolder).length;
                if (count >= 5) {
                    alert('Maximum of 5 items can be placed on the homepage speed dial. Please unpin an existing item first.');
                    return;
                }
                item.onHomepage = true;
                item.homepageOrder = count;
            } else {
                item.onHomepage = false;
                item.homepageOrder = -1;
            }
            saveQAState();
        });
        actions.appendChild(pinBtn);
    }

    // Move Up
    if (index > 0) {
        const upBtn = document.createElement('button');
        upBtn.className = 'qa-action-btn';
        upBtn.title = 'Move Up';
        upBtn.textContent = '▲';
        upBtn.addEventListener('click', () => {
            moveQAItem(item.id, 'up', isChild);
        });
        actions.appendChild(upBtn);
    }

    // Move Down
    if (index < siblingCount - 1) {
        const downBtn = document.createElement('button');
        downBtn.className = 'qa-action-btn';
        downBtn.title = 'Move Down';
        downBtn.textContent = '▼';
        downBtn.addEventListener('click', () => {
            moveQAItem(item.id, 'down', isChild);
        });
        actions.appendChild(downBtn);
    }

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className = 'qa-action-btn';
    editBtn.title = 'Edit item';
    editBtn.textContent = '✎';
    editBtn.addEventListener('click', () => {
        populateQAEditForm(item);
    });
    actions.appendChild(editBtn);

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.className = 'mini-btn btn-danger';
    delBtn.title = 'Delete item';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', () => {
        deleteQAItem(item);
    });
    actions.appendChild(delBtn);

    row.appendChild(actions);
    return row;
}

function moveQAItem(id, direction, isChild) {
    const item = currentQAItems.find(i => i.id === id);
    if (!item) return;

    let siblings;
    if (isChild) {
        siblings = currentQAItems.filter(i => i.parentFolder === item.parentFolder).sort((a, b) => a.order - b.order);
    } else {
        siblings = currentQAItems.filter(i => !i.parentFolder).sort((a, b) => a.order - b.order);
    }

    const curIdx = siblings.findIndex(s => s.id === id);
    if (curIdx < 0) return;
    const targetIdx = direction === 'up' ? curIdx - 1 : curIdx + 1;
    if (targetIdx < 0 || targetIdx >= siblings.length) return;

    // Swap orders
    const other = siblings[targetIdx];
    const tempOrder = item.order;
    item.order = other.order;
    other.order = tempOrder;

    // If both were on homepage, swap homepageOrder too
    if (item.onHomepage && other.onHomepage) {
        const tempHp = item.homepageOrder;
        item.homepageOrder = other.homepageOrder;
        other.homepageOrder = tempHp;
    }

    saveQAState();
}

function deleteQAItem(item) {
    if (item.type === 'folder') {
        const children = currentQAItems.filter(c => c.parentFolder === item.id);
        if (children.length > 0) {
            if (!confirm(`This folder contains ${children.length} shortcut(s). Delete the folder and all its shortcuts?`)) {
                return;
            }
            // Remove children
            currentQAItems = currentQAItems.filter(i => i.parentFolder !== item.id);
        }
    }

    currentQAItems = currentQAItems.filter(i => i.id !== item.id);
    resetQAForm();
    saveQAState();
}

let currentFormCustomIcon = null;

function updateFormIconPreview() {
    const preview = document.getElementById('qa-form-icon-preview');
    if (!preview) return;
    preview.innerHTML = '';
    if (currentFormCustomIcon) {
        const maskIcon = document.createElement('span');
        maskIcon.className = 'speed-dial-custom-icon';
        maskIcon.style.webkitMaskImage = `url("${currentFormCustomIcon}")`;
        maskIcon.style.maskImage = `url("${currentFormCustomIcon}")`;
        maskIcon.setAttribute('aria-hidden', 'true');
        preview.appendChild(maskIcon);
    } else {
        const nameInput = document.getElementById('qa-name-input');
        preview.textContent = getItemLetter(nameInput ? nameInput.value : '');
    }
}

function populateQAEditForm(item) {
    document.getElementById('qa-edit-id').value = item.id;
    document.getElementById('qa-name-input').value = item.name;
    currentFormCustomIcon = item.customIcon || null;
    updateFormIconPreview();
    const removeBtn = document.getElementById('qa-icon-remove-btn');
    const status = document.getElementById('qa-icon-status');
    if (removeBtn) removeBtn.style.display = currentFormCustomIcon ? 'inline-block' : 'none';
    if (status) status.textContent = currentFormCustomIcon ? 'Custom icon assigned' : 'PNG, JPEG, WebP, SVG';

    document.getElementById('qa-form-title').textContent = `Edit [${item.name}]`;
    document.getElementById('qa-save-btn').textContent = 'Save Changes';
    document.getElementById('qa-cancel-edit-btn').style.display = 'inline-block';

    const isFolder = item.type === 'folder';
    document.getElementById('qa-type-folder').checked = isFolder;
    document.getElementById('qa-type-website').checked = !isFolder;

    updateQAFormVisibility(isFolder);

    if (!isFolder) {
        document.getElementById('qa-url-input').value = item.url || '';
        document.getElementById('qa-folder-select').value = item.parentFolder || '';
        document.getElementById('qa-homepage-checkbox').checked = Boolean(item.onHomepage);
    } else {
        document.getElementById('qa-homepage-checkbox').checked = Boolean(item.onHomepage);
    }

    const formEl = document.getElementById('qa-form-container');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    document.getElementById('qa-name-input').focus();
}

function resetQAForm() {
    document.getElementById('qa-edit-id').value = '';
    document.getElementById('qa-name-input').value = '';
    document.getElementById('qa-url-input').value = '';
    document.getElementById('qa-folder-select').value = '';
    document.getElementById('qa-homepage-checkbox').checked = false;
    currentFormCustomIcon = null;
    const fileInput = document.getElementById('qa-icon-file-input');
    if (fileInput) fileInput.value = '';
    const removeBtn = document.getElementById('qa-icon-remove-btn');
    const status = document.getElementById('qa-icon-status');
    if (removeBtn) removeBtn.style.display = 'none';
    if (status) status.textContent = 'PNG, JPEG, WebP, SVG';
    updateFormIconPreview();

    document.getElementById('qa-form-title').textContent = 'Add Quick Access Shortcut';
    document.getElementById('qa-save-btn').textContent = '+ Add Item';
    document.getElementById('qa-cancel-edit-btn').style.display = 'none';

    document.getElementById('qa-type-website').checked = true;
    updateQAFormVisibility(false);
}

function updateQAFormVisibility(isFolder) {
    const urlGroup = document.getElementById('qa-url-group');
    const folderGroup = document.getElementById('qa-folder-group');
    const iconPreview = document.getElementById('qa-form-icon-preview');

    if (isFolder) {
        if (urlGroup) urlGroup.style.display = 'none';
        if (folderGroup) folderGroup.style.display = 'none';
        if (iconPreview) {
            iconPreview.className = 'qa-icon-tile icon-folder';
        }
    } else {
        if (urlGroup) urlGroup.style.display = 'flex';
        if (folderGroup) folderGroup.style.display = 'flex';
        if (iconPreview) {
            iconPreview.className = 'qa-icon-tile icon-website';
        }
    }
}

function setupEventListeners() {
    const inputIds = [
        'setting-mode', 'setting-search-trigger', 'setting-theme', 'setting-font', 'setting-density', 'setting-animations',
        'toggle-ascii', 'toggle-search-bar', 'toggle-clock', 'toggle-date', 'toggle-seconds', 'setting-time-format',
        'toggle-quick-links', 'toggle-help-bar', 'setting-qa-style', 'setting-engine', 'toggle-suggestions', 'setting-target', 'toggle-autofocus'
    ];

    inputIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', updateSettingsFromInputs);
    });

    // Custom Command Add / Save
    const cmAddBtn = document.getElementById('cm-add-btn');
    const cmCancelBtn = document.getElementById('cm-cancel-edit-btn');
    if (cmCancelBtn) {
        cmCancelBtn.addEventListener('click', resetCommandForm);
    }
    if (cmAddBtn) {
        cmAddBtn.addEventListener('click', () => {
            const prefix = (document.getElementById('cm-prefix').value || '').trim();
            const desc = (document.getElementById('cm-desc').value || '').trim();
            const url = (document.getElementById('cm-url').value || '').trim();
            const editIdx = parseInt(document.getElementById('cm-edit-index').value, 10);

            if (!prefix || !desc || !url) {
                alert("Please fill in prefix, description, and search URL.");
                return;
            }
            if (!prefix.startsWith('!')) {
                alert("Custom command prefix must start with ! (e.g. !gh)");
                return;
            }

            if (editIdx >= 0 && editIdx < currentCustomCommands.length) {
                currentCustomCommands[editIdx] = { cmd: prefix, desc, url };
            } else {
                currentCustomCommands.push({ cmd: prefix, desc, url });
            }

            setSafeStorage('customCommands', currentCustomCommands);
            resetCommandForm();
            renderCommandList();
            showSaveNotice();
        });
    }

    // Quick Link Add
    const qlAddBtn = document.getElementById('ql-add-btn');
    if (qlAddBtn) {
        qlAddBtn.addEventListener('click', () => {
            const title = (document.getElementById('ql-title').value || '').trim();
            const url = (document.getElementById('ql-url').value || '').trim();

            if (!title || !url) {
                alert("Please provide both title and valid URL.");
                return;
            }

            currentQuickLinks.push({ title, url });
            setSafeStorage('quickLinks', currentQuickLinks);
            document.getElementById('ql-title').value = '';
            document.getElementById('ql-url').value = '';
            renderQuickLinksList();
            showSaveNotice();
        });
    }

    // Quick Access Form Event Listeners
    const qaNameInput = document.getElementById('qa-name-input');
    if (qaNameInput) {
        qaNameInput.addEventListener('input', () => {
            if (!currentFormCustomIcon) {
                updateFormIconPreview();
            }
        });
    }

    // Custom Icon Upload, Process & Remove
    const iconUploadBtn = document.getElementById('qa-icon-upload-btn');
    const iconFileInput = document.getElementById('qa-icon-file-input');
    const iconRemoveBtn = document.getElementById('qa-icon-remove-btn');
    const iconStatus = document.getElementById('qa-icon-status');

    if (iconUploadBtn && iconFileInput) {
        iconUploadBtn.addEventListener('click', () => {
            iconFileInput.click();
        });
    }

    if (iconFileInput) {
        iconFileInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;

            const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/svg+xml', 'image/x-icon', 'image/vnd.microsoft.icon'];
            if (!allowedTypes.includes(file.type) && !file.name.match(/\.(png|jpe?g|webp|svg|ico)$/i)) {
                alert('Please upload a valid image file (PNG, JPEG, WebP, SVG, or ICO).');
                iconFileInput.value = '';
                return;
            }

            if (file.size > 2 * 1024 * 1024) {
                alert('File is too large. Please select an image under 2MB.');
                iconFileInput.value = '';
                return;
            }

            const reader = new FileReader();
            reader.onload = (ev) => {
                const img = new Image();
                img.onload = () => {
                    try {
                        const canvas = document.createElement('canvas');
                        const size = 64; // Normalized 64x64 icon to stay well within localStorage quota
                        canvas.width = size;
                        canvas.height = size;
                        const ctx = canvas.getContext('2d');
                        ctx.clearRect(0, 0, size, size);

                        const hRatio = size / img.width;
                        const vRatio = size / img.height;
                        const ratio = Math.min(hRatio, vRatio);
                        const centerShiftX = (size - img.width * ratio) / 2;
                        const centerShiftY = (size - img.height * ratio) / 2;

                        ctx.drawImage(img, 0, 0, img.width, img.height, centerShiftX, centerShiftY, img.width * ratio, img.height * ratio);

                        // Extract clean alpha mask if image has solid background (e.g. JPEG)
                        try {
                            const imgData = ctx.getImageData(0, 0, size, size);
                            const d = imgData.data;
                            let hasTransparency = false;
                            for (let i = 3; i < d.length; i += 4) {
                                if (d[i] < 240) {
                                    hasTransparency = true;
                                    break;
                                }
                            }
                            if (!hasTransparency) {
                                const corners = [[0, 0], [size - 1, 0], [0, size - 1], [size - 1, size - 1]];
                                let allCornersLight = true;
                                let allCornersDark = true;
                                for (const [cx, cy] of corners) {
                                    const idx = (cy * size + cx) * 4;
                                    const br = (d[idx] + d[idx + 1] + d[idx + 2]) / 3;
                                    if (br < 210) allCornersLight = false;
                                    if (br > 45) allCornersDark = false;
                                }
                                if (allCornersLight) {
                                    for (let i = 0; i < d.length; i += 4) {
                                        const br = (d[i] + d[i + 1] + d[i + 2]) / 3;
                                        if (br > 220) {
                                            d[i + 3] = 0;
                                        } else {
                                            d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
                                            d[i + 3] = Math.min(255, Math.round((255 - br) * 1.3));
                                        }
                                    }
                                    ctx.putImageData(imgData, 0, 0);
                                } else if (allCornersDark) {
                                    for (let i = 0; i < d.length; i += 4) {
                                        const br = (d[i] + d[i + 1] + d[i + 2]) / 3;
                                        if (br < 35) {
                                            d[i + 3] = 0;
                                        } else {
                                            d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
                                            d[i + 3] = Math.min(255, Math.round(br * 1.3));
                                        }
                                    }
                                    ctx.putImageData(imgData, 0, 0);
                                }
                            }
                        } catch (maskErr) {
                            console.warn('[AsciiTab] Alpha extraction skipped:', maskErr);
                        }

                        currentFormCustomIcon = canvas.toDataURL('image/png');
                        updateFormIconPreview();
                        if (iconStatus) iconStatus.textContent = `Icon ready (${file.name})`;
                        if (iconRemoveBtn) iconRemoveBtn.style.display = 'inline-block';
                    } catch (err) {
                        console.error('Error processing icon canvas:', err);
                        currentFormCustomIcon = ev.target.result;
                        updateFormIconPreview();
                        if (iconStatus) iconStatus.textContent = `Icon ready (${file.name})`;
                        if (iconRemoveBtn) iconRemoveBtn.style.display = 'inline-block';
                    }
                };
                img.onerror = () => {
                    alert('Could not render the selected image file. Please try another image.');
                };
                img.src = ev.target.result;
            };
            reader.onerror = () => {
                alert('Error reading file.');
            };
            reader.readAsDataURL(file);
        });
    }

    if (iconRemoveBtn) {
        iconRemoveBtn.addEventListener('click', () => {
            currentFormCustomIcon = null;
            if (iconFileInput) iconFileInput.value = '';
            iconRemoveBtn.style.display = 'none';
            if (iconStatus) iconStatus.textContent = 'Custom icon removed';
            updateFormIconPreview();
        });
    }

    document.querySelectorAll('input[name="qa-item-type"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const isFolder = radio.value === 'folder';
            updateQAFormVisibility(isFolder);
        });
    });

    const qaFolderSelect = document.getElementById('qa-folder-select');
    const qaHomepageCheckbox = document.getElementById('qa-homepage-checkbox');
    if (qaFolderSelect && qaHomepageCheckbox) {
        qaFolderSelect.addEventListener('change', () => {
            if (qaFolderSelect.value) {
                qaHomepageCheckbox.checked = false;
                qaHomepageCheckbox.disabled = true;
            } else {
                qaHomepageCheckbox.disabled = false;
            }
        });
    }

    const qaCancelBtn = document.getElementById('qa-cancel-edit-btn');
    if (qaCancelBtn) {
        qaCancelBtn.addEventListener('click', resetQAForm);
    }

    const qaSaveBtn = document.getElementById('qa-save-btn');
    if (qaSaveBtn) {
        qaSaveBtn.addEventListener('click', () => {
            const editId = (document.getElementById('qa-edit-id').value || '').trim();
            const name = (document.getElementById('qa-name-input').value || '').trim();
            const typeRadio = document.querySelector('input[name="qa-item-type"]:checked');
            const type = typeRadio ? typeRadio.value : 'website';
            const url = (document.getElementById('qa-url-input').value || '').trim();
            const parentFolder = type === 'website' ? (document.getElementById('qa-folder-select').value || null) : null;
            let onHomepage = document.getElementById('qa-homepage-checkbox').checked;

            if (!name) {
                alert('Please enter a display name for the shortcut or folder.');
                return;
            }

            if (type === 'website' && !url) {
                alert('Please enter a destination URL.');
                return;
            }

            // Folder items inside other folders are disallowed; items inside folders cannot be on homepage slots
            if (parentFolder) {
                onHomepage = false;
            }

            // Check max 5 homepage limit
            if (onHomepage) {
                const currentHpCount = currentQAItems.filter(i => i.onHomepage && !i.parentFolder && i.id !== editId).length;
                if (currentHpCount >= 5) {
                    alert('Maximum of 5 items can be placed on the homepage speed dial. Please unpin an item before selecting this one.');
                    return;
                }
            }

            if (editId) {
                const item = currentQAItems.find(i => i.id === editId);
                if (item) {
                    item.name = name;
                    item.type = type;
                    item.url = type === 'website' ? url : '';
                    item.parentFolder = parentFolder;
                    item.onHomepage = onHomepage;
                    item.customIcon = currentFormCustomIcon;
                }
            } else {
                const newItem = {
                    id: generateQAId(),
                    name,
                    type,
                    url: type === 'website' ? url : '',
                    parentFolder,
                    customIcon: currentFormCustomIcon,
                    order: currentQAItems.length,
                    onHomepage,
                    homepageOrder: onHomepage ? currentQAItems.filter(i => i.onHomepage).length : -1
                };
                currentQAItems.push(newItem);
            }

            resetQAForm();
            saveQAState();
        });
    }

    // Backup & Export
    const exportBtn = document.getElementById('export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const payload = {
                version: "4.1.0",
                settings: currentSettings,
                customCommands: currentCustomCommands,
                quickLinks: currentQuickLinks,
                quickAccessItems: currentQAItems,
                customAscii: localStorage.getItem('customAscii') || null
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const downloadUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = "asciitab_v2_backup.json";
            a.click();
            URL.revokeObjectURL(downloadUrl);
        });
    }

    const importInput = document.getElementById('import-input');
    if (importInput) {
        importInput.addEventListener('change', e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                try {
                    const data = JSON.parse(ev.target.result);
                    if (data.settings) setSafeStorage('settings', data.settings);
                    if (data.customCommands) setSafeStorage('customCommands', data.customCommands);
                    if (data.quickLinks) setSafeStorage('quickLinks', data.quickLinks);
                    if (data.quickAccessItems) setSafeStorage('quickAccessItems', data.quickAccessItems);
                    if (data.customAscii) localStorage.setItem('customAscii', data.customAscii);
                    alert("Preferences imported successfully!");
                    window.location.reload();
                } catch (err) {
                    alert("Invalid JSON configuration file: " + err.message);
                }
            };
            reader.readAsText(file);
        });
    }

    // Safe Defaults Reset
    const resetSettingsBtn = document.getElementById('reset-settings-btn');
    if (resetSettingsBtn) {
        resetSettingsBtn.addEventListener('click', () => {
            if (confirm("Restore default preferences? (Your custom commands, quick links, and shortcuts will be preserved)")) {
                currentSettings = Object.assign({}, defaultSettings);
                setSafeStorage('settings', currentSettings);
                populateForm();
                showSaveNotice();
            }
        });
    }

    // Factory Reset
    const resetAllBtn = document.getElementById('reset-all-btn');
    if (resetAllBtn) {
        resetAllBtn.addEventListener('click', () => {
            if (confirm("Factory reset all AsciiTab data? This will clear all settings, custom commands, and links.")) {
                localStorage.clear();
                window.location.reload();
            }
        });
    }

    // Listen for storage changes from other tabs to keep in sync
    window.addEventListener('storage', (e) => {
        if (e.key === 'settings' || e.key === 'customCommands' || e.key === 'quickLinks') {
            currentSettings = Object.assign({}, defaultSettings, getSafeStorage('settings', {}));
            currentCustomCommands = getSafeStorage('customCommands', defaultCustomCommands);
            currentQuickLinks = getSafeStorage('quickLinks', defaultQuickLinks);
            populateForm();
        }
        if (e.key === 'quickAccessItems') {
            currentQAItems = getSafeStorage('quickAccessItems', []);
            renderQAList();
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    populateForm();
    renderQAList();
    setupEventListeners();
    initSidebarNav();
});

function initSidebarNav() {
    const navItems = document.querySelectorAll('.nav-item[data-section]');
    const content = document.getElementById('settings-content');

    // Click: scroll section into view and mark active
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.dataset.section;
            const section = document.getElementById(targetId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Scroll-spy: update active nav item as user scrolls
    if (content) {
        content.addEventListener('scroll', () => {
            let current = null;
            navItems.forEach(item => {
                const section = document.getElementById(item.dataset.section);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    const contentRect = content.getBoundingClientRect();
                    if (rect.top - contentRect.top <= 60) {
                        current = item;
                    }
                }
            });
            if (current) {
                navItems.forEach(n => n.classList.remove('active'));
                current.classList.add('active');
            }
        }, { passive: true });
    }
}

