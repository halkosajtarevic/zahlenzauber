(function () {
    'use strict';

    var STORAGE_KEY = 'zahlenzauber.v1';
    var PROFILES_KEY = 'zahlenzauber.v2';
    var SESSION_GOAL = 10;
    var MIN_SPACE = 3;
    var MAX_SPACE = 1000;
    var PRESETS = [5, 6, 10, 20, 50, 100];
    var PUBLIC_APP_URL = 'https://halkosajtarevic.github.io/zahlenzauber/';
    var TRANSFER_PREFIX = 'ZZ1_';
    var LEVEL_STEP = 25;
    var MODE_KEYS = ['pyramid', 'house', 'equations', 'profi', 'classicPyramid', 'houseProfi', 'neighbors', 'compare', 'numberLine'];
    var LOOK_COLOR_KEYS = ['hair', 'skin', 'glasses', 'headwear', 'backpack', 'shirt', 'companion'];
    var LOOK_PATTERNS = ['auto', 'plain', 'stripes', 'dots', 'stars', 'rainbow'];
    var VISUAL_MODES = ['dots', 'dice', 'apples', 'pears', 'digits'];
    var DICE_PIPS = {
        1: [4],
        2: [0, 8],
        3: [0, 4, 8],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8]
    };

    var CATEGORIES = [
        { id: 'hairStyle', label: 'Frisur' },
        { id: 'hairColor', label: 'Haarfarbe' },
        { id: 'skin', label: 'Hautfarbe' },
        { id: 'glasses', label: 'Brille' },
        { id: 'headwear', label: 'Kopf' },
        { id: 'backpack', label: 'Rucksack' },
        { id: 'shirt', label: 'Shirt' },
        { id: 'companion', label: 'Begleiter' }
    ];

    var GENDERS = [
        { id: 'girl', label: 'Mädchen' },
        { id: 'boy', label: 'Junge' }
    ];

    var GENDER_HAIR = {
        girl: 'hair_long',
        boy: 'hair_short'
    };

    var DEFAULT_EQUIPPED = {
        hairStyle: 'hair_short',
        hairColor: 'color_brown',
        skin: 'skin_light',
        glasses: 'glasses_none',
        headwear: 'headwear_none',
        backpack: 'backpack_none',
        shirt: 'shirt_teal',
        companion: 'companion_none'
    };

    var ITEMS = [
        { id: 'hair_short', cat: 'hairStyle', label: 'Kurz', price: 0, minLevel: 0, color: null },
        { id: 'hair_bob', cat: 'hairStyle', label: 'Bob', price: 0, minLevel: 0, color: null },
        { id: 'hair_long', cat: 'hairStyle', label: 'Lang', price: 0, minLevel: 0, color: null },
        { id: 'hair_curly', cat: 'hairStyle', label: 'Lockig', price: 60, minLevel: 0, color: null },
        { id: 'hair_pony', cat: 'hairStyle', label: 'Pferdeschwanz', price: 60, minLevel: 0, color: null },
        { id: 'hair_spiky', cat: 'hairStyle', label: 'Frech', price: 45, minLevel: 0, color: null },
        { id: 'hair_bun', cat: 'hairStyle', label: 'Dutt', price: 70, minLevel: 0, color: null },

        { id: 'color_brown', cat: 'hairColor', label: 'Braun', price: 0, minLevel: 0, color: '#6B4A2F' },
        { id: 'color_black', cat: 'hairColor', label: 'Schwarz', price: 0, minLevel: 0, color: '#2E2A33' },
        { id: 'color_blonde', cat: 'hairColor', label: 'Blond', price: 0, minLevel: 0, color: '#E8C36A' },
        { id: 'color_red', cat: 'hairColor', label: 'Rot', price: 30, minLevel: 0, color: '#C9532F' },
        { id: 'color_blue', cat: 'hairColor', label: 'Blau', price: 45, minLevel: 0, color: '#3E7BFA' },
        { id: 'color_pink', cat: 'hairColor', label: 'Pink', price: 50, minLevel: 0, color: '#F062A8' },
        { id: 'color_green', cat: 'hairColor', label: 'Grün', price: 45, minLevel: 0, color: '#37A96B' },

        { id: 'skin_light', cat: 'skin', label: 'Hell', price: 0, minLevel: 0, color: '#FFE0C7' },
        { id: 'skin_medium', cat: 'skin', label: 'Mittel', price: 0, minLevel: 0, color: '#F0C19A' },
        { id: 'skin_tan', cat: 'skin', label: 'Gebräunt', price: 0, minLevel: 0, color: '#D79A6A' },
        { id: 'skin_brown', cat: 'skin', label: 'Braun', price: 0, minLevel: 0, color: '#B1754A' },
        { id: 'skin_deep', cat: 'skin', label: 'Dunkel', price: 0, minLevel: 0, color: '#7C4B2F' },

        { id: 'glasses_none', cat: 'glasses', label: 'Ohne', price: 0, minLevel: 0, color: null },
        { id: 'glasses_round', cat: 'glasses', label: 'Rund', price: 0, minLevel: 0, color: '#6C4DF6' },
        { id: 'glasses_sun', cat: 'glasses', label: 'Sonnenbrille', price: 0, minLevel: 0, color: '#2E2A33' },
        { id: 'glasses_square', cat: 'glasses', label: 'Eckig', price: 0, minLevel: 0, color: '#00A88B' },
        { id: 'glasses_star', cat: 'glasses', label: 'Sternenbrille', price: 0, minLevel: 0, color: '#FFC93C' },
        { id: 'glasses_heart', cat: 'glasses', label: 'Herzbrille', price: 0, minLevel: 0, color: '#F062A8' },

        { id: 'headwear_none', cat: 'headwear', label: 'Ohne', price: 0, minLevel: 0, color: null },
        { id: 'headwear_bow', cat: 'headwear', label: 'Spangerl', price: 30, minLevel: 0, color: '#FF7A59' },
        { id: 'headwear_cap_red', cat: 'headwear', label: 'Rote Cap', price: 40, minLevel: 0, color: '#E5484D' },
        { id: 'headwear_cap_blue', cat: 'headwear', label: 'Blaue Cap', price: 40, minLevel: 0, color: '#3E7BFA' },
        { id: 'headwear_beanie', cat: 'headwear', label: 'Haube', price: 45, minLevel: 0, color: '#00A88B' },
        { id: 'headwear_party', cat: 'headwear', label: 'Partyhut', price: 50, minLevel: 0, color: '#FF7A59' },
        { id: 'headwear_crown', cat: 'headwear', label: 'Krone', price: 120, minLevel: 3, color: '#FFC93C' },

        { id: 'backpack_none', cat: 'backpack', label: 'Ohne', price: 0, minLevel: 0, color: null },
        { id: 'backpack_red', cat: 'backpack', label: 'Rot', price: 45, minLevel: 0, color: '#E5484D' },
        { id: 'backpack_blue', cat: 'backpack', label: 'Blau', price: 45, minLevel: 0, color: '#3E7BFA' },
        { id: 'backpack_green', cat: 'backpack', label: 'Grün', price: 45, minLevel: 0, color: '#2EBB6B' },
        { id: 'backpack_rainbow', cat: 'backpack', label: 'Regenbogen', price: 90, minLevel: 0, color: null },
        { id: 'backpack_space', cat: 'backpack', label: 'Weltraum', price: 120, minLevel: 3, color: '#2E2A33' },

        { id: 'shirt_teal', cat: 'shirt', label: 'Türkis', price: 0, minLevel: 0, color: '#00A88B' },
        { id: 'shirt_red', cat: 'shirt', label: 'Rot', price: 25, minLevel: 0, color: '#E5484D' },
        { id: 'shirt_yellow', cat: 'shirt', label: 'Gelb', price: 25, minLevel: 0, color: '#FFC93C' },
        { id: 'shirt_purple', cat: 'shirt', label: 'Lila', price: 30, minLevel: 0, color: '#6C4DF6' },
        { id: 'shirt_green', cat: 'shirt', label: 'Grün', price: 25, minLevel: 0, color: '#2EBB6B' },
        { id: 'shirt_star', cat: 'shirt', label: 'Sternen-Shirt', price: 60, minLevel: 0, color: '#3E7BFA' },
        { id: 'shirt_rainbow', cat: 'shirt', label: 'Regenbogen', price: 80, minLevel: 0, color: null },

        { id: 'companion_none', cat: 'companion', label: 'Ohne', price: 0, minLevel: 0, color: null },
        { id: 'companion_bear', cat: 'companion', label: 'Teddy', price: 50, minLevel: 0, color: '#B97745' },
        { id: 'companion_bunny', cat: 'companion', label: 'Hase', price: 55, minLevel: 0, color: '#F3D6DC' },
        { id: 'companion_cat', cat: 'companion', label: 'Katze', price: 70, minLevel: 0, color: '#F09A4A' },
        { id: 'companion_dog', cat: 'companion', label: 'Hund', price: 75, minLevel: 0, color: '#A97142' },
        { id: 'companion_dragon', cat: 'companion', label: 'Drache', price: 120, minLevel: 3, color: '#39A96B' }
    ];

    var ITEM_BY_ID = {};
    var ITEMS_BY_CAT = {};
    ITEMS.forEach(function (item) {
        ITEM_BY_ID[item.id] = item;
        if (!ITEMS_BY_CAT[item.cat]) ITEMS_BY_CAT[item.cat] = [];
        ITEMS_BY_CAT[item.cat].push(item);
    });

    var RAINBOW = ['#E5484D', '#FF8A3D', '#FFC93C', '#2EBB6B', '#3E7BFA', '#8B5CF6'];

    var LOOK_PALETTE = [
        '#6C4DF6', '#FF7A59', '#00A88B', '#3E7BFA', '#E5484D', '#FFC93C',
        '#F062A8', '#2EBB6B', '#8B5CF6', '#FF8A3D', '#00B8D9', '#A3E635',
        '#FB7185', '#F97316', '#14B8A6', '#6366F1', '#D946EF', '#0EA5E9',
        '#84CC16', '#F59E0B'
    ];

    var LOOK_NAMES = [
        'Sternen-Look', 'Wolken-Look', 'Regenbogen-Look', 'Polar-Look',
        'Zucker-Look', 'Galaxie-Look', 'Dschungel-Look', 'Sonnen-Look',
        'Eis-Look', 'Feuer-Look', 'Blüten-Look', 'Nebel-Look',
        'Kometen-Look', 'Seifenblasen-Look', 'Mondlicht-Look', 'Karamell-Look',
        'Ozean-Look', 'Wald-Look', 'Schneeflocken-Look', 'Konfetti-Look'
    ];

    var DAILY_QUESTS = [
        { title: '10 erste richtige Antworten', target: 10, progress: function (d) { return d.firstTry; } },
        { title: 'Eine perfekte Runde', target: 1, progress: function (d) { return d.perfect; } },
        { title: '3 verschiedene Modi', target: 3, progress: function (d) { return d.modes.length; } }
    ];

    var MASTERY_MODES = [
        { key: 'pyramid', label: 'Zerlegung' },
        { key: 'house', label: 'Zahlenhaus' },
        { key: 'equations', label: 'Rechnungen' },
        { key: 'profi', label: 'Profi' },
        { key: 'classicPyramid', label: 'Pyramide' },
        { key: 'houseProfi', label: 'Haus-Profi' },
        { key: 'neighbors', label: 'Nachbarn' },
        { key: 'compare', label: 'Vergleichen' },
        { key: 'numberLine', label: 'Zahlenstrahl' }
    ];

    function clampInt(value, min, max, fallback) {
        var number = Number(value);
        if (!isFinite(number)) return fallback;
        return Math.max(min, Math.min(max, Math.round(number)));
    }

    function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function shuffle(array) {
        for (var i = array.length - 1; i > 0; i--) {
            var j = randInt(0, i);
            var temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }
        return array;
    }

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function genderId(value) {
        for (var i = 0; i < GENDERS.length; i++) {
            if (GENDERS[i].id === value) return value;
        }
        return 'girl';
    }

    function genderLabel(value) {
        var id = genderId(value);
        for (var i = 0; i < GENDERS.length; i++) {
            if (GENDERS[i].id === id) return GENDERS[i].label;
        }
        return 'Mädchen';
    }

    function starsText(n) {
        return n === 1 ? '1 Stern' : n + ' Sterne';
    }

    function profileLevel(profile) {
        return 1 + Math.floor((profile.firstTryCorrect || 0) / LEVEL_STEP);
    }

    function level() {
        return profileLevel(state);
    }

    function correctInLevel() {
        return (state.firstTryCorrect || 0) % LEVEL_STEP;
    }

    function todayKey() {
        var d = new Date();
        function pad(n) { return n < 10 ? '0' + n : String(n); }
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    function defaultLook() {
        return { colors: {}, shirtPattern: 'auto', backpackPattern: 'auto' };
    }

    function normalizeLook(raw) {
        var look = defaultLook();
        if (raw && typeof raw === 'object') {
            var colors = raw.colors && typeof raw.colors === 'object' ? raw.colors : {};
            LOOK_COLOR_KEYS.forEach(function (key) {
                var value = colors[key];
                if (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)) {
                    look.colors[key] = value.toLowerCase();
                }
            });
            if (LOOK_PATTERNS.indexOf(raw.shirtPattern) !== -1) look.shirtPattern = raw.shirtPattern;
            if (LOOK_PATTERNS.indexOf(raw.backpackPattern) !== -1) look.backpackPattern = raw.backpackPattern;
        }
        return look;
    }

    function cloneLook(look) {
        return normalizeLook(look);
    }

    function withLook(equipped, look) {
        var config = Object.assign({}, equipped);
        config.look = look || defaultLook();
        return config;
    }

    function itemPreviewConfig(category, itemId) {
        var previewLook = cloneLook(state.look);
        var colorKey = {
            hairStyle: 'hair', hairColor: 'hair', skin: 'skin',
            glasses: 'glasses', headwear: 'headwear', backpack: 'backpack',
            shirt: 'shirt', companion: 'companion'
        }[category];
        if (colorKey && previewLook.colors[colorKey]) delete previewLook.colors[colorKey];
        if (category === 'shirt') previewLook.shirtPattern = 'auto';
        if (category === 'backpack') previewLook.backpackPattern = 'auto';
        var config = withLook(state.equipped, previewLook);
        config[category] = itemId;
        return config;
    }

    function normalizeDaily(raw) {
        var today = todayKey();
        var daily = { date: today, firstTry: 0, perfect: 0, modes: [], claimed: [false, false, false] };
        if (raw && typeof raw === 'object' && raw.date === today) {
            daily.firstTry = clampInt(raw.firstTry, 0, 1000000000, 0);
            daily.perfect = clampInt(raw.perfect, 0, 1000000000, 0);
            if (Object.prototype.toString.call(raw.modes) === '[object Array]') {
                raw.modes.forEach(function (mode) {
                    if (MODE_KEYS.indexOf(mode) !== -1 && daily.modes.indexOf(mode) === -1) daily.modes.push(mode);
                });
            }
            if (Object.prototype.toString.call(raw.claimed) === '[object Array]') {
                for (var i = 0; i < 3; i++) daily.claimed[i] = raw.claimed[i] === true;
            }
        }
        return daily;
    }

    function normalizeMastery(raw) {
        var mastery = {};
        if (raw && typeof raw === 'object') {
            MODE_KEYS.forEach(function (key) {
                if (raw[key] && typeof raw[key] === 'object') {
                    mastery[key] = {
                        seen: clampInt(raw[key].seen, 0, 1000000000, 0),
                        firstTry: clampInt(raw[key].firstTry, 0, 1000000000, 0)
                    };
                }
            });
        }
        return mastery;
    }

    function normalizeSavedLooks(raw) {
        var looks = [];
        if (Object.prototype.toString.call(raw) !== '[object Array]') return looks;
        var seen = {};
        raw.slice(-200).forEach(function (item, index) {
            if (!item || typeof item !== 'object') return;
            var id = typeof item.id === 'string' && item.id ? item.id : 'look' + Date.now().toString(36) + index;
            if (seen[id]) id += '-' + index;
            seen[id] = true;
            looks.push({
                id: id,
                name: cleanProfileName(item.name) || 'Look',
                look: normalizeLook(item.look || item),
                createdAt: Number(item.createdAt) || Date.now()
            });
        });
        return looks;
    }

    function ensureDaily() {
        var today = todayKey();
        if (!state.daily || state.daily.date !== today) {
            state.daily = normalizeDaily(null);
            saveState();
        }
    }

    function isFree(item) {
        return item.price <= 0 && item.minLevel <= 0;
    }

    function isOwned(item) {
        return isFree(item) || state.owned.indexOf(item.id) !== -1;
    }

    function newProfileId() {
        return 'p' + Date.now().toString(36) + Math.floor(Math.random() * 100000).toString(36);
    }

    function cleanProfileName(value) {
        return String(value || '').replace(/\s+/g, ' ').trim().slice(0, 20);
    }

    function defaultState() {
        return {
            stars: 0,
            totalCorrect: 0,
            totalWrong: 0,
            bestStreak: 0,
            firstTryCorrect: 0,
            numberSpace: 6,
            gender: 'girl',
            onboarded: false,
            owned: [],
            equipped: Object.assign({}, DEFAULT_EQUIPPED),
            look: defaultLook(),
            savedLooks: [],
            mastery: {},
            daily: normalizeDaily(null),
            lastVisualMode: null,
            voiceEnabled: true
        };
    }

    function normalizeProfile(raw, fallbackName) {
        var base = defaultState();
        var source = raw && typeof raw === 'object' ? raw : {};
        base.id = typeof source.id === 'string' && source.id ? source.id : newProfileId();
        base.name = cleanProfileName(source.name) || cleanProfileName(fallbackName) || 'Kind';
        var created = Number(source.createdAt);
        base.createdAt = isFinite(created) && created > 0 ? created : Date.now();

        base.stars = clampInt(source.stars, 0, 1000000000, 0);
        base.totalCorrect = clampInt(source.totalCorrect, 0, 1000000000, 0);
        base.totalWrong = clampInt(source.totalWrong, 0, 1000000000, 0);
        base.bestStreak = clampInt(source.bestStreak, 0, 1000000000, 0);
        base.firstTryCorrect = clampInt(source.firstTryCorrect, 0, 1000000000, base.totalCorrect);
        base.numberSpace = clampInt(source.numberSpace, MIN_SPACE, MAX_SPACE, 6);
        base.gender = genderId(source.gender);
        base.onboarded = source.onboarded === true;
        base.look = normalizeLook(source.look);
        base.savedLooks = normalizeSavedLooks(source.savedLooks);
        base.mastery = normalizeMastery(source.mastery);
        base.daily = normalizeDaily(source.daily);
        base.lastVisualMode = VISUAL_MODES.indexOf(source.lastVisualMode) !== -1
            ? source.lastVisualMode : null;
        base.voiceEnabled = source.voiceEnabled !== false;

        if (Object.prototype.toString.call(source.owned) === '[object Array]') {
            var seen = {};
            source.owned.forEach(function (id) {
                if (ITEM_BY_ID[id] && !seen[id]) {
                    seen[id] = true;
                    base.owned.push(id);
                }
            });
        }

        if (source.equipped && typeof source.equipped === 'object') {
            Object.keys(DEFAULT_EQUIPPED).forEach(function (cat) {
                var id = source.equipped[cat];
                var item = ITEM_BY_ID[id];
                if (item && item.cat === cat && (isFree(item) || base.owned.indexOf(id) !== -1)) {
                    base.equipped[cat] = id;
                }
            });
        }
        return base;
    }

    function loadProfileRoot() {
        var rawRoot = null;
        try {
            rawRoot = JSON.parse(localStorage.getItem(PROFILES_KEY) || 'null');
        } catch (e) {
            rawRoot = null;
        }
        if (rawRoot && Object.prototype.toString.call(rawRoot.profiles) === '[object Array]'
                && rawRoot.profiles.length) {
            var profiles = rawRoot.profiles.map(function (profile, index) {
                return normalizeProfile(profile, 'Kind ' + (index + 1));
            });
            var seenIds = {};
            profiles.forEach(function (profile) {
                if (seenIds[profile.id]) profile.id = newProfileId();
                seenIds[profile.id] = true;
            });
            var active = profiles[0];
            for (var i = 0; i < profiles.length; i++) {
                if (profiles[i].id === rawRoot.activeId) {
                    active = profiles[i];
                    break;
                }
            }
            return { activeId: active.id, profiles: profiles };
        }

        var legacy = null;
        try {
            legacy = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        } catch (e) {
            legacy = null;
        }
        if (legacy && typeof legacy === 'object') {
            var migrated = normalizeProfile(legacy, 'Kind 1');
            return { activeId: migrated.id, profiles: [migrated] };
        }

        var first = normalizeProfile(null, 'Kind 1');
        return { activeId: first.id, profiles: [first] };
    }

    function saveState() {
        if (!state || !profileRoot) return;
        profileRoot.activeId = state.id;
        var found = false;
        for (var i = 0; i < profileRoot.profiles.length; i++) {
            if (profileRoot.profiles[i].id === state.id) {
                profileRoot.profiles[i] = state;
                found = true;
                break;
            }
        }
        if (!found) profileRoot.profiles.push(state);
        try {
            localStorage.setItem(PROFILES_KEY, JSON.stringify(profileRoot));
        } catch (e) {
            /* Speicher voll oder deaktiviert */
        }
        if (window.__zahlenzauber) window.__zahlenzauber.state = state;
    }

    function setActiveProfile(profile) {
        state = profile;
        profileRoot.activeId = profile.id;
        if (window.__zahlenzauber) window.__zahlenzauber.state = state;
    }

    function findProfile(id) {
        for (var i = 0; i < profileRoot.profiles.length; i++) {
            if (profileRoot.profiles[i].id === id) return profileRoot.profiles[i];
        }
        return null;
    }

    function profileLabel(profile) {
        return cleanProfileName(profile && profile.name) || 'Kind';
    }

    function uniqueProfileName(baseName) {
        var name = cleanProfileName(baseName) || 'Kind';
        var existing = {};
        profileRoot.profiles.forEach(function (profile) {
            existing[profileLabel(profile).toLowerCase()] = true;
        });
        if (!existing[name.toLowerCase()]) return name;
        var counter = 2;
        while (existing[(name + ' ' + counter).toLowerCase()]) counter++;
        return name + ' ' + counter;
    }

    function uniqueProfileNameFor(profile, baseName) {
        var name = cleanProfileName(baseName) || 'Kind';
        var existing = {};
        profileRoot.profiles.forEach(function (other) {
            if (other.id !== profile.id) existing[profileLabel(other).toLowerCase()] = true;
        });
        if (!existing[name.toLowerCase()]) return name;
        var counter = 2;
        while (existing[(name + ' ' + counter).toLowerCase()]) counter++;
        return name + ' ' + counter;
    }

    var profileRoot = loadProfileRoot();
    var state = profileRoot.profiles[0];
    for (var initialProfile = 0; initialProfile < profileRoot.profiles.length; initialProfile++) {
        if (profileRoot.profiles[initialProfile].id === profileRoot.activeId) {
            state = profileRoot.profiles[initialProfile];
            break;
        }
    }
    saveState();

    var screen = 'home';
    var selectedCategory = 'hairStyle';
    var onboardHairTouched = false;
    var game = null;
    var modalState = { open: false, dismissible: true };
    var toastTimer = null;
    var deferredPrompt = null;
    var updateRegistration = null;
    var updateReloading = false;

    function $(selector, root) {
        return (root || document).querySelector(selector);
    }

    function icon(name, extraClass) {
        return '<svg class="icon ' + (extraClass || '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
    }

    /* ---------------- audio & haptics ---------------- */

    var audioCtx = null;

    function ensureAudio() {
        try {
            var AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            if (!audioCtx) audioCtx = new AC();
            if (audioCtx.state === 'suspended') audioCtx.resume();
        } catch (e) {
            audioCtx = null;
        }
    }

    function tone(freq, duration, type, volume, delay) {
        if (!audioCtx) return;
        try {
            var start = audioCtx.currentTime + (delay || 0);
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.type = type || 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(volume || 0.05, start + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(start);
            osc.stop(start + duration + 0.03);
        } catch (e) {
            /* ignore */
        }
    }

    function soundCorrect() {
        ensureAudio();
        tone(660, 0.12, 'sine', 0.05, 0);
        tone(880, 0.13, 'sine', 0.05, 0.10);
    }

    function soundWrong() {
        ensureAudio();
        tone(240, 0.18, 'triangle', 0.04, 0);
    }

    function soundLevel() {
        ensureAudio();
        [523, 659, 784, 1046].forEach(function (f, i) {
            tone(f, 0.16, 'sine', 0.05, i * 0.11);
        });
    }

    function vibrate(pattern) {
        try {
            if (navigator.vibrate) navigator.vibrate(pattern);
        } catch (e) {
            /* ignore */
        }
    }

    var speechSupported = ('speechSynthesis' in window) && ('SpeechSynthesisUtterance' in window);
    var speechUnlocked = false;
    var autoSpeakTimer = null;
    var currentSpokenText = '';
    var lastSpokenText = '';

    function speakText(text, force) {
        if (!speechSupported || !text) return;
        if (!force && state.voiceEnabled === false) return;
        try {
            if (autoSpeakTimer) {
                clearTimeout(autoSpeakTimer);
                autoSpeakTimer = null;
            }
            window.speechSynthesis.cancel();
            var utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'de-DE';
            utterance.rate = 0.9;
            utterance.pitch = 1;
            var voices = window.speechSynthesis.getVoices();
            for (var i = 0; i < voices.length; i++) {
                var lang = (voices[i].lang || '').toLowerCase();
                if (lang.indexOf('de') === 0) {
                    utterance.voice = voices[i];
                    break;
                }
            }
            lastSpokenText = text;
            window.speechSynthesis.speak(utterance);
        } catch (e) { /* ignore */ }
    }

    function stopSpeech() {
        if (autoSpeakTimer) {
            clearTimeout(autoSpeakTimer);
            autoSpeakTimer = null;
        }
        lastSpokenText = '';
        if (!speechSupported) return;
        try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }

    function maybeSpeak(text, delay) {
        currentSpokenText = text || '';
        if (!speechSupported || !speechUnlocked || state.voiceEnabled === false) return;
        if (!text || text === lastSpokenText) return;
        if (autoSpeakTimer) clearTimeout(autoSpeakTimer);
        autoSpeakTimer = setTimeout(function () {
            autoSpeakTimer = null;
            speakText(text, false);
        }, delay || 320);
    }

    /* ---------------- avatar drawing ---------------- */

    var avatarCounter = 0;

    function hexToRgb(hex) {
        var clean = String(hex || '').replace('#', '');
        if (clean.length === 3) {
            clean = clean.split('').map(function (c) { return c + c; }).join('');
        }
        var value = parseInt(clean, 16);
        if (isNaN(value)) return { r: 0, g: 0, b: 0 };
        return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255 };
    }

    function rgbToHex(r, g, b) {
        function part(v) {
            var n = Math.max(0, Math.min(255, Math.round(v)));
            return (n < 16 ? '0' : '') + n.toString(16);
        }
        return '#' + part(r) + part(g) + part(b);
    }

    function shade(hex, factor) {
        var c = hexToRgb(hex);
        return 'rgb(' + Math.min(255, Math.round(c.r * factor)) + ','
            + Math.min(255, Math.round(c.g * factor)) + ','
            + Math.min(255, Math.round(c.b * factor)) + ')';
    }

    function rgba(hex, alpha) {
        var c = hexToRgb(hex);
        return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
    }

    function itemColor(id, fallback) {
        var item = ITEM_BY_ID[id];
        return item && item.color ? item.color : fallback;
    }

    function starPathD(cx, cy, outer, inner, points) {
        var d = '';
        var step = Math.PI / points;
        var angle = -Math.PI / 2;
        for (var i = 0; i < points * 2; i++) {
            var r = (i % 2 === 0) ? outer : inner;
            var x = cx + Math.cos(angle) * r;
            var y = cy + Math.sin(angle) * r;
            d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
            angle += step;
        }
        return d + 'Z';
    }

    function heartPathD(cx, cy, size) {
        return 'M' + cx + ' ' + (cy + size * 0.72)
            + ' C' + (cx - size * 1.25) + ' ' + (cy - size * 0.10)
            + ' ' + (cx - size * 0.62) + ' ' + (cy - size * 0.95)
            + ' ' + cx + ' ' + (cy - size * 0.28)
            + ' C' + (cx + size * 0.62) + ' ' + (cy - size * 0.95)
            + ' ' + (cx + size * 1.25) + ' ' + (cy - size * 0.10)
            + ' ' + cx + ' ' + (cy + size * 0.72) + ' Z';
    }

    function avatarSvg(cfg, options) {
        var uid = 'av' + (++avatarCounter);
        var look = cfg.look || {};
        var lookColors = look.colors || {};
        function colorFor(key, id, fallback) {
            return lookColors[key] || itemColor(id, fallback);
        }
        var hair = colorFor('hair', cfg.hairColor, '#6B4A2F');
        var skin = colorFor('skin', cfg.skin, '#FFE0C7');
        var shirt = colorFor('shirt', cfg.shirt, '#00A88B');
        var backpack = colorFor('backpack', cfg.backpack, '#3E7BFA');
        var parts = [];
        var defs = [];

        function add(s) { parts.push(s); }
        function E(cx, cy, rx, ry, fill, attrs) {
            return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry
                + '" fill="' + fill + '" ' + (attrs || '') + '/>';
        }
        function C(cx, cy, r, fill, attrs) {
            return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" '
                + (attrs || '') + '/>';
        }
        function R(x, y, w, h, r, fill, attrs) {
            return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h
                + '" rx="' + r + '" fill="' + fill + '" ' + (attrs || '') + '/>';
        }
        function P(d, fill, attrs) {
            return '<path d="' + d + '" fill="' + fill + '" ' + (attrs || '') + '/>';
        }

        /* backpack (behind body) */
        if (cfg.backpack !== 'backpack_none') {
            var bpPattern = look.backpackPattern || 'auto';
            if (bpPattern === 'auto') {
                if (cfg.backpack === 'backpack_rainbow') bpPattern = 'rainbow';
                else if (cfg.backpack === 'backpack_space') bpPattern = 'space';
                else bpPattern = 'plain';
            }
            var bpAccent = shade(backpack, 1.35);
            var bpDark = shade(backpack, 0.86);
            var pocketColor = bpPattern === 'rainbow' ? '#6C4DF6'
                : (bpPattern === 'space' ? '#1F1B2E' : bpDark);

            defs.push('<clipPath id="' + uid + '-bp"><rect x="31" y="136" width="138" height="72" rx="20"/></clipPath>');
            add(R(31, 136, 138, 72, 20, backpack));

            if (bpPattern === 'rainbow') {
                add('<g clip-path="url(#' + uid + '-bp)">');
                for (var bi = 0; bi < RAINBOW.length; bi++) {
                    add(R(31 + bi * 23, 136, 23, 72, 0, RAINBOW[bi]));
                }
                add('</g>');
            } else if (bpPattern === 'space') {
                add('<g clip-path="url(#' + uid + '-bp)">');
                var bpStars = [
                    [44, 152, 2.4], [62, 144, 1.6], [144, 150, 2.0],
                    [160, 172, 1.6], [50, 188, 1.8], [134, 180, 2.4]
                ];
                bpStars.forEach(function (s) { add(C(s[0], s[1], s[2], '#FFD84D')); });
                add(C(152, 164, 1.2, '#C8DCFF'));
                add('</g>');
            } else if (bpPattern === 'stripes') {
                add('<g clip-path="url(#' + uid + '-bp)">');
                for (var bsi = 0; bsi < 6; bsi += 2) {
                    add(R(31, 136 + bsi * 12, 138, 12, 0, bpAccent));
                }
                add('</g>');
            } else if (bpPattern === 'dots') {
                add('<g clip-path="url(#' + uid + '-bp)">');
                var bpDots = [
                    [48, 152, 3.2], [78, 148, 3.6], [112, 154, 3.1], [146, 150, 3.5],
                    [60, 176, 3.4], [96, 170, 3.8], [134, 178, 3.3], [158, 186, 3.1],
                    [45, 196, 3.2], [110, 196, 3.5]
                ];
                bpDots.forEach(function (d) { add(C(d[0], d[1], d[2], bpAccent)); });
                add('</g>');
            } else if (bpPattern === 'stars') {
                add('<g clip-path="url(#' + uid + '-bp)">');
                var bpStarPositions = [
                    [48, 152, 5], [82, 148, 6], [118, 152, 5.4], [152, 148, 6.2],
                    [62, 178, 5.6], [100, 172, 6.8], [138, 178, 5.8], [160, 190, 5],
                    [44, 198, 4.8], [112, 198, 5.6]
                ];
                bpStarPositions.forEach(function (sp) {
                    add(P(starPathD(sp[0], sp[1], sp[2], sp[2] * 0.44, 5), bpAccent));
                });
                add('</g>');
            }

            add('<rect x="31" y="136" width="138" height="72" rx="20" fill="none" stroke="'
                + (bpPattern === 'rainbow' ? '#FFFFFF' : shade(backpack, 0.80)) + '" stroke-width="2.4"/>');
            add(R(68, 168, 64, 29, 8, pocketColor));
            if (bpPattern === 'space') {
                add(R(68, 160, 64, 8, 4, 'rgba(255,255,255,0.35)'));
            }
        }

        /* neck */
        add(R(89.6, 108, 20.8, 38, 6, skin));
        add(R(89.6, 108, 20.8, 9, 6, shade(skin, 0.94)));

        /* shirt */
        var shirtPattern = look.shirtPattern || 'auto';
        if (shirtPattern === 'auto') {
            if (cfg.shirt === 'shirt_rainbow') shirtPattern = 'rainbow';
            else if (cfg.shirt === 'shirt_star') shirtPattern = 'singleStar';
            else shirtPattern = 'plain';
        }
        var shirtAccent = shade(shirt, 1.38);
        var shirtNeedsClip = shirtPattern === 'rainbow' || shirtPattern === 'stripes'
            || shirtPattern === 'dots' || shirtPattern === 'stars';
        if (shirtNeedsClip) {
            defs.push('<clipPath id="' + uid + '-shirt"><rect x="49" y="135" width="102" height="80" rx="34"/></clipPath>');
        }

        add(R(49, 135, 102, 80, 34, shirt));
        if (shirtPattern === 'rainbow') {
            add('<g clip-path="url(#' + uid + '-shirt)">');
            for (var si = 0; si < RAINBOW.length; si++) {
                add(R(49, 135 + si * 13.4, 102, 13.4, 0, RAINBOW[si]));
            }
            add('</g>');
        } else if (shirtPattern === 'stripes') {
            add('<g clip-path="url(#' + uid + '-shirt)">');
            for (var ssi = 0; ssi < 6; ssi += 2) {
                add(R(49, 135 + ssi * 13.4, 102, 13.4, 0, shirtAccent));
            }
            add('</g>');
        } else if (shirtPattern === 'dots') {
            add('<g clip-path="url(#' + uid + '-shirt)">');
            var shirtDots = [
                [66, 152, 3.2], [92, 148, 3.6], [120, 154, 3.1], [144, 150, 3.4],
                [74, 174, 3.4], [104, 168, 3.8], [134, 176, 3.3],
                [64, 196, 3.2], [96, 190, 3.6], [130, 196, 3.4]
            ];
            shirtDots.forEach(function (d) { add(C(d[0], d[1], d[2], shirtAccent)); });
            add('</g>');
        } else if (shirtPattern === 'stars') {
            add('<g clip-path="url(#' + uid + '-shirt)">');
            var shirtStars = [
                [65, 154, 5], [95, 148, 6], [126, 152, 5.2], [146, 160, 4.6],
                [78, 176, 5.4], [110, 170, 6.4], [138, 180, 5.2],
                [63, 196, 4.8], [96, 192, 5.6], [130, 198, 4.8]
            ];
            shirtStars.forEach(function (sp) {
                add(P(starPathD(sp[0], sp[1], sp[2], sp[2] * 0.44, 5), shirtAccent));
            });
            add('</g>');
        } else if (shirtPattern === 'singleStar') {
            add(P(starPathD(100, 166, 17, 7.4, 5), '#FFD84D',
                'stroke="' + shade('#FFD84D', 0.85) + '" stroke-width="1.6"'));
        }
        add('<rect x="49" y="135" width="102" height="80" rx="34" fill="none" stroke="'
            + (shirtPattern === 'rainbow' ? '#FFFFFF' : shade(shirt, 0.86)) + '" stroke-width="2.4"/>');
        add(P('M89 135 Q100 147 111 135 L108 135 Q100 142 92 135 Z', shade(shirt, 0.80)));

        /* backpack straps */
        if (cfg.backpack !== 'backpack_none') {
            var strapPattern = look.backpackPattern || 'auto';
            if (strapPattern === 'auto') {
                if (cfg.backpack === 'backpack_rainbow') strapPattern = 'rainbow';
                else if (cfg.backpack === 'backpack_space') strapPattern = 'space';
                else strapPattern = 'plain';
            }
            var strap = strapPattern === 'rainbow' ? '#6C4DF6'
                : (strapPattern === 'space' ? '#1F1B2E' : shade(backpack, 0.78));
            add(R(63, 138, 12, 66, 5.6, strap));
            add(R(125, 138, 12, 66, 5.6, strap));
            add(R(64.4, 172, 9.2, 8, 2.4, shade(strap, 1.35)));
            add(R(126.4, 172, 9.2, 8, 2.4, shade(strap, 1.35)));
        }

        /* hair behind head */
        var style = cfg.hairStyle || 'hair_short';
        if (style === 'hair_bob') {
            add(E(100, 78, 46, 43, hair));
        } else if (style === 'hair_long') {
            add(E(100, 79, 47, 44, hair));
            add(E(59.5, 110, 11.5, 50, hair));
            add(E(140.5, 110, 11.5, 50, hair));
        } else if (style === 'hair_curly') {
            add(E(100, 66.5, 44, 31.5, hair));
            var puffs = [
                [63, 55, 12.4], [57, 73, 12], [62, 91, 11.2],
                [79, 45, 12.4], [100, 40, 13.2], [121, 45, 12.4],
                [137, 55, 12.4], [143, 73, 12], [138, 91, 11.2]
            ];
            puffs.forEach(function (p) { add(C(p[0], p[1], p[2], hair)); });
        } else if (style === 'hair_pony') {
            add(E(157.5, 77, 17.5, 26, hair));
            add(E(100, 66, 43, 31, hair));
            add(C(142, 72, 5.6, '#FF7A59'));
        } else if (style === 'hair_spiky') {
            add(E(100, 65, 44, 30, hair));
            add('<polygon points="58,56 67,23 79,47 92,19 104,46 117,21 129,48 140,26 143,58" fill="' + hair + '"/>');
        } else if (style === 'hair_bun') {
            add(E(100, 66, 44, 31, hair));
            add(E(100, 33, 19, 19, hair));
        } else {
            add(E(100, 66, 43, 31, hair));
        }

        /* ears + head */
        add(C(57.4, 87.6, 6.4, skin));
        add(C(142.6, 87.6, 6.4, skin));
        add(C(57.4, 87.6, 2.8, shade(skin, 0.92)));
        add(C(142.6, 87.6, 2.8, shade(skin, 0.92)));
        add(E(100, 85, 40.4, 40, skin));

        /* fringe */
        if (style !== 'hair_spiky') {
            add(P('M62.4 63.6 C71 51 91 50 102 60.4 C115 51 131 53.6 137.2 63.6 '
                + 'L137.2 51.6 C121 38 79 38 62.4 51.6 Z', hair));
        }

        /* face */
        add('<line x1="81" y1="73.4" x2="92.4" y2="71.6" stroke="' + shade(hair, 0.72)
            + '" stroke-width="2.4" stroke-linecap="round"/>');
        add('<line x1="107.6" y1="71.6" x2="119" y2="73.4" stroke="' + shade(hair, 0.72)
            + '" stroke-width="2.4" stroke-linecap="round"/>');

        add(E(87.6, 82.4, 6, 6.6, '#FFFFFF'));
        add(E(112.4, 82.4, 6, 6.6, '#FFFFFF'));
        add(C(87.6, 83.2, 3.8, '#332A3D'));
        add(C(112.4, 83.2, 3.8, '#332A3D'));
        add(C(86.4, 81.6, 1.2, '#FFFFFF'));
        add(C(111.2, 81.6, 1.2, '#FFFFFF'));

        add('<path d="M97.2 90.4 Q100 92.6 102.8 90.4" fill="none" stroke="'
            + shade(skin, 0.80) + '" stroke-width="1.8" stroke-linecap="round"/>');
        add('<path d="M90.4 91 Q100 102 109.6 91" fill="none" stroke="#8C4A4A" stroke-width="2.8" stroke-linecap="round"/>');
        add(C(77, 92.6, 4.6, 'rgba(255,154,162,0.37)'));
        add(C(123, 92.6, 4.6, 'rgba(255,154,162,0.37)'));

        /* glasses */
        var glasses = cfg.glasses || 'glasses_none';
        if (glasses !== 'glasses_none') {
            var gcol = colorFor('glasses', glasses, '#6C4DF6');
            if (glasses === 'glasses_sun') {
                add(R(75, 73.2, 25.2, 18.8, 8, rgba(gcol, 0.86), 'stroke="' + gcol + '" stroke-width="2.8"'));
                add(R(99.8, 73.2, 25.2, 18.8, 8, rgba(gcol, 0.86), 'stroke="' + gcol + '" stroke-width="2.8"'));
                add('<line x1="99.8" y1="82" x2="100.2" y2="82" stroke="' + gcol + '" stroke-width="2.8"/>');
                add('<line x1="75" y1="82" x2="60" y2="80" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
                add('<line x1="125" y1="82" x2="140" y2="80" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
                add('<line x1="80" y1="78.4" x2="86.4" y2="76.2" stroke="rgba(255,255,255,0.6)" stroke-width="1.8" stroke-linecap="round"/>');
            } else if (glasses === 'glasses_round') {
                add(C(87.6, 82.4, 11.6, rgba(gcol, 0.20)));
                add(C(112.4, 82.4, 11.6, rgba(gcol, 0.20)));
                add('<circle cx="87.6" cy="82.4" r="11.6" fill="none" stroke="' + gcol + '" stroke-width="2.8"/>');
                add('<circle cx="112.4" cy="82.4" r="11.6" fill="none" stroke="' + gcol + '" stroke-width="2.8"/>');
                add('<line x1="99.2" y1="82.4" x2="100.8" y2="82.4" stroke="' + gcol + '" stroke-width="2.8"/>');
                add('<line x1="76" y1="82.4" x2="60.8" y2="80.4" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
                add('<line x1="124" y1="82.4" x2="139.2" y2="80.4" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
            } else if (glasses === 'glasses_square') {
                add(R(75, 73.2, 25.2, 18.8, 4.4, rgba(gcol, 0.20), 'stroke="' + gcol + '" stroke-width="2.8"'));
                add(R(99.8, 73.2, 25.2, 18.8, 4.4, rgba(gcol, 0.20), 'stroke="' + gcol + '" stroke-width="2.8"'));
                add('<line x1="99.8" y1="82" x2="100.2" y2="82" stroke="' + gcol + '" stroke-width="2.8"/>');
                add('<line x1="75" y1="82" x2="60" y2="80" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
                add('<line x1="125" y1="82" x2="140" y2="80" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
            } else if (glasses === 'glasses_star') {
                add(P(starPathD(87.6, 82.4, 13.2, 6, 5), rgba(gcol, 0.55), 'stroke="' + gcol + '" stroke-width="2.4"'));
                add(P(starPathD(112.4, 82.4, 13.2, 6, 5), rgba(gcol, 0.55), 'stroke="' + gcol + '" stroke-width="2.4"'));
                add('<line x1="76" y1="82.4" x2="60.8" y2="80.4" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
                add('<line x1="124" y1="82.4" x2="139.2" y2="80.4" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
            } else if (glasses === 'glasses_heart') {
                add(P(heartPathD(87.6, 82.4, 12), rgba(gcol, 0.50), 'stroke="' + gcol + '" stroke-width="2.4"'));
                add(P(heartPathD(112.4, 82.4, 12), rgba(gcol, 0.50), 'stroke="' + gcol + '" stroke-width="2.4"'));
                add('<line x1="76" y1="82.4" x2="60.8" y2="80.4" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
                add('<line x1="124" y1="82.4" x2="139.2" y2="80.4" stroke="' + gcol + '" stroke-width="2.8" stroke-linecap="round"/>');
            }
        }

        /* headwear */
        var headwear = cfg.headwear || 'headwear_none';
        if (headwear === 'headwear_bow') {
            var bow = colorFor('headwear', headwear, '#FF7A59');
            add('<polygon points="61,49 47,40 47,58" fill="' + bow + '"/>');
            add('<polygon points="61,49 75,40 75,58" fill="' + bow + '"/>');
            add(C(61, 49, 4.8, shade(bow, 0.85)));
        } else if (headwear === 'headwear_cap_red' || headwear === 'headwear_cap_blue') {
            var cap = colorFor('headwear', headwear, '#E5484D');
            add(P('M56.4 69 C58 27 142 27 143.6 69 Z', cap));
            add(R(60, 63, 101, 11.4, 5.6, shade(cap, 0.78)));
            add(C(100, 30, 4, shade(cap, 1.30)));
            add('<path d="M70 36 Q100 55 130 36" fill="none" stroke="' + shade(cap, 0.70) + '" stroke-width="1.8" stroke-linecap="round"/>');
        } else if (headwear === 'headwear_beanie') {
            var beanie = colorFor('headwear', headwear, '#00A88B');
            add(P('M56 66 C57 27 143 27 144 66 Z', beanie));
            add(R(55, 59, 90, 13, 5, shade(beanie, 0.80)));
            add(C(100, 21, 11.6, shade(beanie, 1.35)));
        } else if (headwear === 'headwear_party') {
            var party = colorFor('headwear', headwear, '#FF7A59');
            add('<polygon points="85,62 115,62 100,12" fill="' + party + '"/>');
            add(C(100, 14.4, 6, '#FFD84D'));
            add(C(96, 44, 2, '#FFFFFF'));
            add(C(105, 34, 1.8, '#FFFFFF'));
            add(C(102.4, 52, 1.6, '#FFFFFF'));
        } else if (headwear === 'headwear_crown') {
            var crown = colorFor('headwear', headwear, '#FFC93C');
            add('<polygon points="66,62 66,56 73,33 83,50 94,28 106,50 117,33 134,56 134,62" fill="'
                + crown + '" stroke="' + shade(crown, 0.75) + '" stroke-width="2" stroke-linejoin="round"/>');
            add(C(80, 57.6, 3, '#E5484D'));
            add(C(100, 57, 3.6, '#3E7BFA'));
            add(C(120, 57.6, 3, '#2EBB6B'));
        }

        /* companion: held plush or pet beside the avatar */
        var companion = cfg.companion || 'companion_none';
        if (companion === 'companion_bear') {
            var bear = colorFor('companion', companion, '#B97745');
            add(E(62, 182, 15, 18, bear));
            add(C(62, 160, 14, bear));
            add(C(50, 149, 6, bear));
            add(C(74, 149, 6, bear));
            add(C(50, 149, 3, shade(bear, 1.18)));
            add(C(74, 149, 3, shade(bear, 1.18)));
            add(E(62, 165, 8, 6, '#EBC8A6'));
            add(C(62, 162, 2.2, '#332A3D'));
            add(C(56, 157, 1.7, '#332A3D'));
            add(C(68, 157, 1.7, '#332A3D'));
            add(C(49, 177, 5, bear));
            add(C(75, 177, 5, bear));
            add(C(52, 196, 5, bear));
            add(C(72, 196, 5, bear));
            add(E(62, 186, 8, 10, shade(bear, 1.12)));
        } else if (companion === 'companion_bunny') {
            var bunny = colorFor('companion', companion, '#F3D6DC');
            add('<ellipse cx="54" cy="137" rx="5" ry="15" fill="' + bunny + '" transform="rotate(-12 54 137)"/>');
            add('<ellipse cx="70" cy="137" rx="5" ry="15" fill="' + bunny + '" transform="rotate(12 70 137)"/>');
            add('<ellipse cx="54" cy="137" rx="2.2" ry="9" fill="#F5A8BC" transform="rotate(-12 54 137)"/>');
            add('<ellipse cx="70" cy="137" rx="2.2" ry="9" fill="#F5A8BC" transform="rotate(12 70 137)"/>');
            add(E(62, 182, 14, 17, bunny));
            add(C(62, 161, 13, bunny));
            add(C(56, 158, 1.7, '#332A3D'));
            add(C(68, 158, 1.7, '#332A3D'));
            add(C(62, 164, 2, '#F062A8'));
            add('<line x1="52" y1="166" x2="58" y2="167" stroke="#8C6A72" stroke-width="1" stroke-linecap="round"/>');
            add('<line x1="52" y1="170" x2="58" y2="169" stroke="#8C6A72" stroke-width="1" stroke-linecap="round"/>');
            add('<line x1="72" y1="166" x2="66" y2="167" stroke="#8C6A72" stroke-width="1" stroke-linecap="round"/>');
            add('<line x1="72" y1="170" x2="66" y2="169" stroke="#8C6A72" stroke-width="1" stroke-linecap="round"/>');
            add(C(51, 181, 4.6, bunny));
            add(C(73, 181, 4.6, bunny));
        } else if (companion === 'companion_cat') {
            var cat = colorFor('companion', companion, '#F09A4A');
            add('<path d="M163 190 Q181 190 180 176" fill="none" stroke="' + cat + '" stroke-width="4" stroke-linecap="round"/>');
            add(E(150, 184, 14, 13, cat));
            add(C(150, 166, 12, cat));
            add('<polygon points="141,159 145,147 152,157" fill="' + cat + '"/>');
            add('<polygon points="159,159 155,147 148,157" fill="' + cat + '"/>');
            add('<polygon points="144,157 146,151 149,157" fill="#F7C6A0"/>');
            add('<polygon points="156,157 154,151 151,157" fill="#F7C6A0"/>');
            add(C(145, 164, 1.7, '#332A3D'));
            add(C(155, 164, 1.7, '#332A3D'));
            add('<polygon points="148,168 152,168 150,171" fill="#E36A7A"/>');
            add('<line x1="138" y1="169" x2="146" y2="170" stroke="#8C6A52" stroke-width="1" stroke-linecap="round"/>');
            add('<line x1="162" y1="169" x2="154" y2="170" stroke="#8C6A52" stroke-width="1" stroke-linecap="round"/>');
        } else if (companion === 'companion_dog') {
            var dog = colorFor('companion', companion, '#A97142');
            add(E(150, 184, 15, 13, dog));
            add(C(150, 166, 13, dog));
            add('<ellipse cx="138" cy="167" rx="4.4" ry="9" fill="' + shade(dog, 0.78) + '"/>');
            add('<ellipse cx="162" cy="167" rx="4.4" ry="9" fill="' + shade(dog, 0.78) + '"/>');
            add(E(150, 172, 7, 5, '#E9D3B8'));
            add(C(150, 169, 2.2, '#332A3D'));
            add(C(145, 163, 1.7, '#332A3D'));
            add(C(155, 163, 1.7, '#332A3D'));
            add('<path d="M148 175 Q150 179 152 175" fill="none" stroke="#E36A7A" stroke-width="2" stroke-linecap="round"/>');
        } else if (companion === 'companion_dragon') {
            var dragon = colorFor('companion', companion, '#39A96B');
            add('<path d="M137 179 Q124 168 131 156 Q136 168 145 173 Z" fill="' + shade(dragon, 0.82) + '"/>');
            add('<path d="M163 179 Q176 168 169 156 Q164 168 155 173 Z" fill="' + shade(dragon, 0.82) + '"/>');
            add(E(150, 184, 14, 12, dragon));
            add(C(150, 165, 12, dragon));
            add('<polygon points="143,157 146,148 150,156" fill="' + shade(dragon, 1.25) + '"/>');
            add('<polygon points="157,157 154,148 150,156" fill="' + shade(dragon, 1.25) + '"/>');
            add(E(150, 170, 7, 5, shade(dragon, 1.16)));
            add(C(145, 163, 1.7, '#332A3D'));
            add(C(155, 163, 1.7, '#332A3D'));
            add(C(150, 168, 1.4, '#332A3D'));
            add('<path d="M140 186 Q126 188 131 197" fill="none" stroke="' + dragon + '" stroke-width="4" stroke-linecap="round"/>');
        }

        return '<svg class="avatar-svg" viewBox="0 0 200 200" role="img" aria-label="Avatar" xmlns="http://www.w3.org/2000/svg">'
            + (defs.length ? '<defs>' + defs.join('') + '</defs>' : '')
            + parts.join('') + '</svg>';
    }

    /* ---------------- home ---------------- */

    function showToast(message) {
        var toast = $('#toast');
        toast.textContent = message;
        toast.classList.remove('hidden');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.add('hidden');
        }, 2200);
    }

    function buildSpaceChips() {
        var current = state.numberSpace;
        var html = '';
        var presetFound = false;
        PRESETS.forEach(function (value) {
            if (value === current) presetFound = true;
            html += '<button type="button" class="chip' + (value === current ? ' selected' : '')
                + '" data-space="' + value + '">' + value + '</button>';
        });
        if (!presetFound) {
            html += '<button type="button" class="chip selected" data-space="' + current + '">' + current + '</button>';
        }
        html += '<button type="button" class="chip" data-custom-space="1">Eigene</button>';
        return html;
    }

    function renderHome() {
        ensureDaily();
        $('#homeCoins').textContent = state.stars;
        $('#homeProfileName').textContent = profileLabel(state);
        $('#homeAvatar').innerHTML = avatarSvg(withLook(state.equipped, state.look));
        var lvl = level();
        var inLevel = correctInLevel();
        $('#homeLevel').textContent = genderLabel(state.gender) + ' · Level ' + lvl;
        $('#levelBar').style.width = (inLevel / 10 * 100) + '%';
        $('#levelHint').textContent = inLevel + ' / ' + LEVEL_STEP + ' erste richtige Antworten bis Level ' + (lvl + 1);
        $('#currentSpace').textContent = state.numberSpace;
        $('#spaceChips').innerHTML = buildSpaceChips();
        $('#statsText').textContent = state.totalCorrect + ' richtig · ' + (state.firstTryCorrect || 0) + ' beim ersten Versuch · Beste Serie: ' + state.bestStreak;
        renderDailyQuests();
        renderMastery();
    }

    function setNumberSpace(value) {
        var next = clampInt(value, MIN_SPACE, MAX_SPACE, state.numberSpace);
        if (next === state.numberSpace) return;
        state.numberSpace = next;
        saveState();
        renderHome();
        showToast('Zahlenraum ' + next);
    }

    function masteryTier(record) {
        if (!record || record.seen < 10) return null;
        var rate = record.firstTry / record.seen;
        if (record.seen >= 30 && rate >= 0.95) return 'gold';
        if (record.seen >= 20 && rate >= 0.85) return 'silber';
        if (rate >= 0.70) return 'bronze';
        return null;
    }

    function renderMastery() {
        var labels = { bronze: 'Bronze', silber: 'Silber', gold: 'Gold' };
        var html = '';
        MASTERY_MODES.forEach(function (mode) {
            var record = state.mastery[mode.key] || { seen: 0, firstTry: 0 };
            var tier = masteryTier(record);
            var percent = record.seen ? Math.round(record.firstTry / record.seen * 100) : 0;
            html += '<div class="mastery-item">'
                + '<div class="mastery-info"><strong>' + mode.label + '</strong><span>'
                + (record.seen
                    ? record.firstTry + ' / ' + record.seen + ' beim ersten Versuch (' + percent + '%)'
                    : 'Noch keine Aufgaben')
                + '</span></div>'
                + '<span class="mastery-tier ' + (tier || '') + '">'
                + (tier ? labels[tier] : '–') + '</span></div>';
        });
        $('#masteryList').innerHTML = html;
    }

    function renderDailyQuests() {
        ensureDaily();
        var html = '';
        DAILY_QUESTS.forEach(function (quest, index) {
            var progress = Math.min(quest.target, quest.progress(state.daily));
            var done = progress >= quest.target;
            var claimed = state.daily.claimed[index];
            var percent = quest.target > 0 ? Math.round(progress / quest.target * 100) : 0;
            html += '<div class="quest-item' + (done ? ' done' : '') + '">'
                + '<div class="quest-info"><strong>' + quest.title + '</strong><span>'
                + progress + ' / ' + quest.target + '</span>'
                + '<div class="quest-bar"><span style="width:' + percent + '%"></span></div></div>'
                + (claimed
                    ? '<span class="quest-claimed">Erledigt</span>'
                    : (done
                        ? '<button type="button" class="btn primary small quest-open" data-quest-claim="'
                            + index + '">Truhe öffnen</button>'
                        : ''))
                + '</div>';
        });
        $('#dailyQuests').innerHTML = html;
    }

    function generateRandomLook() {
        function pick(list) { return list[randInt(0, list.length - 1)]; }
        var colors = {};
        ['hair', 'shirt', 'headwear', 'backpack', 'glasses', 'companion'].forEach(function (key) {
            colors[key] = pick(LOOK_PALETTE);
        });
        return normalizeLook({
            colors: colors,
            shirtPattern: pick(['plain', 'stripes', 'dots', 'stars', 'rainbow']),
            backpackPattern: pick(['plain', 'stripes', 'dots', 'stars', 'rainbow'])
        });
    }

    function generateLookName() {
        return LOOK_NAMES[randInt(0, LOOK_NAMES.length - 1)];
    }

    function addSavedLook(look, name) {
        var item = {
            id: 'look' + newProfileId(),
            name: cleanProfileName(name) || 'Look',
            look: cloneLook(look),
            createdAt: Date.now()
        };
        state.savedLooks.push(item);
        if (state.savedLooks.length > 200) state.savedLooks.shift();
        saveState();
        return item;
    }

    function applyLook(look, showAvatar) {
        state.look = cloneLook(look);
        saveState();
        closeModal();
        if (showAvatar) {
            openAvatar();
        } else if (screen === 'avatar') {
            renderAvatarScreen();
        } else {
            renderHome();
        }
        showToast('Look ausgewählt');
    }

    function applySavedLook(id) {
        for (var i = 0; i < state.savedLooks.length; i++) {
            if (state.savedLooks[i].id === id) {
                applyLook(state.savedLooks[i].look, false);
                return;
            }
        }
    }

    function showChest(look, name) {
        var body = '<div class="workshop-preview">' + avatarSvg(withLook(state.equipped, look)) + '</div>'
            + '<p>Du hast einen neuen Look gefunden: <strong>' + escapeHtml(name) + '</strong></p>'
            + '<p class="muted small">Er ist unter „Meine Looks“ gespeichert.</p>';
        openModal({
            title: 'Truhe geöffnet!',
            body: body,
            actions: [
                { label: 'Später', variant: 'ghost', onClick: closeModal },
                { label: 'Anziehen', variant: 'primary', onClick: function () { applyLook(look, true); } }
            ]
        });
    }

    function claimQuest(index) {
        ensureDaily();
        var quest = DAILY_QUESTS[index];
        if (!quest || state.daily.claimed[index]) return;
        if (quest.progress(state.daily) < quest.target) return;
        var look = generateRandomLook();
        var name = generateLookName();
        addSavedLook(look, name);
        state.daily.claimed[index] = true;
        saveState();
        renderHome();
        showChest(look, name);
    }

    function renderSavedLooks() {
        var grid = $('#looksGrid');
        if (!grid) return;
        if (!state.savedLooks.length) {
            grid.innerHTML = '<p class="muted small empty-looks">Noch keine Looks – öffne Truhen oder speichere in der Werkstatt.</p>';
            return;
        }
        var html = '';
        state.savedLooks.slice().reverse().forEach(function (saved) {
            html += '<button type="button" class="item-card" data-look-id="' + escapeHtml(saved.id) + '">'
                + '<span class="item-avatar">' + avatarSvg(withLook(state.equipped, saved.look)) + '</span>'
                + '<span class="item-label">' + escapeHtml(saved.name) + '</span>'
                + '<span class="item-status selected">Anziehen</span></button>';
        });
        grid.innerHTML = html;
    }

    function baseColorFor(key) {
        switch (key) {
            case 'hair': return itemColor(state.equipped.hairColor, '#6B4A2F');
            case 'skin': return itemColor(state.equipped.skin, '#FFE0C7');
            case 'glasses': return itemColor(state.equipped.glasses, '#6C4DF6');
            case 'headwear': return itemColor(state.equipped.headwear, '#FF7A59');
            case 'backpack': return itemColor(state.equipped.backpack, '#3E7BFA');
            case 'shirt': return itemColor(state.equipped.shirt, '#00A88B');
            case 'companion': return itemColor(state.equipped.companion, '#B97745');
        }
        return '#CCCCCC';
    }

    function effectiveColorFor(key) {
        if (state.look && state.look.colors && state.look.colors[key]) return state.look.colors[key];
        return baseColorFor(key);
    }

    function openWorkshop() {
        var draft = cloneLook(state.look);
        var labels = {
            hair: 'Haare', skin: 'Haut', shirt: 'Shirt', headwear: 'Kopf',
            backpack: 'Rucksack', glasses: 'Brille', companion: 'Begleiter'
        };
        var patternLabels = {
            auto: 'Automatisch', plain: 'Einfarbig', stripes: 'Streifen',
            dots: 'Punkte', stars: 'Sterne', rainbow: 'Regenbogen'
        };
        var patternOptions = function (selected) {
            return LOOK_PATTERNS.map(function (pattern) {
                return '<option value="' + pattern + '"' + (pattern === selected ? ' selected' : '') + '>'
                    + patternLabels[pattern] + '</option>';
            }).join('');
        };

        var body = '<div class="workshop-preview" id="workshopPreview"></div><div class="workshop-grid">';
        LOOK_COLOR_KEYS.forEach(function (key) {
            body += '<div class="workshop-color-row"><label for="wsColor-' + key + '">' + labels[key]
                + '</label><input type="color" id="wsColor-' + key + '" data-ws-color="' + key
                + '" value="' + effectiveColorFor(key) + '"></div>';
        });
        body += '<div class="workshop-pattern-row"><label for="wsShirtPattern">Shirt-Muster</label>'
            + '<select id="wsShirtPattern">' + patternOptions(draft.shirtPattern) + '</select></div>';
        body += '<div class="workshop-pattern-row"><label for="wsBackpackPattern">Rucksack-Muster</label>'
            + '<select id="wsBackpackPattern">' + patternOptions(draft.backpackPattern) + '</select></div>';
        body += '</div><div class="workshop-body-actions">'
            + '<button type="button" class="btn ghost small" id="wsRandom">Zufall</button>'
            + '<button type="button" class="btn ghost small" id="wsReset">Zurücksetzen</button>'
            + '</div>';

        function updatePreview() {
            var preview = $('#workshopPreview');
            if (preview) preview.innerHTML = avatarSvg(withLook(state.equipped, draft));
        }

        function syncControls() {
            var inputs = document.querySelectorAll('[data-ws-color]');
            for (var i = 0; i < inputs.length; i++) {
                var key = inputs[i].getAttribute('data-ws-color');
                inputs[i].value = draft.colors[key] || baseColorFor(key);
            }
            var shirt = $('#wsShirtPattern');
            var backpack = $('#wsBackpackPattern');
            if (shirt) shirt.value = draft.shirtPattern || 'auto';
            if (backpack) backpack.value = draft.backpackPattern || 'auto';
        }

        function applyDraft(save) {
            state.look = cloneLook(draft);
            if (save) {
                addSavedLook(state.look, generateLookName());
                showToast('Look gespeichert');
            } else {
                showToast('Look angezogen');
            }
            saveState();
            closeModal();
            if (screen === 'avatar') renderAvatarScreen();
            else renderHome();
        }

        openModal({
            title: 'Werkstatt',
            body: body,
            actions: [
                { label: 'Abbrechen', variant: 'ghost', onClick: closeModal },
                { label: 'Speichern', variant: 'tonal', onClick: function () { applyDraft(true); } },
                { label: 'Anwenden', variant: 'primary', onClick: function () { applyDraft(false); } }
            ],
            onOpen: function () {
                updatePreview();
                syncControls();
                var inputs = document.querySelectorAll('[data-ws-color]');
                for (var i = 0; i < inputs.length; i++) {
                    inputs[i].addEventListener('input', function () {
                        draft.colors[this.getAttribute('data-ws-color')] = this.value;
                        updatePreview();
                    });
                }
                var shirt = $('#wsShirtPattern');
                var backpack = $('#wsBackpackPattern');
                if (shirt) {
                    shirt.addEventListener('change', function () {
                        draft.shirtPattern = this.value;
                        updatePreview();
                    });
                }
                if (backpack) {
                    backpack.addEventListener('change', function () {
                        draft.backpackPattern = this.value;
                        updatePreview();
                    });
                }
                var random = $('#wsRandom');
                if (random) {
                    random.addEventListener('click', function () {
                        draft = generateRandomLook();
                        syncControls();
                        updatePreview();
                    });
                }
                var reset = $('#wsReset');
                if (reset) {
                    reset.addEventListener('click', function () {
                        draft = defaultLook();
                        syncControls();
                        updatePreview();
                    });
                }
            }
        });
    }

    function showNumberSpaceModal() {
        openModal({
            title: 'Eigener Zahlenraum',
            body: '<p class="muted">Wähle eine Zahl zwischen ' + MIN_SPACE + ' und ' + MAX_SPACE + '.</p>'
                + '<input id="spaceInput" class="text-input" type="number" inputmode="numeric" '
                + 'min="' + MIN_SPACE + '" max="' + MAX_SPACE + '" value="' + state.numberSpace + '">',
            actions: [
                { label: 'Abbrechen', variant: 'ghost', onClick: closeModal },
                {
                    label: 'OK',
                    variant: 'primary',
                    onClick: function () {
                        var input = $('#spaceInput');
                        var value = clampInt(input.value, -1, 100000, -1);
                        if (value < MIN_SPACE || value > MAX_SPACE) {
                            input.classList.add('invalid');
                            setTimeout(function () { input.classList.remove('invalid'); }, 450);
                            input.focus();
                            return;
                        }
                        closeModal();
                        setNumberSpace(value);
                    }
                }
            ],
            onOpen: function () {
                var input = $('#spaceInput');
                if (input) {
                    input.focus();
                    try { input.select(); } catch (e) { /* ignore */ }
                }
            }
        });
    }

    /* ---------------- onboarding ---------------- */

    function freeOrOwnedItems(cat) {
        return ITEMS_BY_CAT[cat].filter(function (item) {
            return isFree(item) || state.owned.indexOf(item.id) !== -1;
        });
    }

    function showOnboarding() {
        onboardHairTouched = state.equipped.hairStyle !== DEFAULT_EQUIPPED.hairStyle;
        setScreen('onboarding');
        var nameInput = $('#onboardName');
        if (nameInput) nameInput.value = state.name || '';
        renderOnboarding();
    }

    function renderOnboarding() {
        $('#onboardAvatar').innerHTML = avatarSvg(withLook(state.equipped, state.look));
        $('#onboardGenderLabel').textContent = genderLabel(state.gender);

        var genderHtml = '';
        GENDERS.forEach(function (gender) {
            genderHtml += '<button type="button" class="chip'
                + (gender.id === state.gender ? ' selected' : '')
                + '" data-onboard-gender="' + gender.id + '">' + gender.label + '</button>';
        });
        $('#onboardGender').innerHTML = genderHtml;

        renderOnboardStrip('#onboardSkin', 'skin');
        renderOnboardStrip('#onboardHair', 'hairStyle');
        renderOnboardStrip('#onboardHairColor', 'hairColor');
        renderOnboardStrip('#onboardGlasses', 'glasses');
    }

    function renderOnboardStrip(selector, cat) {
        var items = freeOrOwnedItems(cat);
        var html = '';
        items.forEach(function (item) {
            var selected = state.equipped[cat] === item.id;
            var preview = itemPreviewConfig(cat, item.id);
            html += '<button type="button" class="onboard-card' + (selected ? ' selected' : '')
                + '" data-onboard-item="' + item.id + '" data-onboard-cat="' + cat + '">'
                + '<span class="avatar-box">' + avatarSvg(preview) + '</span>'
                + '<span class="onboard-card-label">' + escapeHtml(item.label) + '</span>'
                + '</button>';
        });
        $(selector).innerHTML = html;
    }

    function finishOnboarding() {
        var nameInput = $('#onboardName');
        state.name = uniqueProfileNameFor(state, nameInput ? nameInput.value : state.name);
        state.onboarded = true;
        saveState();
        soundCorrect();
        showHome();
        showToast('Viel Spaß beim Rechnen!');
    }

    function renderGenderTabs() {
        var html = '';
        GENDERS.forEach(function (gender) {
            html += '<button type="button" class="chip'
                + (gender.id === state.gender ? ' selected' : '')
                + '" data-gender="' + gender.id + '">' + gender.label + '</button>';
        });
        $('#genderTabs').innerHTML = html;
    }

    /* ---------------- profiles ---------------- */

    function createProfile() {
        saveState();
        var name = uniqueProfileName('Kind ' + (profileRoot.profiles.length + 1));
        var profile = normalizeProfile(null, name);
        profileRoot.profiles.push(profile);
        setActiveProfile(profile);
        saveState();
        closeModal();
        showOnboarding();
    }

    function switchProfile(id) {
        if (state && state.id === id) {
            closeModal();
            return;
        }
        saveState();
        var profile = findProfile(id);
        if (!profile) return;
        setActiveProfile(profile);
        saveState();
        closeModal();
        if (!state.onboarded) showOnboarding();
        else showHome();
    }

    function performDeleteProfile(id) {
        if (profileRoot.profiles.length <= 1) {
            closeModal();
            showToast('Mindestens ein Profil muss bleiben.');
            return;
        }
        var index = -1;
        for (var i = 0; i < profileRoot.profiles.length; i++) {
            if (profileRoot.profiles[i].id === id) {
                index = i;
                break;
            }
        }
        if (index < 0) return;
        var wasActive = profileRoot.profiles[index].id === state.id;
        profileRoot.profiles.splice(index, 1);
        if (wasActive) setActiveProfile(profileRoot.profiles[0]);
        saveState();
        closeModal();
        if (wasActive) {
            if (!state.onboarded) showOnboarding();
            else showHome();
        } else {
            openProfiles();
        }
        showToast('Profil gelöscht');
    }

    function confirmDeleteProfile(id) {
        if (profileRoot.profiles.length <= 1) {
            showToast('Mindestens ein Profil muss bleiben.');
            return;
        }
        var profile = findProfile(id);
        if (!profile) return;
        openModal({
            title: 'Profil löschen?',
            body: '<p><strong>' + escapeHtml(profileLabel(profile))
                + '</strong> und der gesamte Fortschritt werden gelöscht.</p>',
            actions: [
                { label: 'Abbrechen', variant: 'ghost', onClick: function () { openProfiles(); } },
                { label: 'Löschen', variant: 'danger', onClick: function () { performDeleteProfile(id); } }
            ]
        });
    }

    function openRenameProfile(id) {
        var profile = findProfile(id);
        if (!profile) return;
        openModal({
            title: 'Profil umbenennen',
            body: '<p class="muted">Wie soll das Profil heißen?</p>'
                + '<input id="renameInput" class="text-input" type="text" maxlength="20" '
                + 'autocomplete="off" value="' + escapeHtml(profileLabel(profile)) + '">',
            actions: [
                { label: 'Abbrechen', variant: 'ghost', onClick: openProfiles },
                {
                    label: 'Speichern',
                    variant: 'primary',
                    onClick: function () {
                        var input = $('#renameInput');
                        profile.name = uniqueProfileNameFor(profile, input ? input.value : profile.name);
                        saveState();
                        closeModal();
                        if (profile.id === state.id) renderHome();
                        openProfiles();
                    }
                }
            ],
            onOpen: function () {
                var input = $('#renameInput');
                if (input) {
                    input.focus();
                    try { input.select(); } catch (e) { /* ignore */ }
                }
            }
        });
    }

    function openProfiles() {
        var html = '<div class="profile-list">';
        profileRoot.profiles.forEach(function (profile) {
            var isActive = profile.id === state.id;
            var profileLevel = 1 + Math.floor((profile.firstTryCorrect || 0) / LEVEL_STEP);
            html += '<div class="profile-item' + (isActive ? ' active' : '') + '">'
                + '<div class="profile-avatar avatar-box">' + avatarSvg(withLook(profile.equipped, profile.look)) + '</div>'
                + '<div class="profile-meta">'
                + '<strong>' + escapeHtml(profileLabel(profile)) + '</strong>'
                + '<span>' + genderLabel(profile.gender) + ' · Level ' + profileLevel
                + ' · ' + starsText(profile.stars) + '</span>'
                + '</div>'
                + '<div class="profile-actions">'
                + (isActive
                    ? '<span class="profile-active">Aktiv</span>'
                    : '<button type="button" class="btn tonal small" data-profile-switch="'
                        + profile.id + '">Spielen</button>')
                + '<button type="button" class="btn ghost small" data-profile-rename="'
                + profile.id + '">Name</button>'
                + (profileRoot.profiles.length > 1
                    ? '<button type="button" class="btn ghost small" data-profile-delete="'
                        + profile.id + '">Löschen</button>'
                    : '')
                + '</div></div>';
        });
        html += '</div><button type="button" class="btn tonal" id="addProfileBtn">Neues Profil</button>';
        if (speechSupported) {
            html += '<label class="voice-toggle"><input type="checkbox" id="voiceToggle"'
                + (state.voiceEnabled !== false ? ' checked' : '')
                + '><span>Vorlesen automatisch</span></label>';
        }
        openModal({
            title: 'Profile',
            body: html,
            actions: [{ label: 'Fertig', variant: 'primary', onClick: closeModal }]
        });
    }

    /* ---------------- navigation ---------------- */

    function pushHistory(name) {
        if (window.history && history.pushState) {
            history.pushState({ screen: name }, '');
        }
    }

    function handlePopState(event) {
        var state = event.state || { screen: 'home' };
        var target = state.screen || 'home';
        if (modalState.open) closeModal();
        if (target === 'avatar') {
            setScreen('avatar');
            renderAvatarScreen();
            return;
        }
        clearGameTimer();
        stopSpeech();
        game = null;
        setScreen('home');
        renderHome();
    }



    function setScreen(name) {
        screen = name;
        $('#homeScreen').classList.toggle('hidden', name !== 'home');
        $('#gameScreen').classList.toggle('hidden', name !== 'game');
        $('#avatarScreen').classList.toggle('hidden', name !== 'avatar');
        $('#onboardingScreen').classList.toggle('hidden', name !== 'onboarding');
        document.body.classList.toggle('in-game', name === 'game');
        window.scrollTo(0, 0);
    }

    function showHome() {
        clearGameTimer();
        stopSpeech();
        game = null;
        if (window.history && history.state && history.state.screen && history.state.screen !== 'home') {
            history.back();
            setTimeout(function () {
                if (screen !== 'home') {
                    setScreen('home');
                    renderHome();
                }
            }, 180);
            return;
        }
        setScreen('home');
        renderHome();
    }

    function openAvatar() {
        ensureAudio();
        stopSpeech();
        selectedCategory = 'hairStyle';
        var wasAvatar = screen === 'avatar';
        setScreen('avatar');
        if (!wasAvatar) pushHistory('avatar');
        renderAvatarScreen();
    }

    function goBack() {
        if (modalState.open) {
            if (modalState.dismissible) closeModal();
            return true;
        }
        if (screen === 'game') {
            showHome();
            return true;
        }
        if (screen === 'avatar') {
            showHome();
            return true;
        }
        if (screen === 'onboarding') {
            return true;
        }
        return false;
    }

    window.androidBack = function () {
        return goBack() ? 'true' : 'false';
    };

    /* ---------------- avatar screen ---------------- */

    function renderAvatarScreen() {
        $('#avatarCoins').textContent = state.stars;
        $('#bigAvatar').innerHTML = avatarSvg(withLook(state.equipped, state.look));
        renderGenderTabs();

        var tabs = '';
        CATEGORIES.forEach(function (cat) {
            tabs += '<button type="button" class="chip' + (cat.id === selectedCategory ? ' selected' : '')
                + '" data-cat="' + cat.id + '">' + cat.label + '</button>';
        });
        $('#categoryTabs').innerHTML = tabs;

        var lvl = level();
        var html = '';
        ITEMS_BY_CAT[selectedCategory].forEach(function (item) {
            var owned = isOwned(item);
            var equipped = state.equipped[selectedCategory] === item.id;
            var cardClass = equipped ? ' equipped' : (owned ? ' owned' : '');
            var previewConfig = itemPreviewConfig(selectedCategory, item.id);

            var status;
            if (equipped) {
                status = '<span class="item-status selected">' + icon('check') + ' Ausgewählt</span>';
            } else if (owned) {
                status = '<span class="item-status">Schon da</span>';
            } else if (item.minLevel > lvl) {
                status = '<span class="item-status locked">' + icon('lock') + ' Level ' + item.minLevel + '</span>';
            } else {
                status = '<span class="item-status price">' + icon('star') + ' ' + item.price + '</span>';
            }

            html += '<button type="button" class="item-card' + cardClass + '" data-item="' + item.id
                + '" aria-label="' + escapeHtml(item.label) + '">'
                + '<span class="item-avatar">' + avatarSvg(previewConfig) + '</span>'
                + '<span class="item-label">' + escapeHtml(item.label) + '</span>'
                + status + '</button>';
        });
        $('#itemGrid').innerHTML = html;
        renderSavedLooks();
    }

    function onItemClicked(itemId) {
        var item = ITEM_BY_ID[itemId];
        if (!item) return;
        ensureAudio();

        if (isOwned(item)) {
            state.equipped[item.cat] = item.id;
            saveState();
            renderAvatarScreen();
            soundCorrect();
            vibrate(15);
            showToast(item.label + ' ausgewählt');
            return;
        }
        if (item.minLevel > level()) {
            showToast('Ab Level ' + item.minLevel);
            return;
        }
        var missing = item.price - state.stars;
        if (missing > 0) {
            showToast('Dir fehlen noch ' + starsText(missing) + '.');
            return;
        }
        openModal({
            title: 'Freischalten?',
            body: '<p><strong>' + escapeHtml(item.label) + '</strong> für ' + starsText(item.price)
                + ' freischalten?</p>',
            actions: [
                { label: 'Abbrechen', variant: 'ghost', onClick: closeModal },
                {
                    label: 'Freischalten',
                    variant: 'primary',
                    onClick: function () { purchase(item); }
                }
            ]
        });
    }

    function purchase(item) {
        if (state.stars < item.price || item.minLevel > level()) {
            closeModal();
            return;
        }
        state.stars -= item.price;
        if (state.owned.indexOf(item.id) === -1) state.owned.push(item.id);
        state.equipped[item.cat] = item.id;
        saveState();
        closeModal();
        renderAvatarScreen();
        soundCorrect();
        vibrate(20);
        showToast(item.label + ' freigeschaltet!');
    }

    /* ---------------- puzzles ---------------- */

    function makeClassicPyramid(n) {
        var base = n <= 6 ? 3 : (n <= 100 ? 4 : 5);
        var maxLeaf = Math.max(2, Math.ceil(n / Math.pow(2, base - 2)));
        var minTop = Math.max(2, Math.ceil(n / 3));
        var rows = null;
        var top = 0;

        for (var attempt = 0; attempt < 3000; attempt++) {
            rows = [];
            rows[base - 1] = [];
            for (var i = 0; i < base; i++) rows[base - 1].push(randInt(0, maxLeaf));
            for (var lvl = base - 2; lvl >= 0; lvl--) {
                rows[lvl] = [];
                for (var col = 0; col <= lvl; col++) {
                    rows[lvl][col] = rows[lvl + 1][col] + rows[lvl + 1][col + 1];
                }
            }
            top = rows[0][0];
            if (top >= minTop && top <= n) break;
        }

        if (top < minTop || top > n) {
            rows = [];
            for (var l = 0; l < base; l++) rows.push([]);
            rows[base - 1] = [];
            for (var k = 0; k < base; k++) rows[base - 1].push(0);
            rows[base - 1][0] = Math.max(2, Math.floor(n / 2));
            for (var lv = base - 2; lv >= 0; lv--) {
                rows[lv] = [];
                for (var c = 0; c <= lv; c++) {
                    rows[lv][c] = rows[lv + 1][c] + rows[lv + 1][c + 1];
                }
            }
        }

        var missing = [];
        var blocked = [];
        for (var r = 0; r < base; r++) {
            missing.push([]);
            blocked.push([]);
            for (var cc = 0; cc <= r; cc++) {
                missing[r].push(false);
                blocked[r].push(false);
            }
        }

        var desired = base === 3 ? randInt(1, 2) : randInt(2, 3);
        var cells = [];
        for (var levelIndex = 0; levelIndex < base; levelIndex++) {
            for (var column = 0; column <= levelIndex; column++) {
                cells.push([levelIndex, column]);
            }
        }
        shuffle(cells);

        var selected = 0;
        for (var ci = 0; ci < cells.length && selected < desired; ci++) {
            var rr = cells[ci][0];
            var ccol = cells[ci][1];
            if (blocked[rr][ccol]) continue;

            missing[rr][ccol] = true;
            selected++;

            if (rr > 0) {
                if (ccol - 1 >= 0) {
                    blocked[rr - 1][ccol - 1] = true;
                    blocked[rr][ccol - 1] = true;
                }
                if (ccol <= rr - 1) blocked[rr - 1][ccol] = true;
                if (ccol + 1 <= rr) blocked[rr][ccol + 1] = true;
            }
            if (rr + 1 < base) {
                blocked[rr + 1][ccol] = true;
                blocked[rr + 1][ccol + 1] = true;
            }
        }
        if (selected === 0) missing[base - 1][Math.floor(base / 2)] = true;

        var filled = [];
        for (var fr = 0; fr < base; fr++) {
            filled.push([]);
            for (var fc = 0; fc <= fr; fc++) filled[fr].push(false);
        }

        var puzzle = {
            kind: 'classicPyramid',
            numberSpace: n,
            rows: rows,
            missing: missing,
            filled: filled,
            base: base,
            activeRow: -1,
            activeCol: -1
        };
        selectNextClassic(puzzle);
        return puzzle;
    }

    function selectNextClassic(p) {
        for (var r = 0; r < p.base; r++) {
            for (var c = 0; c <= r; c++) {
                if (p.missing[r][c] && !p.filled[r][c]) {
                    p.activeRow = r;
                    p.activeCol = c;
                    return true;
                }
            }
        }
        p.activeRow = -1;
        p.activeCol = -1;
        return false;
    }

    function classicComplete(p) {
        for (var r = 0; r < p.base; r++) {
            for (var c = 0; c <= r; c++) {
                if (p.missing[r][c] && !p.filled[r][c]) return false;
            }
        }
        return true;
    }

    function classicAnswer(p) {
        if (p.activeRow < 0) return 0;
        return p.rows[p.activeRow][p.activeCol];
    }

    function classicPyramidSvg(p) {
        var W = 520;
        var pad = 10;
        var cellW = (W - pad * 2) / p.base;
        var cellH = Math.min(cellW * 0.80, 96);
        var gap = Math.min(cellW, cellH) * 0.07;
        var H = cellH * p.base + pad * 2;
        var startY = pad;
        var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet">';

        for (var row = 0; row < p.base; row++) {
            var count = row + 1;
            var rowWidth = count * cellW;
            var startX = (W - rowWidth) / 2;
            for (var col = 0; col < count; col++) {
                var x = startX + col * cellW + gap / 2;
                var y = startY + row * cellH + gap / 2;
                var w = cellW - gap;
                var h = cellH - gap;
                var rx = Math.min(cellW, cellH) * 0.18;
                var value = p.rows[row][col];
                var isMissing = p.missing[row][col];
                var isFilled = p.filled[row][col];
                var isActive = isMissing && !isFilled && row === p.activeRow && col === p.activeCol;
                var fill;
                var stroke;
                var strokeWidth;
                var textFill;
                var dash = '';
                var groupAttrs = '';

                if (isMissing && !isFilled) {
                    fill = isActive ? '#FFE9A8' : '#F4EEF9';
                    stroke = '#6C4DF6';
                    strokeWidth = isActive ? 4 : 2.5;
                    textFill = '#4B32C3';
                    dash = ' stroke-dasharray="8 6"';
                    groupAttrs = ' class="cell-missing" data-row="' + row + '" data-col="' + col + '"';
                } else if (isMissing) {
                    fill = '#D8F5E5';
                    stroke = '#2EBB6B';
                    strokeWidth = 2.5;
                    textFill = '#157A46';
                } else {
                    fill = ['#FFD7A8', '#FFC0CB', '#BFE8D8', '#C9D9FF', '#E0CCFF'][row % 5];
                    stroke = shade(fill, 0.88);
                    strokeWidth = 2;
                    textFill = '#332A3D';
                }

                var content;
                if (isMissing && !isFilled) {
                    var fontSize = Math.min(cellH * 0.52, (w * 0.72) / 0.62);
                    content = '<text x="' + (x + w / 2) + '" y="' + (y + h / 2)
                        + '" text-anchor="middle" dominant-baseline="central" font-size="' + fontSize
                        + '" fill="' + textFill + '">?</text>';
                } else {
                    content = svgNumberVisual(value, x + w / 2, y + h / 2,
                        w * 0.78, h * 0.62, visualModeNow(), textFill);
                }

                svg += '<g' + groupAttrs + '>'
                    + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h
                    + '" rx="' + rx + '" fill="' + fill + '" stroke="' + stroke
                    + '" stroke-width="' + strokeWidth + '"' + dash + '/>'
                    + content + '</g>';
            }
        }
        return svg + '</svg>';
    }

    function makeDecomp(n) {
        var maxTarget = Math.min(Math.max(3, n), 10);
        var target = randInt(3, maxTarget);
        var left = randInt(0, target);
        var right = target - left;
        return {
            kind: 'decomp',
            numberSpace: n,
            target: target,
            left: left,
            right: right,
            missingSlot: Math.random() < 0.5 ? 1 : 2,
            variant: Math.random() < 0.5 ? 'bond' : 'equation'
        };
    }

    function decompAnswer(p) {
        return p.missingSlot === 1 ? p.left : p.right;
    }

    function makeNumberSense(type, n) {
        var actual = type;
        if (type === 'mixed') actual = Math.random() < 0.5 ? 'neighbors' : 'compare';
        if (actual === 'compare') return makeCompare(n);
        return makeNeighbor(n);
    }

    function makeNeighbor(n) {
        var direction = Math.random() < 0.5 ? 'before' : 'after';
        var target;
        var answer;
        if (direction === 'before') {
            target = randInt(1, n);
            answer = target - 1;
        } else {
            target = randInt(0, Math.max(0, n - 1));
            answer = target + 1;
        }
        return {
            kind: 'neighbor',
            numberSpace: n,
            target: target,
            direction: direction,
            answer: answer
        };
    }

    function makeCompare(n) {
        var a = randInt(0, n);
        var b = randInt(0, n);
        var guard = 0;
        while (b === a && guard < 50) {
            b = randInt(0, n);
            guard++;
        }
        if (b === a) b = a === 0 ? 1 : a - 1;
        var ask = Math.random() < 0.5 ? 'greater' : 'smaller';
        return {
            kind: 'compare',
            numberSpace: n,
            a: a,
            b: b,
            ask: ask,
            answer: ask === 'greater' ? Math.max(a, b) : Math.min(a, b)
        };
    }

    function compareOptions(a, b, max) {
        var values = [a, b];
        var seen = {};
        seen[a] = true;
        seen[b] = true;
        var attempts = 0;
        while (values.length < 4 && attempts < 100) {
            attempts++;
            var value = randInt(0, max);
            if (!seen[value]) {
                seen[value] = true;
                values.push(value);
            }
        }
        while (values.length < 4) {
            for (var i = 0; i <= max && values.length < 4; i++) {
                if (!seen[i]) {
                    seen[i] = true;
                    values.push(i);
                }
            }
        }
        return shuffle(values);
    }

    function numberSenseHtml(p) {
        var mode = visualModeNow();
        if (p.kind === 'neighbor') {
            var target = numberVisualHtml(p.target, 'sense', mode);
            var question = '<span class="num-question">?</span>';
            var left = p.direction === 'before' ? question : target;
            var right = p.direction === 'after' ? question : target;
            return '<div class="number-sense">'
                + '<div class="sense-card' + (p.direction === 'before' ? ' missing' : '') + '">' + left + '</div>'
                + '<span class="sense-arrow">→</span>'
                + '<div class="sense-card' + (p.direction === 'after' ? ' missing' : '') + '">' + right + '</div>'
                + '</div>';
        }
        return '<div class="number-sense">'
            + '<div class="sense-card">' + numberVisualHtml(p.a, 'sense', mode) + '</div>'
            + '<span class="sense-vs">?</span>'
            + '<div class="sense-card">' + numberVisualHtml(p.b, 'sense', mode) + '</div>'
            + '</div>';
    }

    function makeNumberLine(n) {
        var maxTarget;
        if (n < 10) maxTarget = n;
        else if (n < 20) maxTarget = 9;
        else maxTarget = Math.min(n - 1, Math.floor(n / 10) * 10 - 1);
        var target = 1;
        var attempts = 0;
        do {
            target = randInt(1, Math.max(1, maxTarget));
            attempts++;
        } while (target % 10 === 0 && attempts < 200);
        if (target % 10 === 0) target = Math.max(1, maxTarget - 1);
        var lowerTen = Math.floor(target / 10) * 10;
        var upperTen = lowerTen + 10;
        var small = n < 20;
        var start;
        var end;
        if (small) {
            start = Math.max(0, target - 2);
            end = start + 4;
        } else {
            start = Math.max(0, target - 12);
            end = Math.min(Math.max(n, upperTen), start + 24);
        }
        var slots = [
            { id: 'prev', value: target - 1, filled: false },
            { id: 'next', value: target + 1, filled: false }
        ];
        if (!small) {
            slots.push({ id: 'lower', value: lowerTen, filled: false });
            slots.push({ id: 'upper', value: upperTen, filled: false });
        }
        return {
            kind: 'numberLine',
            numberSpace: n,
            target: target,
            lowerTen: lowerTen,
            upperTen: upperTen,
            start: start,
            end: end,
            slots: slots,
            active: 0
        };
    }

    function selectNextNumberLine(p) {
        for (var i = 0; i < p.slots.length; i++) {
            if (!p.slots[i].filled) {
                p.active = i;
                return true;
            }
        }
        p.active = -1;
        return false;
    }

    function numberLineComplete(p) {
        for (var i = 0; i < p.slots.length; i++) {
            if (!p.slots[i].filled) return false;
        }
        return true;
    }

    function numberLineAnswer(p) {
        return p.active >= 0 ? p.slots[p.active].value : 0;
    }

    function numberLineSvg(p) {
        var W = 560;
        var H = 400;
        var lineY = 240;
        var left = 28;
        var right = 532;
        var count = p.end - p.start + 1;
        var step = (right - left) / Math.max(1, count - 1);
        function xFor(value) { return left + (value - p.start) * step; }
        function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
        function line(x1, y1, x2, y2, color, width) {
            return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2
                + '" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"/>';
        }
        function text(x, y, value, size, color, weight) {
            return '<text x="' + x + '" y="' + y + '" text-anchor="middle" dominant-baseline="central"'
                + ' font-size="' + size + '" fill="' + color + '" font-weight="' + (weight || 700) + '">'
                + value + '</text>';
        }
        function slotBox(centerX, y, index, label, labelY) {
            var slot = p.slots[index];
            var w = 112;
            var h = 62;
            var x = centerX - w / 2;
            var active = p.active === index;
            var filled = slot.filled;
            var fill = filled ? '#D8F5E5' : (active ? '#FFE9A8' : '#FFF9F1');
            var stroke = filled ? '#2EBB6B' : '#6C4DF6';
            var dash = (!filled && !active) ? ' stroke-dasharray="8 6"' : '';
            var strokeWidth = active ? 3.5 : 2.5;
            var shown = filled ? slot.value : '?';
            var textColor = filled ? '#157A46' : '#4B32C3';
            var fontSize = String(slot.value).length >= 4 ? 22 : 28;
            return '<g class="nl-slot" data-nl-slot="' + slot.id + '">'
                + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h
                + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="'
                + strokeWidth + '"' + dash + '/>'
                + text(centerX, y + h / 2, shown, fontSize, textColor, 800)
                + text(centerX, labelY, label, 18, '#6F6478', 700)
                + '</g>';
        }

        var targetX = xFor(p.target);
        var prevX = clamp(targetX - 90, 70, W - 70);
        var nextX = clamp(targetX + 90, 70, W - 70);
        var lowerX = clamp(xFor(p.lowerTen), 70, W - 70);
        var upperX = clamp(xFor(p.upperTen), 70, W - 70);
        var showTens = p.slots.length > 2;
        var labelX = clamp(targetX, 64, W - 64);
        var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet">';

        svg += line(left, lineY, right, lineY, '#6F6478', 3);
        for (var v = p.start; v <= p.end; v++) {
            var x = xFor(v);
            var isTen = v % 10 === 0;
            var tickH = isTen ? 18 : 10;
            svg += line(x, lineY - tickH, x, lineY,
                isTen ? '#4B32C3' : '#B8AEC5', isTen ? 2.4 : 1.4);
        }

        svg += line(prevX, 112, xFor(p.target - 1), lineY - 14, 'rgba(108,77,246,0.35)', 2.5);
        svg += line(nextX, 112, xFor(p.target + 1), lineY - 14, 'rgba(108,77,246,0.35)', 2.5);
        if (showTens) {
            svg += line(lowerX, 286, xFor(p.lowerTen), lineY, 'rgba(108,77,246,0.35)', 2.5);
            svg += line(upperX, 286, xFor(p.upperTen), lineY, 'rgba(108,77,246,0.35)', 2.5);
        }
        svg += line(labelX, 166, targetX, lineY - 16, 'rgba(108,77,246,0.5)', 3);

        svg += '<circle cx="' + targetX + '" cy="' + lineY + '" r="6" fill="#6C4DF6"/>';
        svg += '<rect x="' + (labelX - 46) + '" y="124" width="92" height="42" rx="21"'
            + ' fill="#E7DEFF" stroke="#6C4DF6" stroke-width="2.5"/>';
        svg += text(labelX, 145, p.target, 30, '#4B32C3', 900);

        svg += slotBox(prevX, 50, 0, 'Vorgänger', 36);
        svg += slotBox(nextX, 50, 1, 'Nachfolger', 36);
        if (showTens) {
            svg += slotBox(lowerX, 286, 2, 'Nachbarzehner', 372);
            svg += slotBox(upperX, 286, 3, 'Nachbarzehner', 372);
        }
        return svg + '</svg>';
    }

    function makeHouse(n, wholeOnly) {
        var whole = randInt(2, n);
        var left = randInt(0, whole);
        var right = whole - left;
        return {
            kind: 'house',
            numberSpace: n,
            whole: whole,
            left: left,
            right: right,
            slot: wholeOnly ? 0 : randInt(1, 2)
        };
    }

    function houseAnswer(h) {
        if (h.slot === 0) return h.whole;
        if (h.slot === 1) return h.left;
        return h.right;
    }

    function resolveOperation(requestedOp, n) {
        var op = requestedOp || 'ADD';
        if (op === 'ADD_SUB') {
            return Math.random() < 0.5 ? 'ADD' : 'SUB';
        }
        if (op === 'MIXED') {
            var feasible = ['ADD', 'SUB'];
            if (n >= 4) {
                feasible.push('MUL');
                feasible.push('DIV');
            }
            return feasible[randInt(0, feasible.length - 1)];
        }
        if ((op === 'MUL' || op === 'DIV') && n < 4) return 'ADD';
        return op;
    }

    function makeEquationFact(op, n) {
        var a;
        var b;
        var result;
        if (op === 'SUB') {
            a = randInt(2, n);
            b = randInt(1, a);
            result = a - b;
        } else if (op === 'MUL') {
            var maxA = Math.floor(Math.sqrt(n));
            if (maxA < 2) return null;
            a = randInt(2, maxA);
            var maxB = Math.floor(n / a);
            if (maxB < 2) return null;
            b = randInt(2, maxB);
            result = a * b;
        } else if (op === 'DIV') {
            var maxQuotient = Math.floor(Math.sqrt(n));
            if (maxQuotient < 2) return null;
            result = randInt(2, maxQuotient);
            var maxDivisor = Math.floor(n / result);
            if (maxDivisor < 2) return null;
            b = randInt(2, maxDivisor);
            a = b * result;
        } else {
            op = 'ADD';
            result = randInt(2, n);
            a = randInt(1, result - 1);
            b = result - a;
        }
        return { op: op, a: a, b: b, result: result };
    }

    function equationFactKey(fact) {
        return fact.op + ':' + fact.a + ':' + fact.b + ':' + fact.result;
    }

    function makeEquationBag(op, n) {
        var bag = [];
        var seen = {};
        var attempts = 0;
        var desired = 24;
        while (bag.length < desired && attempts < 900) {
            attempts++;
            var fact = makeEquationFact(op, n);
            if (!fact) break;
            var key = equationFactKey(fact);
            if (!seen[key]) {
                seen[key] = true;
                bag.push(fact);
            }
        }
        if (bag.length === 0) {
            var fallback = makeEquationFact('ADD', n);
            if (fallback) bag.push(fallback);
        }
        return shuffle(bag);
    }

    function nextEquation(requestedOp, n) {
        var op = resolveOperation(requestedOp, n);
        if (!game.equationBags) game.equationBags = {};
        var bag = game.equationBags[op];
        if (!bag || bag.length === 0) {
            bag = makeEquationBag(op, n);
            game.equationBags[op] = bag;
        }
        var fact = bag.pop();
        if (!fact) fact = makeEquationFact(op, n);
        if (!fact) fact = makeEquationFact('ADD', n);
        if (game.lastEquationKey === equationFactKey(fact) && bag.length > 0) {
            bag.unshift(fact);
            fact = bag.pop();
        }
        if (!fact) fact = makeEquationFact('ADD', n);
        game.lastEquationKey = equationFactKey(fact);
        return {
            kind: 'equation',
            numberSpace: n,
            op: fact.op,
            a: fact.a,
            b: fact.b,
            result: fact.result,
            slot: randInt(0, 2)
        };
    }

    function equationSymbol(op) {
        if (op === 'SUB') return '−';
        if (op === 'MUL') return '×';
        if (op === 'DIV') return '÷';
        return '+';
    }

    function equationAnswer(e) {
        if (e.slot === 0) return e.a;
        if (e.slot === 1) return e.b;
        return e.result;
    }

    function numberOptions(correct, max) {
        var upper = Math.max(3, max);
        var answer = Math.max(0, Math.min(upper, correct));
        var values = {};
        var list = [answer];
        values[answer] = true;
        var attempts = 0;
        while (list.length < 4 && attempts < 200) {
            attempts++;
            var candidate;
            if (Math.random() < 0.65) {
                var delta = randInt(1, 3);
                candidate = answer + (Math.random() < 0.5 ? delta : -delta);
            } else {
                candidate = randInt(0, upper);
            }
            if (candidate >= 0 && candidate <= upper && !values[candidate]) {
                values[candidate] = true;
                list.push(candidate);
            }
        }
        while (list.length < 4) {
            var fallback = randInt(0, upper);
            if (!values[fallback]) {
                values[fallback] = true;
                list.push(fallback);
            }
        }
        return shuffle(list);
    }

    function visualModeFor(value, mode) {
        if (mode === 'digits' || value > 6 || value === 0) return 'digits';
        return mode;
    }

    function appleSvg() {
        return '<svg viewBox="0 0 24 24" aria-hidden="true">'
            + '<circle cx="12" cy="14" r="7" fill="#E5484D"/>'
            + '<path d="M12 7 C12 4 14 3 16 3 C16 5 14 7 12 7Z" fill="#2EBB6B"/>'
            + '<rect x="11.4" y="4" width="1.2" height="4" rx="0.6" fill="#7A4A1E"/></svg>';
    }

    function pearSvg() {
        return '<svg viewBox="0 0 24 24" aria-hidden="true">'
            + '<path d="M12 4 C9 7 9 9 10 11 C7 12 6 15 7 18 C8 21 16 21 17 18 '
            + 'C18 15 17 12 14 11 C15 9 15 7 12 4Z" fill="#A3E635"/>'
            + '<path d="M12 4 C12 2 14 2 15 2 C15 4 13 5 12 4Z" fill="#2EBB6B"/></svg>';
    }

    function numberVisualHtml(value, context, mode) {
        var visual = visualModeFor(value, mode);
        var cls = 'num-visual nv-' + context;
        if (visual === 'digits') {
            return '<span class="num-digit">' + value + '</span>';
        }
        if (visual === 'dots') {
            var dots = '';
            for (var i = 0; i < value; i++) dots += '<span class="nv-dot"></span>';
            return '<span class="' + cls + ' nv-dots" role="img" aria-label="' + value + '">'
                + '<span class="nv-dot-wrap">' + dots + '</span></span>';
        }
        if (visual === 'dice') {
            var diceValues = value <= 6 ? [value] : [5, value - 5];
            var dice = '';
            diceValues.forEach(function (v) {
                var pips = '';
                for (var p = 0; p < 9; p++) {
                    pips += '<span class="nv-pip' + (DICE_PIPS[v].indexOf(p) !== -1 ? ' on' : '') + '"></span>';
                }
                dice += '<span class="nv-die">' + pips + '</span>';
            });
            return '<span class="' + cls + ' nv-dice" role="img" aria-label="' + value + '">'
                + '<span class="nv-dice-wrap">' + dice + '</span></span>';
        }
        var fruit = visual === 'apples' ? appleSvg() : pearSvg();
        var icons = '';
        for (var f = 0; f < value; f++) icons += '<span class="nv-fruit">' + fruit + '</span>';
        return '<span class="' + cls + ' nv-fruits" role="img" aria-label="' + value + '">'
            + '<span class="nv-fruit-wrap">' + icons + '</span></span>';
    }

    function svgNumberVisual(value, cx, cy, w, h, mode, color) {
        var visual = visualModeFor(value, mode);
        if (visual === 'digits') {
            var fontSize = Math.min(h * 0.55, (w * 0.78) / (0.6 * String(value).length));
            return '<text x="' + cx + '" y="' + cy
                + '" text-anchor="middle" dominant-baseline="central" font-size="' + fontSize
                + '" fill="' + color + '">' + value + '</text>';
        }
        var out = '';
        if (visual === 'dots') {
            var cols = 3;
            var rows = Math.ceil(value / cols);
            var cw = w / cols;
            var ch = h / rows;
            var dotR = Math.min(cw, ch) * 0.28;
            for (var i = 0; i < value; i++) {
                var x = cx - w / 2 + cw * ((i % cols) + 0.5);
                var y = cy - h / 2 + ch * (Math.floor(i / cols) + 0.5);
                out += '<circle cx="' + x + '" cy="' + y + '" r="' + dotR + '" fill="' + color + '"/>';
            }
            return out;
        }
        if (visual === 'dice') {
            var diceValues = value <= 6 ? [value] : [5, value - 5];
            var dieSize = Math.min((w * 0.90) / diceValues.length - 3, h * 0.90);
            var gap = dieSize * 0.12;
            var totalW = diceValues.length * dieSize + (diceValues.length - 1) * gap;
            var startX = cx - totalW / 2;
            var top = cy - dieSize / 2;
            for (var d = 0; d < diceValues.length; d++) {
                var dx = startX + d * (dieSize + gap);
                out += '<rect x="' + dx + '" y="' + top + '" width="' + dieSize + '" height="' + dieSize
                    + '" rx="' + (dieSize * 0.16) + '" fill="#FFFFFF" stroke="' + color
                    + '" stroke-width="' + Math.max(1, dieSize * 0.055) + '"/>';
                var pad = dieSize * 0.18;
                var inner = dieSize - pad * 2;
                var step = inner / 2;
                DICE_PIPS[diceValues[d]].forEach(function (pip) {
                    var col = pip % 3;
                    var row = Math.floor(pip / 3);
                    out += '<circle cx="' + (dx + pad + col * step) + '" cy="' + (top + pad + row * step)
                        + '" r="' + (dieSize * 0.085) + '" fill="' + color + '"/>';
                });
            }
            return out;
        }
        var cols = 3;
        var rows = value <= 3 ? 1 : 2;
        var cellW = w / cols;
        var cellH = h / rows;
        var icon = Math.min(cellW, cellH) * 0.72;
        for (var f = 0; f < value; f++) {
            var col = f % cols;
            var row = Math.floor(f / cols);
            var fx = cx - w / 2 + cellW * (col + 0.5);
            var fy = cy - h / 2 + cellH * (row + 0.5);
            if (visual === 'apples') {
                out += '<circle cx="' + fx + '" cy="' + (fy + icon * 0.08) + '" r="' + (icon * 0.42)
                    + '" fill="#E5484D"/>';
                out += '<path d="M' + fx + ' ' + (fy - icon * 0.35)
                    + ' C' + (fx + icon * 0.1) + ' ' + (fy - icon * 0.65)
                    + ' ' + (fx + icon * 0.35) + ' ' + (fy - icon * 0.6)
                    + ' ' + (fx + icon * 0.4) + ' ' + (fy - icon * 0.55)
                    + ' C' + (fx + icon * 0.3) + ' ' + (fy - icon * 0.2)
                    + ' ' + (fx + icon * 0.1) + ' ' + (fy - icon * 0.2)
                    + ' ' + fx + ' ' + (fy - icon * 0.35) + ' Z" fill="#2EBB6B"/>';
            } else {
                out += '<ellipse cx="' + fx + '" cy="' + (fy + icon * 0.12) + '" rx="' + (icon * 0.36)
                    + '" ry="' + (icon * 0.48) + '" fill="#A3E635"/>';
                out += '<ellipse cx="' + fx + '" cy="' + (fy - icon * 0.18) + '" rx="' + (icon * 0.22)
                    + '" ry="' + (icon * 0.22) + '" fill="#A3E635"/>';
                out += '<path d="M' + fx + ' ' + (fy - icon * 0.4)
                    + ' C' + (fx + icon * 0.1) + ' ' + (fy - icon * 0.6)
                    + ' ' + (fx + icon * 0.3) + ' ' + (fy - icon * 0.5)
                    + ' ' + (fx + icon * 0.35) + ' ' + (fy - icon * 0.42)
                    + ' Z" fill="#2EBB6B"/>';
            }
        }
        return out;
    }

    function visualModeNow() {
        return game ? (game.effectiveVisual || game.visualMode || 'digits') : 'digits';
    }

    function taskValueMax(p) {
        if (!p) return 0;
        if (p.kind === 'decomp') return Math.max(p.left, p.right);
        if (p.kind === 'classicPyramid') {
            var max = 0;
            for (var r = 0; r < p.rows.length; r++) {
                for (var c = 0; c < p.rows[r].length; c++) {
                    if (p.rows[r][c] > max) max = p.rows[r][c];
                }
            }
            return max;
        }
        if (p.kind === 'house') return Math.max(p.whole, Math.max(p.left, p.right));
        if (p.kind === 'equation') return Math.max(p.a, Math.max(p.b, p.result));
        if (p.kind === 'neighbor') return Math.max(p.target, p.answer);
        if (p.kind === 'compare') return Math.max(p.a, p.b);
        if (p.kind === 'numberLine') return 99;
        return 0;
    }

    function applyEffectiveVisual() {
        if (!game || !game.puzzle) return;
        var p = game.puzzle;
        var useSymbols = game.mode !== 'numberLine'
            && game.visualMode && game.visualMode !== 'digits'
            && taskValueMax(p) <= 6;
        game.effectiveVisual = useSymbols ? game.visualMode : 'digits';
    }

    /* ---------------- board rendering ---------------- */

    function decompHtml(p) {
        var mode = visualModeNow();
        var left = p.missingSlot === 1
            ? '<span class="num-question">?</span>'
            : numberVisualHtml(p.left, 'bond', mode);
        var right = p.missingSlot === 2
            ? '<span class="num-question">?</span>'
            : numberVisualHtml(p.right, 'bond', mode);
        var whole = '<span class="num-digit bond-target-digit">' + p.target + '</span>';

        if (p.variant === 'equation') {
            var tokens;
            if (p.missingSlot === 1) {
                tokens = ['<span class="eq-q">?</span>', '<span class="eq-op">+</span>',
                    numberVisualHtml(p.right, 'token', mode), '<span class="eq-op">=</span>',
                    '<span class="num-digit eq-target-digit">' + p.target + '</span>'];
            } else {
                tokens = [numberVisualHtml(p.left, 'token', mode), '<span class="eq-op">+</span>',
                    '<span class="eq-q">?</span>', '<span class="eq-op">=</span>',
                    '<span class="num-digit eq-target-digit">' + p.target + '</span>'];
            }
            return '<div class="equation decomp-equation">' + tokens.join('') + '</div>';
        }

        return '<div class="decomp-single">'
            + '<div class="bond-whole">' + whole + '</div>'
            + '<div class="bond-parts">'
            + '<div class="bond-part' + (p.missingSlot === 1 ? ' missing' : '') + '">' + left + '</div>'
            + '<span class="bond-plus">+</span>'
            + '<div class="bond-part' + (p.missingSlot === 2 ? ' missing' : '') + '">' + right + '</div>'
            + '</div></div>';
    }

    function houseSlotSvg(x, y, w, h, isCircle, missing, value) {
        var cx = x + w / 2;
        var cy = y + h / 2;
        var fill;
        var stroke;
        var strokeWidth;
        var textFill;
        var dash = '';
        if (missing) {
            fill = '#FFE9A8';
            stroke = '#6C4DF6';
            strokeWidth = 4;
            textFill = '#4B32C3';
            dash = ' stroke-dasharray="9 7"';
        } else {
            fill = isCircle ? '#EAF7F1' : '#FFFFFF';
            stroke = isCircle ? '#2EBB6B' : '#E7DFEE';
            strokeWidth = 2.5;
            textFill = '#332A3D';
        }
        var shape = isCircle
            ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + (w / 2) + '" fill="' + fill
                + '" stroke="' + stroke + '" stroke-width="' + strokeWidth + '"' + dash + '/>'
            : '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h
                + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="'
                + strokeWidth + '"' + dash + '/>';
        if (missing) {
            var size = Math.min(w, h);
            var fontSize = Math.min(size * 0.58, w * 0.72 / 0.62);
            return shape + '<text x="' + cx + '" y="' + cy
                + '" text-anchor="middle" dominant-baseline="central" font-size="' + fontSize
                + '" fill="' + textFill + '">?</text>';
        }
        return shape + svgNumberVisual(value, cx, cy, w * 0.74, h * 0.58, visualModeNow(), textFill);
    }

    function houseSvg(h) {
        var W = 520;
        var H = 380;
        var cx = 260;
        var circleR = 55;
        var circleY = 105;
        var boxW = 155;
        var boxH = 90;
        var boxesY = 235;
        var leftX = cx - 12 - boxW;
        var rightX = cx + 12;

        var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet">';
        svg += '<rect x="405" y="55" width="30" height="65" rx="6" fill="#F2B8A6"/>';
        svg += '<polygon points="36,125 260,20 484,125" fill="#FFD9CC" stroke="#F2B8A6" stroke-width="3" stroke-linejoin="round"/>';
        svg += '<rect x="47" y="110" width="426" height="245" rx="16" fill="#FFF7EF" stroke="#E7DFEE" stroke-width="3"/>';
        svg += '<line x1="260" y1="' + (circleY + circleR) + '" x2="' + (leftX + boxW / 2)
            + '" y2="' + boxesY + '" stroke="rgba(108,77,246,0.28)" stroke-width="5" stroke-linecap="round"/>';
        svg += '<line x1="260" y1="' + (circleY + circleR) + '" x2="' + (rightX + boxW / 2)
            + '" y2="' + boxesY + '" stroke="rgba(108,77,246,0.28)" stroke-width="5" stroke-linecap="round"/>';
        svg += houseSlotSvg(cx - circleR, circleY - circleR, circleR * 2, circleR * 2, true,
            h.slot === 0, h.whole);
        svg += houseSlotSvg(leftX, boxesY, boxW, boxH, false, h.slot === 1, h.left);
        svg += houseSlotSvg(rightX, boxesY, boxW, boxH, false, h.slot === 2, h.right);
        svg += '</svg>';
        return svg;
    }

    function equationHtml(e) {
        var mode = visualModeNow();
        var left = e.slot === 0 ? '<span class="eq-q">?</span>' : numberVisualHtml(e.a, 'token', mode);
        var right = e.slot === 1 ? '<span class="eq-q">?</span>' : numberVisualHtml(e.b, 'token', mode);
        var result = e.slot === 2 ? '<span class="eq-q">?</span>' : numberVisualHtml(e.result, 'token', mode);
        var symbol = equationSymbol(e.op);
        var tokens = [left, '<span class="eq-op">' + symbol + '</span>', right,
            '<span class="eq-op">=</span>', result];
        var digitText = String(e.a) + symbol + String(e.b) + '=' + String(e.result);
        var hasSymbols = mode !== 'digits' && [e.a, e.b, e.result].some(function (v) {
            return v > 0 && v <= 10;
        });
        var compact = !hasSymbols && digitText.length > 9;
        return '<div class="equation' + (compact ? ' compact' : '') + (hasSymbols ? ' symbols' : '')
            + '">' + tokens.join('') + '</div>';
    }

    function renderBoard() {
        if (!game || !game.puzzle) return;
        var p = game.puzzle;
        var board = $('#board');
        board.classList.toggle('decomp', p.kind === 'decomp');
        if (p.kind === 'decomp') {
            board.innerHTML = decompHtml(p);
        } else if (p.kind === 'classicPyramid') {
            board.innerHTML = classicPyramidSvg(p);
        } else if (p.kind === 'neighbor' || p.kind === 'compare') {
            board.innerHTML = numberSenseHtml(p);
        } else if (p.kind === 'numberLine') {
            board.innerHTML = numberLineSvg(p);
        } else if (p.kind === 'house') {
            board.innerHTML = houseSvg(p);
        } else {
            board.innerHTML = equationHtml(p);
        }
    }

    /* ---------------- game ---------------- */

    function gameTitle(mode, op, numberGameType) {
        if (mode === 'numberLine') return 'Zahlenstrahl';
        if (mode === 'numberSense') {
            if (numberGameType === 'neighbors') return 'Nachbarzahlen';
            if (numberGameType === 'compare') return 'Größer & Kleiner';
            return 'Nachbarn & Vergleichen';
        }
        if (mode === 'pyramid') return 'Zahlenzerlegung';
        if (mode === 'pyramidProfi') return 'Zahlenpyramide';
        if (mode === 'house') return 'Zahlenhaus';
        if (mode === 'houseProfi') return 'Haus-Profi';
        if (op === 'MUL') return 'Profi · Mal';
        if (op === 'DIV') return 'Profi · Geteilt';
        if (op === 'MIXED') return 'Profi · Gemischt';
        if (op === 'SUB') return 'Rechnungen · Minus';
        if (op === 'ADD_SUB') return 'Rechnungen · Plus & Minus';
        return 'Rechnungen · Plus';
    }

    function pickVisualMode() {
        var options = VISUAL_MODES.filter(function (mode) {
            return mode !== state.lastVisualMode;
        });
        var chosen = options[randInt(0, options.length - 1)];
        state.lastVisualMode = chosen;
        saveState();
        return chosen;
    }

    function startGame(mode, op, numberGameType) {
        ensureAudio();
        stopSpeech();
        closeModal();
        clearGameTimer();
        game = {
            mode: mode,
            op: op || 'ADD',
            numberGameType: numberGameType || 'mixed',
            visualMode: 'digits',
            visualRemaining: 0,
            solved: 0,
            sessionStars: 0,
            streak: 0,
            leveledUp: false,
            accepting: true,
            puzzle: null,
            options: [],
            correct: 0,
            freeChoice: false,
            equationBags: {},
            lastEquationKey: null,
            mistakeTasks: {},
            sessionHadMistake: false,
            perfectAwarded: false,
            timer: null
        };
        $('#gameTitle').textContent = gameTitle(mode, game.op, game.numberGameType);
        var wasGame = screen === 'game';
        setScreen('game');
        if (!wasGame) pushHistory('game');
        updateHud();
        newRound();
    }

    function newRound() {
        if (!game) return;
        if (game.solved >= SESSION_GOAL) {
            showCompletion();
            return;
        }
        clearGameTimer();
        game.accepting = true;
        game.mistakeTasks = {};
        if (game.mode === 'numberLine') {
            game.visualMode = 'digits';
            game.visualRemaining = 0;
        } else if (!game.visualMode || game.visualRemaining <= 0) {
            game.visualMode = pickVisualMode();
            game.visualRemaining = 2;
        } else {
            game.visualRemaining--;
        }
        var n = state.numberSpace;
        if (game.mode === 'pyramidProfi') {
            game.puzzle = makeClassicPyramid(n);
        } else if (game.mode === 'house') {
            game.puzzle = makeHouse(n, false);
        } else if (game.mode === 'houseProfi') {
            game.puzzle = makeHouse(n, true);
        } else if (game.mode === 'equation') {
            game.puzzle = nextEquation(game.op, n);
        } else if (game.mode === 'numberSense') {
            game.puzzle = makeNumberSense(game.numberGameType, n);
        } else if (game.mode === 'numberLine') {
            game.puzzle = makeNumberLine(n);
        } else {
            game.puzzle = makeDecomp(n);
        }
        applyEffectiveVisual();
        renderBoard();
        updateOptions();
        updateHud();
    }

    function currentTaskKey() {
        if (!game || !game.puzzle) return '';
        var p = game.puzzle;
        if (p.kind === 'decomp') return 'd:' + p.target + ':' + p.left + ':' + p.right + ':' + p.missingSlot + ':' + p.variant;
        if (p.kind === 'neighbor') return 'n:' + p.target + ':' + p.direction;
        if (p.kind === 'compare') return 'c:' + p.a + ':' + p.b + ':' + p.ask;
        if (p.kind === 'numberLine') return 'l:' + p.target + ':' + (p.active >= 0 ? p.slots[p.active].id : '');
        if (p.kind === 'classicPyramid') return 'p:' + p.activeRow + ':' + p.activeCol;
        if (p.kind === 'house') return 'h:' + p.whole + ':' + p.left + ':' + p.right + ':' + p.slot;
        if (p.kind === 'equation') return 'e:' + p.a + ':' + p.b + ':' + p.result + ':' + p.op + ':' + p.slot;
        return '';
    }

    function currentModeKey() {
        if (!game) return 'pyramid';
        if (game.mode === 'equation') {
            return (game.op === 'MUL' || game.op === 'DIV' || game.op === 'MIXED') ? 'profi' : 'equations';
        }
        if (game.mode === 'numberSense') {
            return game.puzzle && game.puzzle.kind === 'compare' ? 'compare' : 'neighbors';
        }
        return game.mode;
    }

    function instructionForPuzzle() {
        if (!game || !game.puzzle) return '';
        var p = game.puzzle;
        if (p.kind === 'decomp') return 'Zerlege die Zahl. Welche Zahl fehlt?';
        if (p.kind === 'classicPyramid') return 'Welche Zahl gehört ins markierte Feld?';
        if (p.kind === 'numberLine') return 'Welche Zahl gehört in das markierte Kästchen?';
        if (p.kind === 'neighbor') {
            return p.direction === 'before' ? 'Welche Zahl kommt davor?' : 'Welche Zahl kommt danach?';
        }
        if (p.kind === 'compare') {
            return p.ask === 'greater' ? 'Welche Zahl ist größer?' : 'Welche Zahl ist kleiner?';
        }
        if (p.kind === 'house') {
            return p.slot === 0
                ? 'Die beiden Teile sind da. Welche Zahl gehört in den Kreis?'
                : 'Der Kreis ist das Ganze. Welche Zahl fehlt im Kästchen?';
        }
        if (p.op === 'SUB') return 'Welche Zahl macht die Rechnung richtig?';
        if (p.op === 'MUL') return 'Welche Zahl macht die Mal-Rechnung richtig?';
        if (p.op === 'DIV') return 'Welche Zahl macht die Geteilt-Rechnung richtig?';
        return 'Welche Zahl macht die Rechnung richtig?';
    }

    function equationSpoken(e) {
        var opWords = { ADD: 'plus', SUB: 'minus', MUL: 'mal', DIV: 'geteilt durch' };
        var left = e.slot === 0 ? 'wie viel' : String(e.a);
        var right = e.slot === 1 ? 'wie viel' : String(e.b);
        var result = e.slot === 2 ? 'wie viel' : String(e.result);
        return left + ' ' + (opWords[e.op] || 'plus') + ' ' + right + ' gleich ' + result;
    }

    function spokenInstructionForPuzzle() {
        if (!game || !game.puzzle) return '';
        var p = game.puzzle;
        if (p.kind === 'decomp') return 'Zerlege die ' + p.target + '. Welche Zahl fehlt?';
        if (p.kind === 'classicPyramid') return 'Welche Zahl gehört in das markierte Feld?';
        if (p.kind === 'numberLine') {
            var slot = p.slots[p.active];
            if (slot.id === 'prev') return 'Welche Zahl ist der Vorgänger von ' + p.target + '?';
            if (slot.id === 'next') return 'Welche Zahl ist der Nachfolger von ' + p.target + '?';
            if (slot.id === 'lower') return 'Welche Zahl ist der kleinere Nachbarzehner von ' + p.target + '?';
            return 'Welche Zahl ist der größere Nachbarzehner von ' + p.target + '?';
        }
        if (p.kind === 'neighbor') {
            return (p.direction === 'before' ? 'Welche Zahl kommt vor der ' : 'Welche Zahl kommt nach der ')
                + p.target + '?';
        }
        if (p.kind === 'compare') {
            return 'Welche Zahl ist ' + (p.ask === 'greater' ? 'größer' : 'kleiner')
                + ': ' + p.a + ' oder ' + p.b + '?';
        }
        if (p.kind === 'house') {
            return p.slot === 0
                ? 'Die beiden Teile sind da. Welche Zahl gehört in den Kreis?'
                : 'Der Kreis ist das Ganze. Welche Zahl fehlt im Kästchen?';
        }
        if (p.kind === 'equation') return equationSpoken(p) + '?';
        return instructionForPuzzle();
    }

    function setInstruction(text, color, spokenText) {
        var el = $('#instruction');
        el.textContent = text;
        el.style.color = color || '';
        currentSpokenText = spokenText || text;
        maybeSpeak(currentSpokenText, 320);
    }

    function updateOptions() {
        if (!game || !game.puzzle) return;
        var p = game.puzzle;
        if (p.kind === 'classicPyramid') {
            if (p.activeRow < 0) {
                if (classicComplete(p)) newRound();
                return;
            }
            game.freeChoice = false;
            game.correct = classicAnswer(p);
            var classicMax = game.effectiveVisual === 'digits' ? state.numberSpace : 6;
            setInstruction(instructionForPuzzle(), '', spokenInstructionForPuzzle());
            renderAnswers(numberOptions(game.correct, classicMax));
            return;
        }
        if (p.kind === 'decomp') {
            game.freeChoice = false;
            game.correct = decompAnswer(p);
            var decompMax = game.effectiveVisual === 'digits' ? p.target : 6;
            setInstruction(instructionForPuzzle(), '', spokenInstructionForPuzzle());
            renderAnswers(numberOptions(game.correct, decompMax));
            return;
        }
        if (p.kind === 'neighbor' || p.kind === 'compare') {
            game.freeChoice = false;
            game.correct = p.answer;
            var senseMax;
            if (game.effectiveVisual === 'digits') {
                senseMax = p.kind === 'compare'
                    ? p.numberSpace
                    : Math.max(p.numberSpace, p.target + 1);
            } else {
                senseMax = 6;
            }
            setInstruction(instructionForPuzzle(), '', spokenInstructionForPuzzle());
            renderAnswers(p.kind === 'compare'
                ? compareOptions(p.a, p.b, senseMax)
                : numberOptions(p.answer, senseMax));
            return;
        }
        if (p.kind === 'numberLine') {
            if (p.active < 0) {
                if (numberLineComplete(p)) newRound();
                return;
            }
            game.freeChoice = false;
            game.correct = numberLineAnswer(p);
            var numberLineMax = Math.max(p.numberSpace, p.target + 1);
            if (p.slots.length > 2) numberLineMax = Math.max(numberLineMax, p.upperTen);
            setInstruction(instructionForPuzzle(), '', spokenInstructionForPuzzle());
            renderAnswers(numberOptions(game.correct, numberLineMax));
            return;
        }
        game.freeChoice = false;
        if (p.kind === 'house') {
            game.correct = houseAnswer(p);
        } else {
            game.correct = equationAnswer(p);
        }
        var defaultMax = game.effectiveVisual === 'digits' ? state.numberSpace : 6;
        setInstruction(instructionForPuzzle(), '', spokenInstructionForPuzzle());
        renderAnswers(numberOptions(game.correct, defaultMax));
    }

    function renderAnswers(options) {
        game.options = options;
        var mode = visualModeNow();
        var html = '';
        options.forEach(function (value) {
            var visual = visualModeFor(value, mode);
            var digits = String(value).length;
            var sizeClass = visual === 'digits'
                ? (digits >= 4 ? ' tiny' : (digits === 3 ? ' small' : ''))
                : ' has-symbols';
            html += '<button type="button" class="answer' + sizeClass + '" data-answer="' + value
                + '" aria-label="' + value + '">'
                + numberVisualHtml(value, 'answer', mode) + '</button>';
        });
        $('#answers').innerHTML = html;
    }

    function updateHud() {
        if (!game) return;
        var shown = Math.min(game.solved, SESSION_GOAL);
        $('#gameCoins').textContent = state.stars;
        $('#gameProgressText').textContent = shown + ' / ' + SESSION_GOAL;
        $('#roundBar').style.width = (shown / SESSION_GOAL * 100) + '%';
        var streakEl = $('#streak');
        if (game.streak >= 2) {
            streakEl.textContent = 'Serie: ' + game.streak;
            streakEl.classList.remove('hidden');
        } else {
            streakEl.classList.add('hidden');
        }
    }

    function clearGameTimer() {
        if (game && game.timer) {
            clearTimeout(game.timer);
            game.timer = null;
        }
    }

    function onAnswerClicked(value, button) {
        if (!game || !game.accepting) return;
        stopSpeech();
        if (value === game.correct) {
            handleCorrect(button, value);
        } else {
            handleWrong(button);
        }
    }

    function handleCorrect(button, value) {
        if (!game) return;
        game.accepting = false;
        clearGameTimer();
        button.classList.add('correct');

        var p = game.puzzle;
        var taskKey = currentTaskKey();
        var firstTry = !game.mistakeTasks[taskKey];
        var earned = 0;

        ensureDaily();
        var levelBefore = level();
        var modeKey = currentModeKey();
        game.solved++;
        state.totalCorrect++;
        if (state.daily.modes.indexOf(modeKey) === -1) state.daily.modes.push(modeKey);
        var mastery = state.mastery[modeKey] || { seen: 0, firstTry: 0 };
        mastery.seen++;
        if (firstTry) {
            mastery.firstTry++;
            state.firstTryCorrect++;
            state.daily.firstTry++;
            state.stars++;
            game.sessionStars++;
            game.streak++;
            if (game.streak > state.bestStreak) state.bestStreak = game.streak;
            earned = 1;
        } else {
            game.streak = 0;
        }
        state.mastery[modeKey] = mastery;
        saveState();

        if (firstTry && level() > levelBefore) {
            game.leveledUp = true;
            soundLevel();
            vibrate([0, 18, 40, 18]);
            showToast('Level ' + level() + ' erreicht!');
        } else {
            soundCorrect();
            vibrate(18);
        }

        if (p.kind === 'classicPyramid') {
            p.filled[p.activeRow][p.activeCol] = true;
            selectNextClassic(p);
            renderBoard();
        } else if (p.kind === 'numberLine') {
            p.slots[p.active].filled = true;
            selectNextNumberLine(p);
            renderBoard();
        }

        if (firstTry) {
            setInstruction('Richtig! +1 Stern', '#2EBB6B');
        } else {
            setInstruction('Richtig! Beim zweiten Versuch gibt es keinen Stern.', '#2EBB6B');
        }
        updateHud();

        var delay = 750;
        game.timer = setTimeout(function () {
            if (!game) return;
            if (game.solved >= SESSION_GOAL) {
                showCompletion();
            } else if (game.puzzle.kind === 'classicPyramid') {
                if (classicComplete(game.puzzle)) {
                    newRound();
                } else {
                    game.accepting = true;
                    updateOptions();
                }
            } else if (game.puzzle.kind === 'numberLine') {
                if (numberLineComplete(game.puzzle)) {
                    newRound();
                } else {
                    game.accepting = true;
                    updateOptions();
                }
            } else {
                newRound();
            }
        }, delay);
    }

    function handleWrong(button) {
        if (!game) return;
        game.accepting = false;
        clearGameTimer();
        game.streak = 0;
        game.mistakeTasks[currentTaskKey()] = true;
        game.sessionHadMistake = true;
        state.totalWrong++;
        saveState();
        soundWrong();
        vibrate([0, 35, 45, 35]);
        button.classList.add('wrong');
        setInstruction('Fast! Versuch es nochmal.', '#E5484D');
        updateHud();

        game.timer = setTimeout(function () {
            if (!game) return;
            button.classList.remove('wrong');
            game.accepting = true;
            setInstruction(instructionForPuzzle(), '', spokenInstructionForPuzzle());
        }, 650);
    }

    function showCompletion() {
        if (!game) return;
        game.accepting = false;
        clearGameTimer();
        updateHud();
        ensureDaily();
        var perfectBonus = false;
        if (!game.sessionHadMistake && !game.perfectAwarded) {
            game.perfectAwarded = true;
            state.stars += 3;
            game.sessionStars += 3;
            state.daily.perfect++;
            saveState();
            perfectBonus = true;
        }
        var mode = game.mode;
        var op = game.op;
        var numberGameType = game.numberGameType;
        var sessionStars = game.sessionStars;
        var lvl = level();
        var body = '<p>Du hast in dieser Runde <strong>' + starsText(sessionStars)
            + '</strong> gesammelt.</p>';
        if (perfectBonus) {
            body += '<p><strong>Perfekte Runde! +3 Bonus-Sterne</strong></p>';
        }
        if (game.leveledUp) {
            body += '<p>Level ' + lvl + ' erreicht!</p>';
        }
        createConfetti();
        var spoken = 'Super gemacht! Du hast ' + starsText(sessionStars) + ' gesammelt.';
        if (perfectBonus) spoken += ' Perfekte Runde!';
        if (game.leveledUp) spoken += ' Level ' + lvl + ' erreicht!';
        maybeSpeak(spoken, 300);
        openModal({
            title: 'Super gemacht!',
            body: body,
            dismissible: false,
            actions: [
                {
                    label: 'Nochmal',
                    variant: 'primary',
                    onClick: function () {
                        closeModal();
                        startGame(mode, op, numberGameType);
                    }
                },
                {
                    label: 'Fertig',
                    variant: 'tonal',
                    onClick: function () {
                        closeModal();
                        showHome();
                    }
                }
            ]
        });
    }

    /* ---------------- modal ---------------- */

    function openModal(options) {
        modalState.open = true;
        modalState.dismissible = options.dismissible !== false;
        $('#modalTitle').textContent = options.title || '';
        $('#modalBody').innerHTML = options.body || '';
        var actionsEl = $('#modalActions');
        actionsEl.innerHTML = '';
        actionsEl.classList.toggle('stack', !!options.stack);
        (options.actions || []).forEach(function (action) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn ' + (action.variant || 'tonal');
            btn.textContent = action.label;
            btn.addEventListener('click', action.onClick);
            actionsEl.appendChild(btn);
        });
        $('#modalRoot').classList.remove('hidden');
        $('#modalRoot').setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        if (options.onOpen) options.onOpen();
    }

    function closeModal() {
        modalState.open = false;
        $('#modalRoot').classList.add('hidden');
        $('#modalRoot').setAttribute('aria-hidden', 'true');
        $('#modalBody').innerHTML = '';
        $('#modalActions').innerHTML = '';
        document.body.classList.remove('modal-open');
        var confetti = document.querySelectorAll('.confetti');
        for (var i = 0; i < confetti.length; i++) confetti[i].parentNode.removeChild(confetti[i]);
    }

    function createConfetti() {
        var root = $('#modalRoot');
        var colors = ['#6C4DF6', '#FFC93C', '#00A88B', '#FF7A59', '#3E7BFA', '#F062A8'];
        for (var i = 0; i < 34; i++) {
            var piece = document.createElement('i');
            piece.className = 'confetti';
            piece.style.left = randInt(2, 98) + '%';
            piece.style.background = colors[randInt(0, colors.length - 1)];
            piece.style.animationDuration = (1.7 + Math.random() * 1.6) + 's';
            piece.style.animationDelay = (Math.random() * 0.5) + 's';
            piece.style.transform = 'rotate(' + randInt(0, 180) + 'deg)';
            root.appendChild(piece);
        }
    }

    /* ---------------- transfer (QR / code) ---------------- */

    function writeVarint(bytes, value) {
        var number = Math.max(0, Math.floor(Number(value) || 0));
        do {
            var b = number & 0x7f;
            number = Math.floor(number / 128);
            if (number > 0) b |= 0x80;
            bytes.push(b);
        } while (number > 0);
    }

    function crc8(bytes) {
        var crc = 0;
        for (var i = 0; i < bytes.length; i++) {
            crc ^= bytes[i];
            for (var bit = 0; bit < 8; bit++) {
                crc = (crc & 0x80) ? ((crc << 1) ^ 0x07) & 0xff : (crc << 1) & 0xff;
            }
        }
        return crc;
    }

    function bytesToBase64Url(bytes) {
        var binary = '';
        for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
        return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
    }

    function base64UrlToBytes(text) {
        var value = String(text || '').replace(/-/g, '+').replace(/_/g, '/');
        while (value.length % 4 !== 0) value += '=';
        var binary = atob(value);
        var bytes = [];
        for (var i = 0; i < binary.length; i++) bytes.push(binary.charCodeAt(i) & 0xff);
        return bytes;
    }

    function itemIndex(id) {
        for (var i = 0; i < ITEMS.length; i++) {
            if (ITEMS[i].id === id) return i;
        }
        return -1;
    }

    function utf8Bytes(text) {
        var value = String(text || '');
        if (window.TextEncoder) {
            var encoded = new TextEncoder().encode(value);
            var result = [];
            for (var i = 0; i < encoded.length; i++) result.push(encoded[i]);
            return result;
        }
        var escaped = unescape(encodeURIComponent(value));
        var bytes = [];
        for (var j = 0; j < escaped.length; j++) bytes.push(escaped.charCodeAt(j) & 0xff);
        return bytes;
    }

    function utf8String(bytes) {
        if (window.TextDecoder) {
            return new TextDecoder().decode(new Uint8Array(bytes));
        }
        var binary = '';
        for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
        return decodeURIComponent(escape(binary));
    }

    function encodeTransfer(source) {
        var bytes = [0x5A, 3];
        writeVarint(bytes, source.stars);
        writeVarint(bytes, source.totalCorrect);
        writeVarint(bytes, source.totalWrong);
        writeVarint(bytes, source.bestStreak);
        writeVarint(bytes, source.numberSpace);
        var gender = source.gender === 'boy' ? 1 : 0;
        writeVarint(bytes, gender);
        var flags = 0;
        if (source.onboarded) flags |= 1;
        bytes.push(flags);
        var nameBytes = utf8Bytes(cleanProfileName(source.name) || 'Kind');
        writeVarint(bytes, nameBytes.length);
        for (var ni = 0; ni < nameBytes.length; ni++) bytes.push(nameBytes[ni]);
        writeVarint(bytes, ITEMS.length);

        var mask = [];
        var maskByteCount = Math.ceil(ITEMS.length / 8);
        for (var m = 0; m < maskByteCount; m++) mask.push(0);
        ITEMS.forEach(function (item, index) {
            if (source.owned.indexOf(item.id) !== -1) {
                mask[Math.floor(index / 8)] |= 1 << (index % 8);
            }
        });
        for (var mi = 0; mi < mask.length; mi++) bytes.push(mask[mi]);

        CATEGORIES.forEach(function (cat) {
            var idx = itemIndex(source.equipped[cat.id]);
            if (idx < 0 || idx > 255) idx = 0;
            bytes.push(idx);
        });

        writeVarint(bytes, source.firstTryCorrect || source.totalCorrect || 0);
        var colorMask = 0;
        var colorBytes = [];
        LOOK_COLOR_KEYS.forEach(function (key, index) {
            var color = source.look && source.look.colors ? source.look.colors[key] : null;
            if (color && /^#[0-9a-fA-F]{6}$/.test(color)) {
                colorMask |= 1 << index;
                var rgb = hexToRgb(color);
                colorBytes.push(rgb.r, rgb.g, rgb.b);
            }
        });
        bytes.push(colorMask & 0xff);
        for (var cbi = 0; cbi < colorBytes.length; cbi++) bytes.push(colorBytes[cbi]);
        var shirtPatternIndex = source.look ? LOOK_PATTERNS.indexOf(source.look.shirtPattern) : 0;
        var backpackPatternIndex = source.look ? LOOK_PATTERNS.indexOf(source.look.backpackPattern) : 0;
        if (shirtPatternIndex < 0) shirtPatternIndex = 0;
        if (backpackPatternIndex < 0) backpackPatternIndex = 0;
        bytes.push(shirtPatternIndex);
        bytes.push(backpackPatternIndex);

        bytes.push(crc8(bytes));
        return TRANSFER_PREFIX + bytesToBase64Url(bytes);
    }

    function decodeTransfer(input) {
        if (!input) return null;
        var text = String(input).trim();
        var match = text.match(/[?&#]import=([^&#]+)/);
        if (match) {
            try { text = decodeURIComponent(match[1]); } catch (e) { text = match[1]; }
        }
        if (text.indexOf(TRANSFER_PREFIX) === 0) text = text.substring(TRANSFER_PREFIX.length);

        var bytes;
        try { bytes = base64UrlToBytes(text); } catch (e) { return null; }
        if (bytes.length < 12) return null;
        var checksum = bytes[bytes.length - 1];
        if (crc8(bytes.slice(0, bytes.length - 1)) !== checksum) return null;

        var pos = 0;
        var limit = bytes.length - 1;

        function readByte() {
            if (pos >= limit) throw new Error('eof');
            return bytes[pos++];
        }

        function readVarint() {
            var value = 0;
            var shift = 0;
            while (true) {
                if (pos >= limit) throw new Error('eof');
                var b = bytes[pos++];
                value += (b & 0x7f) * Math.pow(2, shift);
                shift += 7;
                if (!(b & 0x80)) break;
                if (shift > 35) throw new Error('varint');
            }
            return value;
        }

        try {
            if (readByte() !== 0x5A) return null;
            var version = readByte();
            if (version !== 1 && version !== 2 && version !== 3) return null;
            var stars = readVarint();
            var totalCorrect = readVarint();
            var totalWrong = readVarint();
            var bestStreak = readVarint();
            var numberSpace = readVarint();
            var genderIndex = readVarint();
            var flags = readByte();
            var name = 'Importiertes Profil';
            if (version >= 2) {
                var nameLength = readVarint();
                if (nameLength < 0 || nameLength > 160) return null;
                var nameBytes = [];
                for (var nb = 0; nb < nameLength; nb++) nameBytes.push(readByte());
                name = utf8String(nameBytes);
            }
            var itemCount = readVarint();
            if (itemCount !== ITEMS.length) return null;

            var owned = [];
            var maskByteCount = Math.ceil(itemCount / 8);
            for (var m = 0; m < maskByteCount; m++) {
                var mask = readByte();
                for (var bit = 0; bit < 8; bit++) {
                    var idx = m * 8 + bit;
                    if (idx < ITEMS.length && (mask & (1 << bit))) owned.push(ITEMS[idx].id);
                }
            }

            var equipped = {};
            CATEGORIES.forEach(function (cat) {
                var index = readByte();
                if (index < ITEMS.length && ITEMS[index].cat === cat.id) {
                    equipped[cat.id] = ITEMS[index].id;
                    var item = ITEMS[index];
                    if (!isFree(item) && owned.indexOf(item.id) === -1) owned.push(item.id);
                } else {
                    equipped[cat.id] = DEFAULT_EQUIPPED[cat.id];
                }
            });

            var firstTryCorrect = null;
            var importedLook = null;
            if (version >= 3) {
                firstTryCorrect = readVarint();
                var colorMask = readByte();
                var importedColors = {};
                for (var ck = 0; ck < LOOK_COLOR_KEYS.length; ck++) {
                    if (colorMask & (1 << ck)) {
                        var red = readByte();
                        var green = readByte();
                        var blue = readByte();
                        importedColors[LOOK_COLOR_KEYS[ck]] = rgbToHex(red, green, blue);
                    }
                }
                var shirtPattern = LOOK_PATTERNS[readByte()] || 'auto';
                var backpackPattern = LOOK_PATTERNS[readByte()] || 'auto';
                importedLook = normalizeLook({
                    colors: importedColors,
                    shirtPattern: shirtPattern,
                    backpackPattern: backpackPattern
                });
            }

            var genders = ['girl', 'boy'];
            var next = defaultState();
            next.name = cleanProfileName(name) || 'Importiertes Profil';
            next.stars = clampInt(stars, 0, 1000000000, 0);
            next.firstTryCorrect = firstTryCorrect == null
                ? next.totalCorrect
                : clampInt(firstTryCorrect, 0, 1000000000, 0);
            next.totalCorrect = clampInt(totalCorrect, 0, 1000000000, 0);
            next.totalWrong = clampInt(totalWrong, 0, 1000000000, 0);
            next.bestStreak = clampInt(bestStreak, 0, 1000000000, 0);
            next.numberSpace = clampInt(numberSpace, MIN_SPACE, MAX_SPACE, 10);
            next.gender = genders[genderIndex] || 'girl';
            next.onboarded = (flags & 1) === 1;
            next.owned = owned;
            next.equipped = Object.assign({}, DEFAULT_EQUIPPED, equipped);
            next.look = importedLook || defaultLook();
            return next;
        } catch (e) {
            return null;
        }
    }

    function shareBaseUrl() {
        var host = window.location.hostname;
        if (host === 'appassets.androidplatform.net' || host === 'localhost' || host === '127.0.0.1') {
            return PUBLIC_APP_URL;
        }
        var path = window.location.pathname || '/';
        if (path.length > 10 && path.slice(-10) === 'index.html') path = path.slice(0, -10);
        if (path.charAt(path.length - 1) !== '/') path += '/';
        return window.location.origin + path;
    }

    function qrSvgFor(text) {
        if (typeof qrcode !== 'function') {
            return '<p class="muted small">QR-Code nicht verfügbar. Bitte Code manuell eingeben.</p>';
        }
        try {
            var qr = qrcode(0, 'M');
            qr.addData(text);
            qr.make();
            return qr.createSvgTag({
                cellSize: 4,
                margin: 4,
                scalable: true,
                alt: 'QR-Code zum Übertragen des Fortschritts'
            });
        } catch (e) {
            return '<p class="muted small">QR-Code konnte nicht erzeugt werden. Bitte Code manuell eingeben.</p>';
        }
    }

    function showTransferQr() {
        ensureAudio();
        var code = encodeTransfer(state);
        var url = shareBaseUrl() + '#import=' + encodeURIComponent(code);
        var body = '<p class="muted">Scanne diesen QR-Code mit dem anderen Handy. '
            + 'Der Link öffnet Zahlenzauber und fügt das Profil <strong>'
            + escapeHtml(profileLabel(state)) + '</strong> dort als neues Profil hinzu.</p>'
            + '<p class="muted small">Übertragen werden Fortschritt, Avatar-Farben und Muster. '
            + 'Gespeicherte Looks, Meisterschaft und Tagesquests bleiben auf diesem Gerät.</p>'
            + '<div class="qr-box">' + qrSvgFor(url) + '</div>'
            + '<p class="muted small">Oder Code manuell eingeben:</p>'
            + '<p class="qr-code-text">' + escapeHtml(code) + '</p>';
        openModal({
            title: 'Fortschritt übertragen',
            body: body,
            actions: [
                { label: 'Code kopieren', variant: 'tonal', onClick: function () { copyText(code); } },
                { label: 'Fertig', variant: 'primary', onClick: closeModal }
            ]
        });
    }

    function copyText(text) {
        function ok() { showToast('Code kopiert'); }
        function fail() { showToast('Kopieren nicht möglich. Bitte Code manuell abschreiben.'); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(ok, function () { legacyCopy(text, ok, fail); });
        } else {
            legacyCopy(text, ok, fail);
        }
    }

    function legacyCopy(text, ok, fail) {
        try {
            var area = document.createElement('textarea');
            area.value = text;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            var success = document.execCommand('copy');
            document.body.removeChild(area);
            if (success) ok(); else fail();
        } catch (e) {
            fail();
        }
    }

    function showImportDialog(prefill) {
        var body = '<p>Füge den Code aus dem QR-Link ein.</p>'
            + '<input id="importInput" class="text-input" type="text" autocomplete="off" spellcheck="false" '
            + 'placeholder="ZZ1_..." value="' + escapeHtml(prefill || '') + '">'
            + '<p id="importError" class="import-error hidden">Der Code ist ungültig.</p>';
        openModal({
            title: 'Fortschritt laden',
            body: body,
            actions: [
                {
                    label: 'Abbrechen',
                    variant: 'ghost',
                    onClick: function () {
                        closeModal();
                        if (!state.onboarded) showOnboarding();
                    }
                },
                {
                    label: 'Laden',
                    variant: 'primary',
                    onClick: function () {
                        var input = $('#importInput');
                        var decoded = decodeTransfer(input.value);
                        if (!decoded) {
                            input.classList.add('invalid');
                            $('#importError').classList.remove('hidden');
                            setTimeout(function () { input.classList.remove('invalid'); }, 450);
                            input.focus();
                            return;
                        }
                        showImportConfirm(decoded);
                    }
                }
            ],
            onOpen: function () {
                var input = $('#importInput');
                if (input) {
                    input.focus();
                    try { input.select(); } catch (e) { /* ignore */ }
                }
            }
        });
    }

    function showImportConfirm(decoded) {
        var importedLevel = 1 + Math.floor((decoded.firstTryCorrect || decoded.totalCorrect || 0) / LEVEL_STEP);
        var name = cleanProfileName(decoded.name) || 'Importiertes Profil';
        var body = '<p>Profil <strong>' + escapeHtml(name) + '</strong> wird als neues Profil hinzugefügt:</p>'
            + '<p><strong>' + genderLabel(decoded.gender) + ' · Level ' + importedLevel
            + ' · ' + starsText(decoded.stars) + ' · ' + decoded.totalCorrect
            + ' richtige Antworten</strong></p>'
            + '<p class="muted small">Der bisherige Fortschritt auf diesem Gerät bleibt erhalten.</p>';
        openModal({
            title: 'Profil übernehmen?',
            body: body,
            dismissible: true,
            actions: [
                {
                    label: 'Abbrechen',
                    variant: 'ghost',
                    onClick: function () {
                        closeModal();
                        if (!state.onboarded) showOnboarding();
                    }
                },
                {
                    label: 'Übernehmen',
                    variant: 'primary',
                    onClick: function () { applyTransfer(decoded); }
                }
            ]
        });
    }

    function applyTransfer(decoded) {
        var imported = normalizeProfile(decoded, decoded.name || 'Importiertes Profil');
        imported.id = newProfileId();
        imported.name = uniqueProfileName(imported.name || 'Importiertes Profil');
        imported.onboarded = decoded.onboarded === true;
        profileRoot.profiles.push(imported);
        setActiveProfile(imported);
        saveState();
        closeModal();
        showHome();
        soundCorrect();
        showToast('Profil hinzugefügt');
        if (!state.onboarded) showOnboarding();
    }

    /* ---------------- PWA install ---------------- */

    function isStandalone() {
        return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
            || window.navigator.standalone === true;
    }

    function isIos() {
        var ua = navigator.userAgent || '';
        return /iPad|iPhone|iPod/.test(ua)
            || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    }

    function showInstallButton(label) {
        var wrap = $('#installWrap');
        var btn = $('#installBtn');
        if (!wrap || !btn) return;
        if (label) btn.textContent = label;
        wrap.classList.remove('hidden');
    }

    function hideInstallButton() {
        var wrap = $('#installWrap');
        if (wrap) wrap.classList.add('hidden');
    }

    function setupInstall() {
        if (isStandalone()) {
            hideInstallButton();
            return;
        }
        window.addEventListener('beforeinstallprompt', function (event) {
            event.preventDefault();
            deferredPrompt = event;
            showInstallButton('App installieren');
        });
        window.addEventListener('appinstalled', function () {
            deferredPrompt = null;
            hideInstallButton();
            showToast('App installiert');
        });
        var installBtn = $('#installBtn');
        if (installBtn) {
            installBtn.addEventListener('click', function () {
                ensureAudio();
                if (deferredPrompt) {
                    var prompt = deferredPrompt;
                    deferredPrompt = null;
                    prompt.prompt();
                    if (prompt.userChoice && prompt.userChoice.then) {
                        prompt.userChoice.then(function () {
                            hideInstallButton();
                        });
                    } else {
                        hideInstallButton();
                    }
                } else if (isIos()) {
                    openModal({
                        title: 'Zum Home-Bildschirm',
                        body: '<p>Öffne diese Seite in Safari und tippe auf <strong>Teilen</strong>. '
                            + 'Wähle dann <strong>Zum Home-Bildschirm</strong>. Danach startet '
                            + 'Zahlenzauber wie eine App – auch offline.</p>',
                        actions: [{ label: 'OK', variant: 'primary', onClick: closeModal }]
                    });
                } else {
                    openModal({
                        title: 'App installieren',
                        body: '<p>Öffne das Browser-Menü und wähle <strong>App installieren</strong> '
                            + 'oder <strong>Zum Startbildschirm hinzufügen</strong>.</p>',
                        actions: [{ label: 'OK', variant: 'primary', onClick: closeModal }]
                    });
                }
            });
        }
        if (isIos()) {
            setTimeout(function () {
                if (!isStandalone()) showInstallButton('Zum Home-Bildschirm');
            }, 1400);
        }
    }

    function showUpdateBanner() {
        if (!navigator.onLine) return;
        try {
            if (sessionStorage.getItem('zz_update_dismissed') === '1') return;
        } catch (e) { /* ignore */ }
        var banner = $('#updateBanner');
        if (banner) banner.classList.remove('hidden');
    }

    function hideUpdateBanner() {
        var banner = $('#updateBanner');
        if (banner) banner.classList.add('hidden');
    }

    function checkForUpdates() {
        if (!navigator.onLine || !updateRegistration) return;
        try {
            updateRegistration.update().catch(function () { /* ignore */ });
        } catch (e) { /* ignore */ }
    }

    function applyUpdate() {
        ensureAudio();
        hideUpdateBanner();
        if (updateRegistration && updateRegistration.waiting) {
            updateReloading = true;
            updateRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
            setTimeout(function () {
                if (updateReloading) window.location.reload();
            }, 1600);
        } else {
            window.location.reload();
        }
    }

    function setupUpdateDetection(registration) {
        updateRegistration = registration;
        if (navigator.serviceWorker.controller && registration.waiting) {
            showUpdateBanner();
        }
        registration.addEventListener('updatefound', function () {
            var worker = registration.installing;
            if (!worker) return;
            worker.addEventListener('statechange', function () {
                if (worker.state === 'installed' && navigator.serviceWorker.controller) {
                    showUpdateBanner();
                }
            });
        });
        navigator.serviceWorker.addEventListener('controllerchange', function () {
            if (updateReloading) window.location.reload();
        });
        window.addEventListener('online', function () {
            checkForUpdates();
            if (registration.waiting) showUpdateBanner();
        });
        window.addEventListener('offline', hideUpdateBanner);
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) checkForUpdates();
        });
        setInterval(function () {
            if (!document.hidden) checkForUpdates();
        }, 30 * 60 * 1000);
        checkForUpdates();
    }

    function registerServiceWorker() {
        if (!('serviceWorker' in navigator)) return;
        var now = $('#updateNowBtn');
        var later = $('#updateLaterBtn');
        if (now) now.addEventListener('click', applyUpdate);
        if (later) {
            later.addEventListener('click', function () {
                try { sessionStorage.setItem('zz_update_dismissed', '1'); } catch (e) { /* ignore */ }
                hideUpdateBanner();
            });
        }
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('./sw.js').then(function (registration) {
                setupUpdateDetection(registration);
            }).catch(function () {
                /* offline caching not available */
            });
        });
    }

    /* ---------------- global events ---------------- */

    document.addEventListener('pointerdown', function () {
        speechUnlocked = true;
    }, { once: true, capture: true });

    document.addEventListener('change', function (event) {
        if (event.target && event.target.id === 'voiceToggle') {
            state.voiceEnabled = event.target.checked;
            saveState();
            if (!state.voiceEnabled) stopSpeech();
            else showToast('Vorlesen ist an');
        }
    });

    document.addEventListener('click', function (event) {
        ensureAudio();

        if (event.target.classList && event.target.classList.contains('modal-backdrop')) {
            if (modalState.open && modalState.dismissible) closeModal();
            return;
        }

        var target;

        target = event.target.closest('[data-space]');
        if (target) {
            setNumberSpace(Number(target.getAttribute('data-space')));
            return;
        }

        target = event.target.closest('[data-custom-space]');
        if (target) {
            showNumberSpaceModal();
            return;
        }

        target = event.target.closest('#settingsBtn');
        if (target) {
            showNumberSpaceModal();
            return;
        }

        target = event.target.closest('[data-quest-claim]');
        if (target) {
            ensureAudio();
            claimQuest(Number(target.getAttribute('data-quest-claim')));
            return;
        }

        target = event.target.closest('#workshopBtn');
        if (target) {
            ensureAudio();
            openWorkshop();
            return;
        }

        target = event.target.closest('#randomLookBtn');
        if (target) {
            ensureAudio();
            state.look = generateRandomLook();
            saveState();
            renderAvatarScreen();
            showToast('Zufalls-Look');
            return;
        }

        target = event.target.closest('[data-look-id]');
        if (target) {
            ensureAudio();
            applySavedLook(target.getAttribute('data-look-id'));
            return;
        }

        target = event.target.closest('#profileBtn');
        if (target) {
            ensureAudio();
            openProfiles();
            return;
        }

        target = event.target.closest('#addProfileBtn');
        if (target) {
            ensureAudio();
            createProfile();
            return;
        }

        target = event.target.closest('[data-profile-switch]');
        if (target) {
            switchProfile(target.getAttribute('data-profile-switch'));
            return;
        }

        target = event.target.closest('[data-profile-rename]');
        if (target) {
            openRenameProfile(target.getAttribute('data-profile-rename'));
            return;
        }

        target = event.target.closest('[data-profile-delete]');
        if (target) {
            confirmDeleteProfile(target.getAttribute('data-profile-delete'));
            return;
        }

        target = event.target.closest('#avatarCard, #customizeBtn');
        if (target) {
            openAvatar();
            return;
        }

        target = event.target.closest('.mode-card');
        if (target) {
            var mode = target.getAttribute('data-mode');
            if (mode === 'pyramid') startGame('pyramid');
            else if (mode === 'house') startGame('house');
            else if (mode === 'house-profi') startGame('houseProfi');
            else if (mode === 'pyramid-profi') startGame('pyramidProfi');
            else if (mode === 'number-sense') startGame('numberSense', null, 'mixed');
            else if (mode === 'number-line') startGame('numberLine');
            else if (mode === 'equations') startGame('equation', 'ADD_SUB');
            else if (mode === 'profi') startGame('equation', 'MIXED');
            return;
        }

        target = event.target.closest('#gameBack, #avatarBack');
        if (target) {
            goBack();
            return;
        }

        target = event.target.closest('#showQrBtn');
        if (target) {
            showTransferQr();
            return;
        }

        target = event.target.closest('#importBtn');
        if (target) {
            showImportDialog('');
            return;
        }

        target = event.target.closest('[data-onboard-gender]');
        if (target) {
            state.gender = genderId(target.getAttribute('data-onboard-gender'));
            if (!onboardHairTouched && GENDER_HAIR[state.gender]) {
                state.equipped.hairStyle = GENDER_HAIR[state.gender];
            }
            saveState();
            renderOnboarding();
            return;
        }

        target = event.target.closest('[data-onboard-item]');
        if (target) {
            var onboardItem = ITEM_BY_ID[target.getAttribute('data-onboard-item')];
            var onboardCat = target.getAttribute('data-onboard-cat');
            if (onboardItem && onboardCat) {
                state.equipped[onboardCat] = onboardItem.id;
                if (onboardCat === 'hairStyle') onboardHairTouched = true;
                saveState();
                renderOnboarding();
            }
            return;
        }

        target = event.target.closest('#onboardDone');
        if (target) {
            finishOnboarding();
            return;
        }

        target = event.target.closest('[data-gender]');
        if (target) {
            state.gender = genderId(target.getAttribute('data-gender'));
            saveState();
            renderAvatarScreen();
            return;
        }

        target = event.target.closest('[data-cat]');
        if (target) {
            selectedCategory = target.getAttribute('data-cat');
            renderAvatarScreen();
            return;
        }

        target = event.target.closest('[data-item]');
        if (target) {
            onItemClicked(target.getAttribute('data-item'));
            return;
        }

        target = event.target.closest('[data-answer]');
        if (target && game && game.accepting) {
            onAnswerClicked(Number(target.getAttribute('data-answer')), target);
            return;
        }

        target = event.target.closest('.cell-missing');
        if (target && game && game.accepting && game.puzzle && game.puzzle.kind === 'classicPyramid') {
            game.puzzle.activeRow = Number(target.getAttribute('data-row'));
            game.puzzle.activeCol = Number(target.getAttribute('data-col'));
            renderBoard();
            updateOptions();
            return;
        }

        target = event.target.closest('[data-nl-slot]');
        if (target && game && game.accepting && game.puzzle && game.puzzle.kind === 'numberLine') {
            var nlId = target.getAttribute('data-nl-slot');
            for (var nli = 0; nli < game.puzzle.slots.length; nli++) {
                if (game.puzzle.slots[nli].id === nlId && !game.puzzle.slots[nli].filled) {
                    game.puzzle.active = nli;
                    renderBoard();
                    updateOptions();
                    return;
                }
            }
        }
    });

    var speakButton = $('#speakInstruction');
    if (speakButton) {
        if (!speechSupported) {
            speakButton.classList.add('hidden');
        } else {
            speakButton.addEventListener('click', function () {
                speakText(currentSpokenText || ($('#instruction') ? $('#instruction').textContent : ''), true);
            });
        }
    }

    var avatarCard = $('#avatarCard');
    if (avatarCard) {
        avatarCard.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openAvatar();
            }
        });
    }

    /* ---------------- launch parameters ---------------- */

    function handleHashImport() {
        var hash = (window.location.hash || '').replace(/^#/, '');
        if (!hash) return false;
        var hashParams;
        try {
            hashParams = new URLSearchParams(hash);
        } catch (e) {
            return false;
        }
        var importParam = hashParams.get('import');
        if (!importParam) return false;
        try {
            hashParams.delete('import');
            var cleanHash = hashParams.toString();
            history.replaceState(null, '', window.location.pathname + window.location.search
                + (cleanHash ? '#' + cleanHash : ''));
        } catch (e) { /* ignore */ }
        var decoded = decodeTransfer(importParam);
        if (decoded) {
            showImportConfirm(decoded);
            return true;
        }
        showToast('QR-Code konnte nicht gelesen werden.');
        return false;
    }

    function handleLaunchParams() {
        var params;
        try {
            params = new URLSearchParams(window.location.search);
        } catch (e) {
            return false;
        }

        var queryImport = params.get('import');
        if (queryImport) {
            try {
                params.delete('import');
                history.replaceState(null, '', window.location.pathname
                    + (params.toString() ? '?' + params.toString() : '')
                    + window.location.hash);
            } catch (e) { /* ignore */ }
            var decodedQuery = decodeTransfer(queryImport);
            if (decodedQuery) {
                showImportConfirm(decodedQuery);
                return true;
            }
            showToast('QR-Code konnte nicht gelesen werden.');
        }

        if (handleHashImport()) return true;
        if (!state.onboarded) return false;

        var cat = params.get('cat');
        var screenParam = params.get('screen');
        var mode = params.get('mode');

        if (mode === 'pyramid') {
            startGame('pyramid');
            return true;
        }
        if (mode === 'pyramidProfi' || mode === 'pyramid-profi') {
            startGame('pyramidProfi');
            return true;
        }
        if (mode === 'house') {
            startGame('house');
            return true;
        }
        if (mode === 'houseProfi' || mode === 'house-profi') {
            startGame('houseProfi');
            return true;
        }
        if (mode === 'neighbors') {
            startGame('numberSense', null, 'neighbors');
            return true;
        }
        if (mode === 'compare') {
            startGame('numberSense', null, 'compare');
            return true;
        }
        if (mode === 'numberSense' || mode === 'number-sense') {
            startGame('numberSense', null, 'mixed');
            return true;
        }
        if (mode === 'numberLine' || mode === 'number-line') {
            startGame('numberLine');
            return true;
        }
        if (mode === 'equations') {
            startGame('equation', 'ADD_SUB');
            return true;
        }
        if (mode === 'profi') {
            startGame('equation', 'MIXED');
            return true;
        }
        if (screenParam === 'avatar') {
            openAvatar();
            if (cat && ITEMS_BY_CAT[cat]) {
                selectedCategory = cat;
                renderAvatarScreen();
            }
            return true;
        }
        return false;
    }

    function hideStoreUiInWebView() {
        if (!/\bwv\b/.test(navigator.userAgent)) return;
        ['installWrap', 'installNote'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.classList.add('hidden');
        });
    }

    /* ---------------- init ---------------- */

    setScreen('home');
    renderHome();
    if (window.history && history.replaceState) {
        history.replaceState({ screen: 'home' }, '', window.location.href);
    }
    window.addEventListener('popstate', handlePopState);
    hideStoreUiInWebView();
    setupInstall();
    registerServiceWorker();
    var launched = handleLaunchParams();
    if (!launched && !state.onboarded) showOnboarding();
    window.addEventListener('hashchange', function () {
        ensureAudio();
        handleHashImport();
    });

    window.__zahlenzauber = {
        state: state,
        getGame: function () { return game; },
        showHome: showHome,
        showOnboarding: showOnboarding,
        getProfiles: function () { return profileRoot; },
        openAvatar: openAvatar,
        startGame: startGame,
        encodeTransfer: encodeTransfer,
        decodeTransfer: decodeTransfer
    };
})();
