"use strict";

// nui: redesigned file browser for copyparty.
// Talks to the unmodified upstream endpoints (?ls, ?tree, up2k, ?move, ?copy,
// ?delete, ?share, ?srch, act=mkdir/new_md/zip/login/logout).

(function () {

	// ------------------------------------------------------------ strings

	var STR = {
		eng: {
			files: "Files",
			name: "Name",
			size: "Size",
			modified: "Modified",
			upload: "Upload",
			new_: "New",
			upload_files: "Upload files",
			upload_folder: "Upload folder",
			new_folder: "New folder",
			new_text: "New text file",
			search: "Search",
			search_ph: "Search in this folder",
			search_all: "Search everywhere for “{0}”",
			search_res: "Results for “{0}”",
			search_none: "No results",
			search_more: "Showing the first {0} results",
			places: "Folders",
			empty: "This folder is empty",
			nomatch: "Nothing matches “{0}”",
			noaccess: "No access",
			wonly: "Upload only",
			login: "Sign in",
			login_btn: "Sign in",
			logout: "Sign out",
			user: "Username",
			pass: "Password",
			badpw: "Wrong password",
			free: "{0} free of {1}",
			open: "Open",
			open_tab: "Open in new tab",
			open_dir: "Show in folder",
			download: "Download",
			download_zip: "Download as zip",
			rename: "Rename",
			move: "Move",
			copy: "Copy",
			move_to: "Move to",
			copy_to: "Copy to",
			move_here: "Move here",
			copy_here: "Copy here",
			del: "Delete",
			share: "Share",
			info: "Details",
			edit: "Edit",
			select: "Select",
			select_all: "Select all",
			nsel: "{0} selected",
			cancel: "Cancel",
			create: "Create",
			save: "Save",
			close: "Close",
			done: "Done",
			view: "View",
			v_auto: "Automatic",
			v_list: "List",
			v_grid: "Grid",
			sort: "Sort by",
			asc: "Ascending",
			desc: "Descending",
			theme: "Theme",
			t_auto: "System",
			t_light: "Light",
			t_dark: "Dark",
			classic: "Classic interface",
			ctlpanel: "Control panel",
			shares: "Shares",
			del_q1: "Delete “{0}”?",
			del_qn: "Delete {0} items?",
			deleted: "Deleted",
			moved: "Moved",
			copied: "Copied",
			renamed: "Renamed",
			created: "Created",
			folder_name: "Folder name",
			nofolders: "No subfolders",
			file_name: "File name",
			exists: "Already exists",
			share_title: "Share “{0}”",
			share_title_n: "Share {0} files",
			expires: "Expires",
			e_1d: "1 day",
			e_7d: "7 days",
			e_30d: "30 days",
			e_never: "Never",
			pw_opt: "Password (optional)",
			allow_up: "Allow uploads",
			mklink: "Create link",
			copylink: "Copy",
			link_copied: "Link copied",
			share_native: "Share…",
			type: "Type",
			folder: "Folder",
			location: "Location",
			files_n: "{0} files",
			files_1: "1 file",
			items_n: "{0} items",
			dims: "Dimensions",
			duration: "Duration",
			artist: "Artist",
			album: "Album",
			title: "Title",
			codec: "Codec",
			bitrate: "Bitrate",
			up_title: "Uploading",
			up_done: "Upload complete",
			up_failed: "{0} failed",
			up_of: "{0} of {1}",
			up_hash: "Preparing",
			up_wait: "Waiting",
			up_dup: "Already on server",
			up_ok: "Done",
			up_left: "{0} left",
			up_drop: "Drop to upload",
			up_to: "to {0}",
			up_busy: "Uploads are still running.",
			up_noperm: "You cannot upload here",
			too_big: "File too large to preview",
			today: "Today",
			yesterday: "Yesterday",
			root: "Home",
			up: "Up",
			menu: "Menu",
			more: "More",
			retry: "Retry",
			http_err: "Error {0}",
			net_err: "Network error",
			noperm: "Not permitted",
			sel_mixed: "Select either one folder or files from one folder",
			play: "Play",
			pause: "Pause",
			next: "Next",
			prev: "Previous"
		},
		deu: {
			files: "Dateien",
			name: "Name",
			size: "Größe",
			modified: "Geändert",
			upload: "Hochladen",
			new_: "Neu",
			upload_files: "Dateien hochladen",
			upload_folder: "Ordner hochladen",
			new_folder: "Neuer Ordner",
			new_text: "Neue Textdatei",
			search: "Suchen",
			search_ph: "In diesem Ordner suchen",
			search_all: "Überall nach „{0}“ suchen",
			search_res: "Ergebnisse für „{0}“",
			search_none: "Keine Treffer",
			search_more: "Die ersten {0} Treffer",
			places: "Ordner",
			empty: "Ordner ist leer",
			nomatch: "Nichts passt zu „{0}“",
			noaccess: "Kein Zugriff",
			wonly: "Nur Hochladen",
			login: "Anmelden",
			login_btn: "Anmelden",
			logout: "Abmelden",
			user: "Benutzername",
			pass: "Passwort",
			badpw: "Falsches Passwort",
			free: "{0} frei von {1}",
			open: "Öffnen",
			open_tab: "In neuem Tab öffnen",
			open_dir: "Im Ordner zeigen",
			download: "Herunterladen",
			download_zip: "Als ZIP herunterladen",
			rename: "Umbenennen",
			move: "Verschieben",
			copy: "Kopieren",
			move_to: "Verschieben nach",
			copy_to: "Kopieren nach",
			move_here: "Hierher verschieben",
			copy_here: "Hierher kopieren",
			del: "Löschen",
			share: "Teilen",
			info: "Details",
			edit: "Bearbeiten",
			select: "Auswählen",
			select_all: "Alle auswählen",
			nsel: "{0} ausgewählt",
			cancel: "Abbrechen",
			create: "Erstellen",
			save: "Speichern",
			close: "Schließen",
			done: "Fertig",
			view: "Ansicht",
			v_auto: "Automatisch",
			v_list: "Liste",
			v_grid: "Raster",
			sort: "Sortieren nach",
			asc: "Aufsteigend",
			desc: "Absteigend",
			theme: "Design",
			t_auto: "System",
			t_light: "Hell",
			t_dark: "Dunkel",
			classic: "Klassische Oberfläche",
			ctlpanel: "Kontrollzentrum",
			shares: "Freigaben",
			del_q1: "„{0}“ löschen?",
			del_qn: "{0} Elemente löschen?",
			deleted: "Gelöscht",
			moved: "Verschoben",
			copied: "Kopiert",
			renamed: "Umbenannt",
			created: "Erstellt",
			folder_name: "Ordnername",
			nofolders: "Keine Unterordner",
			file_name: "Dateiname",
			exists: "Existiert bereits",
			share_title: "„{0}“ teilen",
			share_title_n: "{0} Dateien teilen",
			expires: "Gültig",
			e_1d: "1 Tag",
			e_7d: "7 Tage",
			e_30d: "30 Tage",
			e_never: "Unbegrenzt",
			pw_opt: "Passwort (optional)",
			allow_up: "Hochladen erlauben",
			mklink: "Link erstellen",
			copylink: "Kopieren",
			link_copied: "Link kopiert",
			share_native: "Teilen…",
			type: "Typ",
			folder: "Ordner",
			location: "Ort",
			files_n: "{0} Dateien",
			files_1: "1 Datei",
			items_n: "{0} Elemente",
			dims: "Abmessungen",
			duration: "Dauer",
			artist: "Interpret",
			album: "Album",
			title: "Titel",
			codec: "Codec",
			bitrate: "Bitrate",
			up_title: "Wird hochgeladen",
			up_done: "Hochladen abgeschlossen",
			up_failed: "{0} fehlgeschlagen",
			up_of: "{0} von {1}",
			up_hash: "Wird vorbereitet",
			up_wait: "Wartet",
			up_dup: "Schon auf dem Server",
			up_ok: "Fertig",
			up_left: "noch {0}",
			up_drop: "Zum Hochladen loslassen",
			up_to: "nach {0}",
			up_busy: "Es laufen noch Uploads.",
			up_noperm: "Hier darfst du nicht hochladen",
			too_big: "Datei zu groß für die Vorschau",
			today: "Heute",
			yesterday: "Gestern",
			root: "Start",
			up: "Hoch",
			menu: "Menü",
			more: "Mehr",
			retry: "Erneut versuchen",
			http_err: "Fehler {0}",
			net_err: "Netzwerkfehler",
			noperm: "Nicht erlaubt",
			sel_mixed: "Entweder einen Ordner oder Dateien aus einem Ordner auswählen",
			play: "Abspielen",
			pause: "Pause",
			next: "Weiter",
			prev: "Zurück"
		}
	};

	var lang = (function () {
		var ck = /(?:^|; *)cplng=([a-z]{3})/.exec(document.cookie);
		// explicit choice (cookie or non-default server setting) beats the browser language
		var l = (ck && ck[1]) || (NUI.lang != 'eng' && NUI.lang);
		if (l)
			return STR[l] ? l : 'eng';
		return /^de\b/i.test(navigator.language || '') ? 'deu' : 'eng';
	})();
	var L = STR[lang];
	var LOC = lang == 'deu' ? 'de-DE' : undefined;

	function fmt(s) {
		var a = arguments;
		return s.replace(/\{(\d)\}/g, function (m, n) {
			return a[+n + 1];
		});
	}

	// ------------------------------------------------------------ icons

	var IC = {
		folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',
		file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
		filetext: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h1.5"/>',
		image: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="9" cy="9" r="1.8"/><path d="m21 15-4.5-4.5L6 21"/>',
		video: '<rect x="2.5" y="5" width="14" height="14" rx="2.5"/><path d="m16.5 10 5-3v10l-5-3"/>',
		music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
		code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
		archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
		book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
		upload: '<path d="M12 15V4M7 9l5-5 5 5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
		download: '<path d="M12 4v11M7 10l5 5 5-5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
		plus: '<path d="M12 5v14M5 12h14"/>',
		folderplus: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><path d="M12 11v5.5M9.25 13.75h5.5"/>',
		folderup: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><path d="M12 16.5V11M9.5 13.5 12 11l2.5 2.5"/>',
		fileplus: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 18v-6M9 15h6"/>',
		search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
		x: '<path d="M18 6 6 18M6 6l12 12"/>',
		chevr: '<path d="m9 6 6 6-6 6"/>',
		chevl: '<path d="m15 6-6 6 6 6"/>',
		chevd: '<path d="m6 9 6 6 6-6"/>',
		more: '<circle cx="12" cy="5.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1.4" fill="currentColor" stroke="none"/>',
		trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7"/>',
		pencil: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="m14.5 5.5 3 3"/>',
		move: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><path d="M8.5 13.5h7M13 11l2.5 2.5L13 16"/>',
		copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
		link: '<path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
		share: '<path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
		grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
		list: '<path d="M8.5 6H20M8.5 12H20M8.5 18H20M4 6h.01M4 12h.01M4 18h.01"/>',
		sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
		check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
		sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
		moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
		monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
		logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
		login: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l4 4-4 4M14 12H4"/>',
		lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
		menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
		user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
		arrowl: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
		arrowup: '<path d="M12 19V5M6 11l6-6 6 6"/>',
		arrowdown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
		play: '<path d="M7.5 4.8v14.4a.8.8 0 0 0 1.2.7l11.4-7.2a.8.8 0 0 0 0-1.4L8.7 4.1a.8.8 0 0 0-1.2.7z" fill="currentColor" stroke="none"/>',
		pause: '<rect x="6" y="4.5" width="4" height="15" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1.2" fill="currentColor" stroke="none"/>',
		next: '<path d="M5 5.5v13l10-6.5z" fill="currentColor"/><path d="M19 5v14"/>',
		prev: '<path d="M19 5.5v13L9 12z" fill="currentColor"/><path d="M5 5v14"/>',
		info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.75h.01"/>',
		external: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
		home: '<path d="M3.5 10.5 12 4l8.5 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4.5V15h-5v5.5H5A1.5 1.5 0 0 1 3.5 19z"/>',
		drive: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
		cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
		layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
		alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
		refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>',
		checksq: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="m8 12.5 3 3 5.5-6"/>'
	};

	function ic(n, cls) {
		return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || IC.file) + '</svg>';
	}

	// ------------------------------------------------------------ helpers

	function $(id) {
		return document.getElementById(id);
	}

	function esc(s) {
		return ('' + s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}

	function el(tag, cls, html) {
		var e = document.createElement(tag);
		if (cls)
			e.className = cls;
		if (html !== undefined)
			e.innerHTML = html;
		return e;
	}

	function dec(s) {
		try {
			return decodeURIComponent(s);
		}
		catch (ex) {
			return s;
		}
	}

	function encp(s) {
		// encode each path segment, keep slashes
		return s.split('/').map(encodeURIComponent).join('/');
	}

	function noq(u) {
		var i = u.indexOf('?');
		return i < 0 ? u : u.slice(0, i);
	}

	function addq(u, q) {
		return u + (u.indexOf('?') < 0 ? '?' : '&') + q;
	}

	function unpre(t) {
		t = '' + (t || '');
		var m = /<pre>([\s\S]*?)<\/pre>/.exec(t);
		if (m)
			t = m[1];
		t = t.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
		return t.trim().split('\nURL: ')[0].slice(0, 400);
	}

	function fsize(n) {
		if (n === undefined || n === null)
			return '';
		var u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'], i = 0;
		while (n >= 1024 && i < u.length - 1) {
			n /= 1024;
			i++;
		}
		var d = i == 0 ? 0 : n < 10 ? 1 : 0;
		return n.toLocaleString(LOC, { maximumFractionDigits: d, minimumFractionDigits: 0 }) + ' ' + u[i];
	}

	var DF_T = new Intl.DateTimeFormat(LOC, { hour: '2-digit', minute: '2-digit' }),
		DF_Y = new Intl.DateTimeFormat(LOC, { day: 'numeric', month: 'short' }),
		DF_F = new Intl.DateTimeFormat(LOC, { day: 'numeric', month: 'short', year: 'numeric' }),
		DF_L = new Intl.DateTimeFormat(LOC, { dateStyle: 'full', timeStyle: 'medium' });

	function fdate(ts, long) {
		if (!ts)
			return '';
		var d = new Date(ts * 1000);
		if (long)
			return DF_L.format(d);
		var now = new Date(),
			t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 1000;
		if (ts >= t0)
			return L.today + ', ' + DF_T.format(d);
		if (ts >= t0 - 86400)
			return L.yesterday + ', ' + DF_T.format(d);
		if (d.getFullYear() == now.getFullYear())
			return DF_Y.format(d);
		return DF_F.format(d);
	}

	function fdur(s) {
		s = Math.max(0, Math.floor(s || 0));
		var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = s % 60;
		return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (ss < 10 ? '0' : '') + ss;
	}

	function randkey(n) {
		var cs = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '',
			a = new Uint8Array(n);
		crypto.getRandomValues(a);
		for (var i = 0; i < n; i++)
			r += cs[a[i] % cs.length];
		return r;
	}

	function req(method, url, body, hdrs) {
		return new Promise(function (ok, ng) {
			var x = new XMLHttpRequest();
			x.open(method, url, true);
			for (var k in (hdrs || {}))
				x.setRequestHeader(k, hdrs[k]);
			x.onload = function () {
				ok(x);
			};
			x.onerror = function () {
				ng(new Error(L.net_err));
			};
			x.send(body === undefined ? null : body);
		});
	}

	function errmsg(x) {
		var t = unpre(x.responseText);
		return t || fmt(L.http_err, x.status);
	}

	function form(fields) {
		var fd = new FormData();
		for (var k in fields)
			fd.append(k, fields[k]);
		return fd;
	}

	function cliptxt(t) {
		if (navigator.clipboard && window.isSecureContext)
			return navigator.clipboard.writeText(t);
		var ta = el('textarea');
		ta.value = t;
		ta.style.position = 'fixed';
		ta.style.opacity = '0';
		document.body.appendChild(ta);
		ta.select();
		try {
			document.execCommand('copy');
		}
		catch (ex) { }
		document.body.removeChild(ta);
		return Promise.resolve();
	}

	var MOB = window.matchMedia('(max-width: 860px)');
	var COARSE = window.matchMedia('(hover: none)');

	// ------------------------------------------------------------ file types

	var EXT = {};
	(function (m) {
		for (var k in m)
			m[k].split(' ').forEach(function (e) {
				EXT[e] = k;
			});
	})({
		img: 'jpg jpeg png gif webp avif heic heif bmp tif tiff svg jxl ico jfif',
		vid: 'mp4 mkv webm mov avi m4v wmv flv mpg mpeg ts m2ts 3gp ogv',
		aud: 'mp3 flac ogg opus m4a aac wav wma aif aiff alac ape mka oga',
		doc: 'pdf doc docx odt rtf xls xlsx ods ppt pptx odp pages numbers key',
		book: 'epub mobi azw azw3 cbz cbr djvu fb2',
		txt: 'txt md log csv tsv ini conf cfg nfo srt vtt ass rst org tex',
		code: 'py js mjs ts tsx jsx json yml yaml toml html htm css scss sh bash zsh fish go rs c h cc cpp hpp java kt rb php xml sql lua pl r swift dart vue nix diff patch dockerfile makefile',
		zip: 'zip tar gz tgz bz2 xz 7z rar zst iso dmg lz4 cab deb rpm apk'
	});

	var TICON = {
		dir: ['folder', 't-dir'],
		img: ['image', 't-img'],
		vid: ['video', 't-vid'],
		aud: ['music', 't-aud'],
		doc: ['filetext', 't-doc'],
		book: ['book', 't-doc'],
		txt: ['filetext', 't-txt'],
		code: ['code', 't-code'],
		zip: ['archive', 't-zip'],
		other: ['file', 't-other']
	};

	var TXTPREV = new Set((CGV1.txt_ext || '').split(' ').concat(Object.keys(EXT).filter(function (e) {
		return EXT[e] == 'txt' || EXT[e] == 'code';
	})));

	function ftype(name, isdir) {
		if (isdir)
			return 'dir';
		var i = name.lastIndexOf('.');
		if (i < 1)
			return /^(dockerfile|makefile|readme|license)$/i.test(name) ? 'txt' : 'other';
		return EXT[name.slice(i + 1).toLowerCase()] || 'other';
	}

	function fext(name) {
		var i = name.lastIndexOf('.');
		return i < 1 ? '' : name.slice(i + 1).toLowerCase();
	}

	// ------------------------------------------------------------ state

	var S = {
		dir: location.pathname,  // current folder url (encoded, trailing slash)
		items: [],       // all items in folder
		view: [],        // filtered + sorted
		sel: new Set(),  // selected urls
		anchor: null,    // shift-select anchor url
		kb: -1,          // keyboard cursor index into view
		perms: CGV.perms || [],
		acct: CGV.acct || '*',
		q: '',           // local filter
		srch: null,      // global search results {q, items, trunc}
		readme: '',
		loading: null,
		viewmode: localStorage.nui_view || 'auto',
		sortk: localStorage.nui_sortk || (CGV1.dsort == 'sz' ? 'sz' : CGV1.dsort == 'ts' ? 'ts' : 'name'),
		sortd: +(localStorage.nui_sortd || 1),
		theme: localStorage.nui_theme || 'auto'
	};

	if (!/\/$/.test(S.dir))
		S.dir += '/';

	function can(p) {
		return S.perms.indexOf(p) >= 0;
	}

	function rootUrl() {
		return SR + '/';
	}

	function isRoot(u) {
		return (u || S.dir) == rootUrl();
	}

	function parentUrl(u) {
		u = u.replace(/\/$/, '');
		return u.slice(0, u.lastIndexOf('/') + 1) || '/';
	}

	function urlName(u) {
		u = noq(u).replace(/\/$/, '');
		return dec(u.slice(u.lastIndexOf('/') + 1));
	}

	function dirTitle(u) {
		return isRoot(u) ? 'copyparty' : urlName(u);
	}

	// ------------------------------------------------------------ theme

	var mqDark = window.matchMedia('(prefers-color-scheme: dark)');

	function applyTheme() {
		var dark = S.theme == 'dark' || (S.theme == 'auto' && mqDark.matches);
		document.documentElement.classList.toggle('dark', dark);
		var m = document.querySelector('meta[name="theme-color"]');
		if (m)
			m.setAttribute('content', dark ? '#111113' : '#f6f6f4');
	}
	mqDark.addEventListener && mqDark.addEventListener('change', applyTheme);
	applyTheme();

	// ------------------------------------------------------------ toasts

	function toast(msg, opt) {
		opt = opt || {};
		var t = el('div', 'toast' + (opt.err ? ' err' : ''));
		t.innerHTML = '<span class="tm"></span>';
		t.firstChild.textContent = msg;
		if (opt.act) {
			var b = el('button', '', esc(opt.act[0]));
			b.onclick = function () {
				t.remove();
				opt.act[1]();
			};
			t.appendChild(b);
		}
		var x = el('button', '', ic('x'));
		x.setAttribute('aria-label', L.close);
		x.onclick = function () {
			t.remove();
		};
		t.appendChild(x);
		$('toasts').appendChild(t);
		var ttl = opt.ttl || (opt.err ? 8000 : 3200);
		setTimeout(function () {
			t.remove();
		}, ttl);
		return t;
	}

	function terr(e) {
		toast(e && e.message ? e.message : '' + e, { err: true });
	}

	// ------------------------------------------------------------ layers (menus, dialogs, viewer)
	// Each open layer owns one history entry, so the back button/gesture closes it.

	var LY = [];
	var afterPop = [];

	function pushLayer(ly) {
		LY.push(ly);
		history.pushState({ nui: 1, ly: LY.length }, '', location.href);
		return ly;
	}

	function closeLayer(then) {
		if (!LY.length) {
			then && then();
			return;
		}
		then && afterPop.push(then);
		history.back();
	}

	function closeAllLayers(then) {
		if (!LY.length) {
			then && then();
			return;
		}
		then && afterPop.push(then);
		history.go(-LY.length);
	}

	function popLayers(n) {
		while (LY.length > n) {
			var ly = LY.pop();
			try {
				ly.close();
			}
			catch (ex) {
				console.error(ex);
			}
		}
	}

	window.addEventListener('popstate', function (e) {
		var st = e.state || {};
		var n = st.ly || 0;
		if (LY.length > n) {
			popLayers(n);
		}
		else if (noq(location.pathname) != S.dir) {
			popLayers(0);
			go(location.pathname, { nopush: true });
		}
		var fns = afterPop;
		afterPop = [];
		fns.forEach(function (f) {
			setTimeout(f, 0);
		});
	});

	function overlay(build, opt) {
		// generic dimmed layer with a menu or dialog inside
		opt = opt || {};
		var wrap = el('div', 'layer' + (opt.nodim ? '' : ' dim'));
		var box = build(wrap);
		if (!box.querySelector('.sheet-grip'))
			box.insertBefore(el('div', 'sheet-grip'), box.firstChild);
		wrap.appendChild(box);
		wrap.addEventListener('mousedown', function (e) {
			if (e.target == wrap)
				closeLayer();
		});
		wrap.addEventListener('contextmenu', function (e) {
			if (e.target == wrap) {
				e.preventDefault();
				closeLayer();
			}
		});
		$('layers').appendChild(wrap);
		var prevFocus = document.activeElement;
		var ly = pushLayer({
			el: wrap,
			box: box,
			close: function () {
				wrap.remove();
				opt.onclose && opt.onclose();
				if (prevFocus && prevFocus.focus && document.contains(prevFocus))
					prevFocus.focus({ preventScroll: true });
			}
		});
		return ly;
	}

	// ---- menu

	function menu(anchor, items, opt) {
		opt = opt || {};
		var ly = overlay(function () {
			var m = el('div', 'menu');
			m.setAttribute('role', 'menu');
			if (opt.title)
				m.appendChild(el('div', 'mh', esc(opt.title)));
			items.forEach(function (it) {
				if (!it)
					return;
				if (it == '-') {
					m.appendChild(el('hr'));
					return;
				}
				if (it.head) {
					m.appendChild(el('div', 'mh', esc(it.head)));
					return;
				}
				var b = el('button', 'mi' + (it.danger ? ' dz' : ''));
				b.setAttribute('role', 'menuitem');
				b.innerHTML = (it.icon ? ic(it.icon) : '') + '<span>' + esc(it.label) + '</span>' +
					(it.on ? '<span class="chkm">' + ic('check') + '</span>' : '') +
					(it.key ? '<span class="k">' + esc(it.key) + '</span>' : '');
				b.onclick = function () {
					if (it.keep) {
						it.fn();
						return;
					}
					closeLayer(it.fn);
				};
				m.appendChild(b);
			});
			return m;
		}, { nodim: !MOB.matches });

		var m = ly.box;
		if (!MOB.matches) {
			var r, x, y;
			if (anchor && anchor.getBoundingClientRect) {
				r = anchor.getBoundingClientRect();
				x = opt.alignLeft ? r.left : r.right - m.offsetWidth;
				y = r.bottom + 4;
			}
			else {
				x = anchor.x;
				y = anchor.y;
			}
			var w = m.offsetWidth, h = m.offsetHeight;
			x = Math.max(8, Math.min(x, innerWidth - w - 8));
			if (y + h > innerHeight - 8)
				y = Math.max(8, (r ? r.top - h - 4 : y - h));
			m.style.left = x + 'px';
			m.style.top = y + 'px';
		}
		menuKeys(m);
		var first = m.querySelector('.mi');
		if (first && !COARSE.matches)
			first.focus({ preventScroll: true });
		return ly;
	}

	function menuKeys(m) {
		m.addEventListener('keydown', function (e) {
			var its = Array.prototype.slice.call(m.querySelectorAll('.mi')),
				i = its.indexOf(document.activeElement);
			if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
				e.preventDefault();
				i = e.key == 'ArrowDown' ? i + 1 : i - 1;
				if (i < 0)
					i = its.length - 1;
				its[i % its.length].focus();
			}
		});
	}

	// ---- dialog

	function dialog(title, body, acts, opt) {
		opt = opt || {};
		var ly = overlay(function () {
			var d = el('div', 'dlg' + (opt.wide ? ' wide' : ''));
			d.setAttribute('role', 'dialog');
			d.setAttribute('aria-modal', 'true');
			d.appendChild(el('h2', '', esc(title)));
			if (opt.sub) {
				var p = el('p', 'sub');
				p.textContent = opt.sub;
				d.appendChild(p);
			}
			if (body)
				d.appendChild(body);
			if (acts && acts.length) {
				var a = el('div', 'acts');
				acts.forEach(function (ac) {
					var b = el('button', 'btn ' + (ac.cls || 'ghost'), esc(ac.label));
					if (ac.grow)
						b.classList.add('grow');
					b.onclick = function () {
						ac.fn ? ac.fn(b) : closeLayer();
					};
					if (ac.id)
						b.id = ac.id;
					a.appendChild(b);
				});
				d.appendChild(a);
			}
			return d;
		}, opt);
		ly.box.addEventListener('keydown', function (e) {
			if (e.key == 'Enter' && e.target.tagName == 'INPUT' && opt.onenter) {
				e.preventDefault();
				opt.onenter();
			}
		});
		var f = ly.box.querySelector('input:not([type=checkbox])');
		if (f)
			setTimeout(function () {
				f.focus();
				if (opt.select)
					opt.select(f);
			}, MOB.matches ? 260 : 30);
		else {
			var bb = ly.box.querySelector('.acts .btn:last-child');
			bb && bb.focus();
		}
		return ly;
	}

	function prompt(title, label, val, okLabel, selfn) {
		return new Promise(function (resolve) {
			var body = el('label', 'fld');
			body.innerHTML = '<span>' + esc(label) + '</span><input class="inp" type="text" autocomplete="off" spellcheck="false">';
			var inp = body.querySelector('input');
			inp.value = val || '';
			var done = false;
			function ok() {
				var v = inp.value.trim();
				if (!v)
					return inp.focus();
				done = true;
				closeLayer(function () {
					resolve(v);
				});
			}
			dialog(title, body, [
				{ label: L.cancel },
				{ label: okLabel, cls: 'primary', fn: ok }
			], {
				onenter: ok,
				select: selfn || function (i) {
					i.select();
				},
				onclose: function () {
					if (!done)
						resolve(null);
				}
			});
		});
	}

	function confirm(title, okLabel, danger) {
		return new Promise(function (resolve) {
			var done = false;
			dialog(title, null, [
				{ label: L.cancel },
				{
					label: okLabel, cls: danger ? 'danger' : 'primary', fn: function () {
						done = true;
						closeLayer(function () {
							resolve(true);
						});
					}
				}
			], {
				onclose: function () {
					if (!done)
						resolve(false);
				}
			});
		});
	}

	// ------------------------------------------------------------ shell

	var app = $('app');

	function initShell() {
		$('brand').innerHTML = '<span class="logo">' + ic('folder') + '</span><span>copyparty</span>';
		$('brand').onclick = function (e) {
			e.preventDefault();
			go(rootUrl());
		};
		document.title = dirTitle(S.dir);

		var btns = {
			b_menu: ['menu', L.menu],
			b_up: ['arrowl', L.up],
			b_search: ['search', L.search],
			b_view: ['sliders', L.view],
			b_selx: ['x', L.cancel],
			b_searchx: ['x', L.close]
		};
		for (var k in btns) {
			$(k).innerHTML = ic(btns[k][0]);
			$(k).setAttribute('aria-label', btns[k][1]);
			$(k).title = btns[k][1];
		}
		document.querySelector('.side-close').innerHTML = ic('x');
		$('b_upload').innerHTML = ic('upload') + '<span>' + esc(L.upload) + '</span>';
		$('b_new').innerHTML = ic('plus') + '<span>' + esc(L.new_) + '</span>';
		$('fab').innerHTML = ic('plus');
		$('search').querySelector('.search-ic').innerHTML = ic('search');
		$('q').placeholder = L.search_ph;
		$('q').setAttribute('aria-label', L.search);
		renderSrvinf();
		app.hidden = false;
	}

	function renderSrvinf() {
		var m = /([\d.,]+ \S+) free of ([\d.,]+ \S+)/.exec(NUI.srvinf || '');
		var d = $('disk');
		if (!m) {
			d.hidden = true;
			return;
		}
		var p = function (s) {
			var n = parseFloat(s), u = s.split(' ')[1] || '';
			var mul = { B: 0, KiB: 1, MiB: 2, GiB: 3, TiB: 4, PiB: 5 }[u] || 0;
			return n * Math.pow(1024, mul);
		};
		var free = p(m[1]), tot = p(m[2]), used = tot ? Math.max(0, Math.min(1, 1 - free / tot)) : 0;
		d.innerHTML = '<div>' + esc(fmt(L.free, fsize(free), fsize(tot))) + '</div><div class="meter"><i style="width:' + (used * 100).toFixed(1) + '%"></i></div>';
	}

	function renderAcct() {
		var a = $('acct'), anon = S.acct == '*';
		if (anon) {
			a.innerHTML = '';
			var b = el('button', 'btn ghost wide', ic('user') + '<span>' + esc(L.login) + '</span>');
			b.onclick = function () {
				drawer(false);
				loginDialog();
			};
			a.appendChild(b);
		}
		else {
			a.innerHTML = '<span class="avatar">' + esc(S.acct.slice(0, 1)) + '</span><span class="who">' + esc(S.acct) + '</span>';
			var b2 = el('button', 'ibtn', ic('logout'));
			b2.title = L.logout;
			b2.setAttribute('aria-label', L.logout);
			b2.onclick = logout;
			a.appendChild(b2);
		}
	}

	// ---- drawer (mobile)

	var drawerLy = null;

	function drawer(open) {
		if (open && !drawerLy) {
			app.classList.add('drawer');
			drawerLy = pushLayer({
				close: function () {
					app.classList.remove('drawer');
					drawerLy = null;
				}
			});
		}
		else if (!open && drawerLy) {
			var i = LY.indexOf(drawerLy);
			if (i >= 0 && i == LY.length - 1)
				closeLayer();
			else {
				app.classList.remove('drawer');
				drawerLy = null;
			}
		}
	}

	// ---- folder tree (sidebar)

	var TREE = {};  // url -> {kids: [names], open: bool}

	function treeFetch(u) {
		var vp = dec(noq(u).slice(SR.length + 1).replace(/\/$/, ''));
		return req('GET', addq(u, 'tree=' + encodeURIComponent(vp))).then(function (x) {
			if (x.status != 200)
				throw new Error(errmsg(x));
			var j = JSON.parse(x.responseText);
			return (j.a || []).slice().sort(collator.compare);
		});
	}

	function treeEnsure(u) {
		var n = TREE[u] || (TREE[u] = { kids: null, open: false });
		if (n.kids)
			return Promise.resolve(n);
		if (n.p)
			return n.p;
		n.p = treeFetch(u).then(function (k) {
			n.kids = k;
			n.p = null;
			return n;
		}, function () {
			n.kids = [];
			n.p = null;
			return n;
		});
		return n.p;
	}

	function treeOpenTo(u) {
		// expand all ancestors of u
		var parts = noq(u).slice(SR.length + 1).split('/').filter(Boolean), acc = rootUrl(), ps = [treeEnsure(acc)];
		TREE[acc].open = true;
		for (var i = 0; i < parts.length - 1; i++) {
			acc += parts[i] + '/';
			(TREE[acc] || (TREE[acc] = { kids: null, open: false })).open = true;
			ps.push(treeEnsure(acc));
		}
		return Promise.all(ps);
	}

	function renderTree() {
		var nav = $('places');
		var root = rootUrl();
		var h = '<h3>' + esc(L.places) + '</h3>';
		h += treeNode(root, ic('home'), L.root, 0, true);
		nav.innerHTML = h;
	}

	function treeNode(u, icon, label, depth, isroot) {
		var n = TREE[u] || {}, cur = u == S.dir;
		var kids = n.kids, open = isroot || n.open;
		var h = '';
		if (!isroot) {
			h += '<div class="tnode' + (cur ? ' cur' : '') + (open && kids && kids.length ? ' open' : '') + '" data-u="' + esc(u) + '" role="treeitem">';
			h += '<span class="tw' + (kids && !kids.length ? ' leaf' : '') + '" data-tw="1">' + ic('chevr') + '</span>';
			h += icon + '<span class="tl">' + esc(label) + '</span></div>';
		}
		else {
			h += '<div class="tnode' + (cur ? ' cur' : '') + '" data-u="' + esc(u) + '"><span class="tw leaf"></span>' + icon + '<span class="tl">' + esc(label) + '</span></div>';
		}
		if (open && kids && kids.length) {
			h += '<div class="tkids"' + (isroot ? ' style="padding-left:0"' : '') + '>';
			kids.forEach(function (k) {
				h += treeNode(u + k + '/', ic('folder'), dec(k), depth + 1);
			});
			h += '</div>';
		}
		return h;
	}

	$('places').addEventListener('click', function (e) {
		var n = e.target.closest('.tnode');
		if (!n)
			return;
		var u = n.getAttribute('data-u');
		if (e.target.closest('[data-tw]')) {
			var t = TREE[u] || (TREE[u] = { kids: null, open: false });
			t.open = !t.open;
			treeEnsure(u).then(renderTree);
			renderTree();
			return;
		}
		(TREE[u] || (TREE[u] = {})).open = true;
		drawer(false);
		go(u);
	});

	// ------------------------------------------------------------ listing

	var collator = new Intl.Collator(LOC, { numeric: true, sensitivity: 'base' }).compare;
	collator = { compare: collator };

	function mkItem(base, f, isdir) {
		var href = f.href, raw = noq(href).replace(/\/$/, '');
		var name = dec(raw.slice(raw.lastIndexOf('/') + 1));
		var url = /^\//.test(href) ? href : base + href;
		return {
			url: url,
			name: name,
			dir: isdir,
			sz: f.sz || 0,
			ts: f.ts || 0,
			tags: f.tags || {},
			type: ftype(name, isdir),
			nfiles: f.tags && f.tags['.files']
		};
	}

	function setListing(j, u) {
		S.items = [];
		(j.dirs || []).forEach(function (d) {
			S.items.push(mkItem(u, d, true));
		});
		(j.files || []).forEach(function (f) {
			S.items.push(mkItem(u, f, false));
		});
		if (j.perms)
			S.perms = j.perms;
		if (j.acct)
			S.acct = j.acct;
		var rm = (j.readmes || []).filter(Boolean);
		S.readme = rm.length ? rm[rm.length - 1] : '';
	}

	function applyView() {
		var q = S.q.toLowerCase(), it = S.srch ? S.srch.items : S.items;
		var v = q && !S.srch ? it.filter(function (x) {
			return x.name.toLowerCase().indexOf(q) >= 0;
		}) : it.slice();
		var k = S.sortk, d = S.sortd;
		v.sort(function (a, b) {
			if (a.dir != b.dir)
				return a.dir ? -1 : 1;
			var r = 0;
			if (k == 'sz')
				r = a.sz - b.sz;
			else if (k == 'ts')
				r = a.ts - b.ts;
			if (!r)
				r = collator.compare(a.name, b.name);
			return r * d;
		});
		S.view = v;
	}

	function isGrid() {
		if (S.viewmode == 'grid')
			return true;
		if (S.viewmode == 'list')
			return false;
		var f = S.items.filter(function (x) {
			return !x.dir;
		});
		var vis = f.filter(function (x) {
			return x.type == 'img' || x.type == 'vid';
		}).length;
		return vis >= 4 && vis >= f.length * 0.6;
	}

	function thumbUrl(it) {
		if (it.type != 'img' && it.type != 'vid')
			return '';
		if (/^(svg|ico)$/.test(fext(it.name)))
			return '';
		return addq(it.url, 'th=' + (CGV1.dcrop == 'n' ? 'wf' : 'w') + (devicePixelRatio > 1.5 && CGV1.dth3x != 'n' ? '3' : ''));
	}

	function metaLine(it) {
		var a = [];
		if (S.srch) {
			var p = parentUrl(noq(it.url));
			a.push(dec(p.slice(SR.length)) || '/');
		}
		if (it.dir) {
			if (it.nfiles !== undefined)
				a.push(nfiles(it.nfiles));
		}
		else
			a.push(fsize(it.sz));
		if (it.ts)
			a.push(fdate(it.ts));
		return a.join(' · ');
	}

	function nfiles(n) {
		return n == 1 ? L.files_1 : fmt(L.files_n, n.toLocaleString(LOC));
	}

	function hilite(name) {
		var q = S.q;
		if (!q || S.srch)
			return esc(name);
		var i = name.toLowerCase().indexOf(q.toLowerCase());
		if (i < 0)
			return esc(name);
		return esc(name.slice(0, i)) + '<mark>' + esc(name.slice(i, i + q.length)) + '</mark>' + esc(name.slice(i + q.length));
	}

	function rowHtml(it, i) {
		var t = TICON[it.type], th = thumbUrl(it), sel = S.sel.has(it.url);
		var h = '<div class="row' + (sel ? ' sel' : '') + (it.url == Player.now() ? ' now' : '') + '" role="listitem" data-i="' + i + '"' + (!COARSE.matches && !S.srch ? ' draggable="true"' : '') + '>';
		h += '<span class="ck" data-ck="1"><i>' + ic('check') + '</i></span>';
		h += '<span class="nm"><span class="fi ' + t[1] + '">' + ic(t[0]) + (th ? '<img loading="lazy" decoding="async" alt="" src="' + esc(th) + '">' : '') + '</span>';
		h += '<span class="tx"><span class="n" title="' + esc(it.name) + '">' + hilite(it.name) + '</span><span class="m">' + esc(metaLine(it)) + '</span></span></span>';
		h += '<span class="sz"' + (it.dir && it.nfiles !== undefined ? ' title="' + esc(nfiles(it.nfiles)) + '"' : '') + '>' + (it.dir && !it.sz ? '' : esc(fsize(it.sz))) + '</span>';
		h += '<span class="dt">' + esc(fdate(it.ts)) + '</span>';
		h += '<button class="ibtn more" data-more="1" aria-label="' + esc(L.more) + '" tabindex="-1">' + ic('more') + '</button>';
		h += '</div>';
		return h;
	}

	function renderHdr() {
		var hd = $('hdr');
		var arrow = function (k) {
			return S.sortk == k ? ic(S.sortd > 0 ? 'arrowup' : 'arrowdown') : '';
		};
		hd.innerHTML = '<span data-ck="all" class="ck" title="' + esc(L.select_all) + '"><i>' + ic('check') + '</i></span>' +
			'<span data-sort="name"' + (S.sortk == 'name' ? ' class="on"' : '') + '>' + esc(L.name) + arrow('name') + '</span>' +
			'<span data-sort="sz" class="r' + (S.sortk == 'sz' ? ' on' : '') + '">' + arrow('sz') + esc(L.size) + '</span>' +
			'<span data-sort="ts"' + (S.sortk == 'ts' ? ' class="on"' : '') + '>' + esc(L.modified) + arrow('ts') + '</span><span></span>';
	}

	function render(keepScroll) {
		applyView();
		var grid = isGrid();
		var list = $('list');
		list.classList.toggle('grid', grid);
		list.classList.remove('skel');
		$('hdr').classList.toggle('hide', grid || !S.view.length);
		renderHdr();

		var h = '';
		for (var i = 0; i < S.view.length; i++)
			h += rowHtml(S.view[i], i);
		list.innerHTML = h;
		list.querySelectorAll('.fi img').forEach(function (im) {
			im.onload = function () {
				im.classList.add('ok');
			};
			im.onerror = function () {
				im.remove();
			};
			if (im.complete && im.naturalWidth)
				im.classList.add('ok');
		});

		renderEmpty();
		renderReadme();
		renderCrumbs();
		renderSel();
		if (!keepScroll)
			$('scroll').scrollTop = 0;
	}

	function renderEmpty() {
		var e = $('empty');
		app.classList.remove('gate');
		if (S.view.length) {
			e.hidden = true;
			return;
		}
		e.hidden = false;
		if (S.srch) {
			e.innerHTML = '<div class="art">' + ic('search') + '</div><h2>' + esc(L.search_none) + '</h2>';
			return;
		}
		if (S.q) {
			e.innerHTML = '<div class="art">' + ic('search') + '</div><h2>' + esc(fmt(L.nomatch, S.q)) + '</h2><div class="acts"></div>';
			if (CGV1.have_up2k_idx && S.acct != '*')
				addBtn(e.querySelector('.acts'), 'ghost', 'search', fmt(L.search_all, S.q), function () {
					globalSearch(S.q);
				});
			return;
		}
		if (S.acct == '*' && !S.items.length && !can('read') && !can('write')) {
			e.innerHTML = '';
			e.appendChild(loginCard());
			app.classList.add('gate');
			return;
		}
		if (!can('read') && !can('write') && !S.items.length) {
			e.innerHTML = '<div class="art">' + ic('lock') + '</div><h2>' + esc(L.noaccess) + '</h2>';
			return;
		}
		var ro = !can('read');
		e.innerHTML = '<div class="art">' + ic(ro ? 'upload' : 'folder') + '</div><h2>' + esc(ro ? L.wonly : L.empty) + '</h2><div class="acts"></div>';
		if (can('write')) {
			var a = e.querySelector('.acts');
			addBtn(a, 'primary', 'upload', L.upload_files, pickFiles);
			addBtn(a, 'ghost', 'folderplus', L.new_folder, mkdir);
		}
	}

	function addBtn(parent, cls, icon, label, fn) {
		var b = el('button', 'btn ' + cls, ic(icon) + '<span>' + esc(label) + '</span>');
		b.onclick = fn;
		parent.appendChild(b);
		return b;
	}

	function renderReadme() {
		var r = $('readme');
		if (!S.readme || S.srch || S.q) {
			r.hidden = true;
			return;
		}
		r.hidden = false;
		r.innerHTML = '<h4>' + ic('filetext') + 'README</h4><pre></pre>';
		r.querySelector('pre').textContent = S.readme;
	}

	function renderCrumbs() {
		var c = $('crumbs'), bar = $('bar');
		var mt = $('mtitle');
		bar.classList.toggle('root', isRoot() && !S.srch);
		if (S.srch) {
			c.innerHTML = '<a href="' + esc(S.dir) + '" data-u="' + esc(S.dir) + '">' + ic('arrowl') + '</a><span class="sep">' + ic('chevr') + '</span><a>' + esc(fmt(L.search_res, S.srch.q)) + '</a>';
			mt.textContent = fmt(L.search_res, S.srch.q);
			return;
		}
		var parts = S.dir.slice(SR.length + 1).split('/').filter(Boolean);
		var acc = rootUrl();
		var h = '<a class="home" href="' + esc(acc) + '" data-u="' + esc(acc) + '" title="' + esc(L.root) + '">' + ic('home') + (parts.length ? '' : ' ' + esc(L.root)) + '</a>';
		parts.forEach(function (p) {
			acc += p + '/';
			h += '<span class="sep">' + ic('chevr') + '</span><a href="' + esc(acc) + '" data-u="' + esc(acc) + '">' + esc(dec(p)) + '</a>';
		});
		c.innerHTML = h;
		mt.textContent = dirTitle(S.dir);
		// keep the current folder visible when the path is long
		c.scrollLeft = c.scrollWidth;
	}

	$('crumbs').addEventListener('click', function (e) {
		var a = e.target.closest('a[data-u]');
		if (!a || e.ctrlKey || e.metaKey || e.button)
			return;
		e.preventDefault();
		if (S.srch) {
			clearSearch();
			return;
		}
		go(a.getAttribute('data-u'));
	});

	function skeleton() {
		var list = $('list');
		list.classList.remove('grid');
		list.classList.add('skel');
		var h = '';
		for (var i = 0; i < 8; i++)
			h += '<div class="row"><span></span><span class="nm"><span class="fi" style="background:var(--surface-2)"></span><span class="bone" style="width:' + (30 + (i * 37) % 45) + '%"></span></span><span><span class="bone" style="width:60%;margin-left:auto"></span></span><span><span class="bone" style="width:70%"></span></span><span></span></div>';
		list.innerHTML = h;
		$('empty').hidden = true;
		$('readme').hidden = true;
	}

	// ------------------------------------------------------------ navigation

	var navSeq = 0;
	var scrollMem = {};

	function go(u, opt) {
		opt = opt || {};
		u = noq(u);
		if (!/\/$/.test(u))
			u += '/';
		var seq = ++navSeq;
		var prev = S.dir;
		scrollMem[prev] = $('scroll').scrollTop;

		if (S.srch && !opt.keepSearch)
			S.srch = null;
		if (!opt.keepQ) {
			S.q = '';
			$('q').value = '';
		}
		var skt = setTimeout(function () {
			if (seq == navSeq)
				skeleton();
		}, 160);

		return req('GET', addq(u, 'ls')).then(function (x) {
			clearTimeout(skt);
			if (seq != navSeq)
				return;
			if (x.status == 404 && u != rootUrl()) {
				toast(errmsg(x), { err: true });
				return go(parentUrl(u), opt);
			}
			var j;
			if (x.status >= 400) {
				j = { dirs: [], files: [], perms: [], acct: S.acct };
				if (x.status != 401 && x.status != 403)
					toast(errmsg(x), { err: true });
			}
			else
				j = JSON.parse(x.responseText);
			S.dir = u;
			S.sel.clear();
			S.kb = -1;
			setListing(j, u);
			if (!opt.nopush && u != noq(location.pathname))
				history.pushState({ nui: 1, ly: 0 }, '', u);
			document.title = dirTitle(u);
			render();
			if (opt.restore && scrollMem[u])
				$('scroll').scrollTop = scrollMem[u];
			if (opt.hl)
				highlight(opt.hl);
			renderAcct();
			treeOpenTo(u).then(renderTree);
			renderTree();
			updateUploadUi();
		}, function (e) {
			clearTimeout(skt);
			if (seq == navSeq) {
				render(true);
				terr(e);
			}
		});
	}

	function refresh(hl) {
		return go(S.dir, { nopush: true, keepQ: true, hl: hl, restore: true }).then(function () {
			// tree may have changed (new / renamed folders)
			delete TREE[S.dir];
			treeOpenTo(S.dir).then(renderTree);
		});
	}

	function highlight(urls) {
		if (!Array.isArray(urls))
			urls = [urls];
		var first = null;
		urls.forEach(function (u) {
			var i = S.view.findIndex(function (x) {
				return noq(x.url).replace(/\/$/, '') == noq(u).replace(/\/$/, '');
			});
			if (i < 0)
				return;
			var r = rowEl(i);
			if (r) {
				r.classList.add('hl');
				first = first || r;
			}
		});
		if (first)
			first.scrollIntoView({ block: 'nearest' });
	}

	function rowEl(i) {
		return $('list').querySelector('.row[data-i="' + i + '"]');
	}

	// ------------------------------------------------------------ selection

	function selItems() {
		var it = S.srch ? S.srch.items : S.items;
		return it.filter(function (x) {
			return S.sel.has(x.url);
		});
	}

	function renderSel() {
		var n = S.sel.size;
		$('list').classList.toggle('selmode', n > 0);
		app.classList.toggle('selecting', n > 0);
		$('selbar').hidden = !n;
		var hd = $('hdr').querySelector('.ck');
		if (hd)
			hd.parentNode.classList.toggle('allsel', n && n == S.view.length);
		$('list').querySelectorAll('.row').forEach(function (r) {
			var it = S.view[+r.getAttribute('data-i')];
			r.classList.toggle('sel', !!it && S.sel.has(it.url));
		});
		if (!n)
			return;
		$('selcount').textContent = fmt(L.nsel, n);
		var acts = $('selacts');
		acts.innerHTML = '';
		var items = selItems();
		bulkActions(items).forEach(function (a) {
			var b = el('button', 'btn' + (a.danger ? ' dz' : ''), ic(a.icon) + '<span>' + esc(a.label) + '</span>');
			b.title = a.label;
			b.onclick = function (e) {
				a.fn(e, b);
			};
			acts.appendChild(b);
		});
	}

	function toggleSel(it, on) {
		if (on === undefined)
			on = !S.sel.has(it.url);
		if (on)
			S.sel.add(it.url);
		else
			S.sel.delete(it.url);
		S.anchor = it.url;
	}

	function rangeSel(i) {
		var a = S.view.findIndex(function (x) {
			return x.url == S.anchor;
		});
		if (a < 0)
			a = i;
		var lo = Math.min(a, i), hi = Math.max(a, i);
		for (var k = lo; k <= hi; k++)
			S.sel.add(S.view[k].url);
	}

	function clearSel() {
		S.sel.clear();
		renderSel();
	}

	// ------------------------------------------------------------ list interaction

	var list = $('list');
	var lp = null;  // long-press state

	list.addEventListener('click', function (e) {
		var r = e.target.closest('.row');
		if (!r || lp && lp.fired) {
			if (lp)
				lp.fired = false;
			return;
		}
		var i = +r.getAttribute('data-i'), it = S.view[i];
		if (!it)
			return;
		S.kb = i;
		if (e.target.closest('[data-more]')) {
			e.stopPropagation();
			itemMenu(it, e.target.closest('[data-more]'));
			return;
		}
		var ck = e.target.closest('[data-ck]');
		if (e.shiftKey && S.anchor && !S.srch) {
			rangeSel(i);
			renderSel();
			return;
		}
		if (!S.srch && (ck || e.ctrlKey || e.metaKey || S.sel.size)) {
			toggleSel(it);
			renderSel();
			return;
		}
		openItem(it);
	});

	list.addEventListener('contextmenu', function (e) {
		var r = e.target.closest('.row');
		if (!r || e.shiftKey)
			return;
		var it = S.view[+r.getAttribute('data-i')];
		if (!it)
			return;
		e.preventDefault();
		if (COARSE.matches)
			return;  // long-press handles touch
		if (S.sel.size > 1 && S.sel.has(it.url)) {
			bulkMenu({ x: e.clientX, y: e.clientY });
			return;
		}
		itemMenu(it, { x: e.clientX, y: e.clientY });
	});

	list.addEventListener('touchstart', function (e) {
		var r = e.target.closest('.row');
		if (!r || e.touches.length > 1 || S.srch)
			return;
		var t = e.touches[0];
		lp = {
			x: t.clientX, y: t.clientY, fired: false,
			tm: setTimeout(function () {
				var it = S.view[+r.getAttribute('data-i')];
				if (!it)
					return;
				lp.fired = true;
				if (navigator.vibrate)
					navigator.vibrate(12);
				toggleSel(it, true);
				renderSel();
			}, 450)
		};
	}, { passive: true });

	list.addEventListener('touchmove', function (e) {
		if (!lp)
			return;
		var t = e.touches[0];
		if (Math.abs(t.clientX - lp.x) > 10 || Math.abs(t.clientY - lp.y) > 10)
			clearTimeout(lp.tm);
	}, { passive: true });

	list.addEventListener('touchend', function () {
		if (lp)
			clearTimeout(lp.tm);
	});

	$('hdr').addEventListener('click', function (e) {
		var s = e.target.closest('[data-sort]');
		if (s) {
			var k = s.getAttribute('data-sort');
			if (S.sortk == k)
				S.sortd = -S.sortd;
			else {
				S.sortk = k;
				S.sortd = k == 'name' ? 1 : -1;
			}
			saveSort();
			render(true);
			return;
		}
		if (e.target.closest('[data-ck]')) {
			if (S.sel.size == S.view.length)
				S.sel.clear();
			else
				S.view.forEach(function (x) {
					S.sel.add(x.url);
				});
			renderSel();
		}
	});

	function saveSort() {
		localStorage.nui_sortk = S.sortk;
		localStorage.nui_sortd = S.sortd;
	}

	// ---- internal drag & drop (move items onto folders)

	var dragItems = null;

	list.addEventListener('dragstart', function (e) {
		var r = e.target.closest('.row');
		if (!r)
			return;
		var it = S.view[+r.getAttribute('data-i')];
		if (!it || !can('move')) {
			e.preventDefault();
			return;
		}
		dragItems = S.sel.has(it.url) ? selItems() : [it];
		e.dataTransfer.effectAllowed = 'move';
		e.dataTransfer.setData('text/x-nui', '1');
		e.dataTransfer.setData('text/uri-list', location.origin + it.url);
	});

	list.addEventListener('dragend', function () {
		dragItems = null;
		clearDropTgt();
	});

	function clearDropTgt() {
		document.querySelectorAll('.droptgt').forEach(function (x) {
			x.classList.remove('droptgt');
		});
	}

	function dropTarget(e) {
		var r = e.target.closest && e.target.closest('.row');
		if (r) {
			var it = S.view[+r.getAttribute('data-i')];
			if (it && it.dir && !(dragItems && dragItems.indexOf(it) >= 0))
				return { el: r, url: it.url, name: it.name };
			return null;
		}
		var a = e.target.closest && e.target.closest('#crumbs a[data-u]');
		if (a && a.getAttribute('data-u') != S.dir)
			return { el: a, url: a.getAttribute('data-u'), name: dirTitle(a.getAttribute('data-u')) };
		var t = e.target.closest && e.target.closest('.tnode');
		if (t && t.getAttribute('data-u') != S.dir)
			return { el: t, url: t.getAttribute('data-u'), name: dirTitle(t.getAttribute('data-u')) };
		return null;
	}

	// ------------------------------------------------------------ external drop (upload)

	var dz = $('dropzone'), dzDepth = 0;

	function isFileDrag(e) {
		var t = e.dataTransfer && e.dataTransfer.types;
		return t && Array.prototype.indexOf.call(t, 'Files') >= 0 && !dragItems;
	}

	document.addEventListener('dragenter', function (e) {
		if (isFileDrag(e)) {
			dzDepth++;
			if (can('write')) {
				dz.hidden = false;
				dzText(null);
			}
		}
	});

	document.addEventListener('dragleave', function (e) {
		if (isFileDrag(e) && --dzDepth <= 0) {
			dzDepth = 0;
			dz.hidden = true;
			clearDropTgt();
		}
	});

	function dzText(tgt) {
		dz.firstChild.innerHTML = '<div>' + ic('upload') + esc(L.up_drop) + '<small>' + esc(fmt(L.up_to, tgt ? tgt.name : dirTitle(S.dir))) + '</small></div>';
	}

	var lastTgt = null;
	document.addEventListener('dragover', function (e) {
		var internal = !!dragItems;
		if (!internal && !isFileDrag(e))
			return;
		var tgt = dropTarget(e);
		if (internal) {
			if (tgt) {
				e.preventDefault();
				e.dataTransfer.dropEffect = e.ctrlKey || e.altKey ? 'copy' : 'move';
			}
		}
		else {
			e.preventDefault();
			e.dataTransfer.dropEffect = can('write') ? 'copy' : 'none';
		}
		if ((tgt && tgt.el) != (lastTgt && lastTgt.el)) {
			clearDropTgt();
			if (tgt)
				tgt.el.classList.add('droptgt');
			if (!internal)
				dzText(tgt);
			lastTgt = tgt;
		}
	});

	document.addEventListener('drop', function (e) {
		var tgt = dropTarget(e);
		clearDropTgt();
		lastTgt = null;
		dz.hidden = true;
		dzDepth = 0;
		if (dragItems) {
			e.preventDefault();
			var its = dragItems;
			dragItems = null;
			if (tgt)
				cpmv(its, tgt.url, e.ctrlKey || e.altKey);
			return;
		}
		if (!isFileDrag(e))
			return;
		e.preventDefault();
		if (!can('write'))
			return toast(L.up_noperm, { err: true });
		var base = tgt ? noq(tgt.url) : S.dir;
		gatherDrop(e.dataTransfer).then(function (fl) {
			Up.add(fl, base);
		});
	});

	function gatherDrop(dt) {
		var its = dt.items, ents = [];
		if (its && its.length && its[0].webkitGetAsEntry) {
			for (var i = 0; i < its.length; i++) {
				var en = its[i].webkitGetAsEntry && its[i].webkitGetAsEntry();
				if (en)
					ents.push(en);
			}
		}
		if (!ents.length)
			return Promise.resolve(Array.prototype.map.call(dt.files, function (f) {
				return { f: f, rel: '' };
			}));
		var out = [];
		function walk(en, path) {
			if (en.isFile)
				return new Promise(function (ok) {
					en.file(function (f) {
						out.push({ f: f, rel: path });
						ok();
					}, function () {
						ok();
					});
				});
			if (!en.isDirectory)
				return Promise.resolve();
			var rd = en.createReader(), all = [];
			return new Promise(function (ok) {
				function more() {
					rd.readEntries(function (es) {
						if (!es.length)
							return ok(all);
						all = all.concat(es);
						more();
					}, function () {
						ok(all);
					});
				}
				more();
			}).then(function (es) {
				return Promise.all(es.map(function (x) {
					return walk(x, path + en.name + '/');
				}));
			});
		}
		return Promise.all(ents.map(function (en) {
			return walk(en, '');
		})).then(function () {
			return out;
		});
	}

	// ------------------------------------------------------------ actions

	function itemActions(it) {
		var a = [], wr = can('write'), mv = can('move') && CGV1.have_mv !== false, rm = can('delete') && CGV1.have_del !== false;
		if (S.srch)
			wr = mv = rm = false;
		a.push({ icon: it.dir ? 'folder' : 'external', label: L.open, fn: function () { openItem(it); } });
		if (S.srch)
			a.push({ icon: 'folder', label: L.open_dir, fn: function () { go(parentUrl(noq(it.url)), { hl: it.url }); } });
		if (!it.dir && editable(it))
			a.push({ icon: 'pencil', label: L.edit, fn: function () { location.href = addq(it.url, 'edit'); } });
		if (it.dir) {
			if (CGV1.have_zip !== false)
				a.push({ icon: 'download', label: L.download_zip, fn: function () { dl(addq(it.url, 'zip')); } });
		}
		else
			a.push({ icon: 'download', label: L.download, fn: function () { dl(addq(it.url, 'dl')); } });
		if (canShare())
			a.push({ icon: 'link', label: L.share, fn: function () { shareDialog([it]); } });
		a.push('-');
		if (mv)
			a.push({ icon: 'pencil', label: L.rename, key: COARSE.matches ? '' : 'F2', fn: function () { rename(it); } });
		if (mv)
			a.push({ icon: 'move', label: L.move + '…', fn: function () { pickDest([it], false); } });
		if (can('read') && !S.srch)
			a.push({ icon: 'copy', label: L.copy + '…', fn: function () { pickDest([it], true); } });
		a.push({ icon: 'info', label: L.info, fn: function () { infoDialog(it); } });
		if (!S.srch && !COARSE.matches)
			a.push({ icon: 'checksq', label: L.select, fn: function () { toggleSel(it, true); renderSel(); } });
		if (rm) {
			a.push('-');
			a.push({ icon: 'trash', label: L.del, danger: true, key: COARSE.matches ? '' : 'Del', fn: function () { del([it]); } });
		}
		return a;
	}

	function itemMenu(it, anchor) {
		menu(anchor, itemActions(it), { title: MOB.matches ? it.name : null });
	}

	function bulkActions(items) {
		var a = [], mv = can('move') && CGV1.have_mv !== false, rm = can('delete') && CGV1.have_del !== false;
		if (CGV1.have_zip !== false || items.length == 1)
			a.push({ icon: 'download', label: L.download, fn: function () { dlSel(items); } });
		if (canShare())
			a.push({ icon: 'link', label: L.share, fn: function () { shareDialog(items); } });
		if (mv)
			a.push({ icon: 'move', label: L.move, fn: function () { pickDest(items, false); } });
		if (can('read'))
			a.push({ icon: 'copy', label: L.copy, fn: function () { pickDest(items, true); } });
		if (mv && items.length == 1)
			a.push({ icon: 'pencil', label: L.rename, fn: function () { rename(items[0]); } });
		if (rm)
			a.push({ icon: 'trash', label: L.del, danger: true, fn: function () { del(items); } });
		if (MOB.matches && a.length > 4) {
			// bottom bar: four buttons plus overflow
			var extra = a.splice(3);
			a.push({
				icon: 'more', label: L.more, fn: function (e, b) {
					menu(b, extra.concat(['-', { icon: 'checksq', label: L.select_all, fn: selectAll }]));
				}
			});
		}
		else if (!MOB.matches && S.sel.size < S.view.length)
			a.push({ icon: 'checksq', label: L.select_all, fn: selectAll });
		return a;
	}

	function bulkMenu(anchor) {
		menu(anchor, bulkActions(selItems()), { title: fmt(L.nsel, S.sel.size) });
	}

	function selectAll() {
		S.view.forEach(function (x) {
			S.sel.add(x.url);
		});
		renderSel();
	}

	function canShare() {
		return CGV1.have_shr && S.acct != '*' && CGV1.shr_who != 'no' && !S.srch && (can('read') || can('admin'));
	}

	function editable(it) {
		var ex = fext(it.name);
		var rw = ('' + (CGV1.rw_edit || 'md')).split(/[ ,]+/);
		return can('write') && rw.indexOf(ex) >= 0;
	}

	function dl(u) {
		var a = el('a');
		a.href = u;
		a.download = '';
		document.body.appendChild(a);
		a.click();
		a.remove();
	}

	function dlSel(items) {
		if (items.length == 1 && !items[0].dir)
			return dl(addq(items[0].url, 'dl'));
		if (items.length == 1)
			return dl(addq(items[0].url, 'zip'));
		// zip a selection: multipart post with relative names
		var f = el('form');
		f.method = 'post';
		f.enctype = 'multipart/form-data';
		f.action = addq(S.dir, 'zip');
		f.style.display = 'none';
		var add = function (k, v) {
			var i = el('input');
			i.type = 'hidden';
			i.name = k;
			i.value = v;
			f.appendChild(i);
		};
		add('act', 'zip');
		add('files', items.map(function (x) {
			return noq(x.url).slice(S.dir.length);
		}).join('\n'));
		document.body.appendChild(f);
		f.submit();
		f.remove();
	}

	function openItem(it) {
		if (it.dir)
			return go(it.url);
		if (it.type == 'aud')
			return Player.playFrom(it, (S.srch ? S.srch.items : S.view).filter(function (x) {
				return x.type == 'aud';
			}));
		Viewer.open(it, (S.srch ? S.srch.items : S.view).filter(function (x) {
			return !x.dir && x.type != 'aud';
		}));
	}

	function mkdir() {
		prompt(L.new_folder, L.folder_name, '', L.create).then(function (n) {
			if (!n)
				return;
			req('POST', S.dir, form({ act: 'mkdir', name: n })).then(function (x) {
				if (x.status >= 400)
					throw new Error(errmsg(x));
				var nu = x.getResponseHeader('X-New-Dir');
				refresh(nu ? nu + '/' : S.dir + encodeURIComponent(n) + '/');
			}).catch(terr);
		});
	}

	function newText() {
		prompt(L.new_text, L.file_name, '.md', L.create, function (i) {
			i.setSelectionRange(0, 0);
		}).then(function (n) {
			if (!n)
				return;
			req('POST', S.dir, form({ act: 'new_md', name: n })).then(function (x) {
				if (x.status >= 400)
					throw new Error(errmsg(x));
				var u = x.responseURL;
				if (u && /[?&]edit\b/.test(u))
					location.href = u;
				else
					refresh(S.dir + encodeURIComponent(n));
			}).catch(terr);
		});
	}

	function rename(it) {
		var dot = it.dir ? -1 : it.name.lastIndexOf('.');
		prompt(L.rename, it.dir ? L.folder_name : L.file_name, it.name, L.rename, function (i) {
			i.focus();
			i.setSelectionRange(0, dot > 0 ? dot : it.name.length);
		}).then(function (n) {
			if (!n || n == it.name)
				return;
			if (n.indexOf('/') >= 0)
				return toast('/', { err: true });
			var base = parentUrl(noq(it.url));
			var dst = base + encodeURIComponent(n);
			req('POST', addq(noq(it.url), 'move=' + encodeURIComponent(dec(dst)))).then(function (x) {
				if (x.status >= 400)
					throw new Error(errmsg(x));
				toast(L.renamed);
				delete TREE[base];
				refresh(dst + (it.dir ? '/' : ''));
			}).catch(terr);
		});
	}

	function del(items) {
		var t = items.length == 1 ? fmt(L.del_q1, items[0].name) : fmt(L.del_qn, items.length);
		var go_ = function () {
			var errs = [];
			var seq = items.reduce(function (p, it) {
				return p.then(function () {
					return req('POST', addq(noq(it.url), 'delete')).then(function (x) {
						if (x.status >= 400)
							errs.push(it.name + ': ' + errmsg(x));
					}, function (e) {
						errs.push(it.name + ': ' + e.message);
					});
				});
			}, Promise.resolve());
			seq.then(function () {
				if (errs.length)
					toast(errs.join('\n'), { err: true });
				else
					toast(L.deleted);
				S.sel.clear();
				Viewer.isOpen() && closeAllLayers();
				refresh();
			});
		};
		if (CGV1.dqdel === 0 || CGV1.dqdel === '0')
			return go_();
		confirm(t, L.del, true).then(function (ok) {
			if (ok)
				go_();
		});
	}

	function cpmv(items, dest, copy) {
		dest = noq(dest);
		if (!/\/$/.test(dest))
			dest += '/';
		var errs = [], done = [];
		var seq = items.reduce(function (p, it) {
			return p.then(function () {
				var src = noq(it.url);
				var dst = dest + encodeURIComponent(it.name);
				if (parentUrl(src) == dest && !copy)
					return;
				if (it.dir && (dest + '/').indexOf(src) == 0)
					return errs.push(it.name + ': ' + L.noperm);
				return req('POST', addq(src, (copy ? 'copy=' : 'move=') + encodeURIComponent(dec(dst)))).then(function (x) {
					if (x.status >= 400)
						errs.push(it.name + ': ' + errmsg(x));
					else
						done.push(dst);
				}, function (e) {
					errs.push(it.name + ': ' + e.message);
				});
			});
		}, Promise.resolve());
		return seq.then(function () {
			if (errs.length)
				toast(errs.join('\n'), { err: true });
			if (done.length)
				toast(copy ? L.copied : L.moved, {
					act: [dirTitle(dest), function () {
						go(dest, { hl: done });
					}]
				});
			S.sel.clear();
			TREE = {};
			refresh();
		});
	}

	// ---- destination picker (move / copy)

	function pickDest(items, copy) {
		var body = el('div', 'picker');
		body.innerHTML = '<div class="ph"><button class="ibtn" data-pu="1">' + ic('arrowl') + '</button><span class="pp"></span><button class="ibtn" data-pn="1" title="' + esc(L.new_folder) + '">' + ic('folderplus') + '</button></div><div class="pl"></div>';
		var cur = S.dir, okBtn;
		var srcDirs = items.map(function (x) {
			return parentUrl(noq(x.url));
		});
		function load(u) {
			cur = u;
			var pp = body.querySelector('.pp');
			pp.textContent = '‎' + (dec(u.slice(SR.length)).replace(/(.)\/$/, '$1') || '/') + '‎';
			body.querySelector('[data-pu]').disabled = isRoot(u);
			var pl = body.querySelector('.pl');
			pl.innerHTML = '<div class="pe">…</div>';
			req('GET', addq(u, 'ls')).then(function (x) {
				if (cur != u)
					return;
				var j = x.status < 400 ? JSON.parse(x.responseText) : { dirs: [] };
				var ds = (j.dirs || []).map(function (d) {
					return mkItem(u, d, true);
				}).filter(function (d) {
					return !items.some(function (s) {
						return s.dir && noq(s.url) == noq(d.url);
					});
				}).sort(function (a, b) {
					return collator.compare(a.name, b.name);
				});
				pl.innerHTML = ds.length ? '' : '<div class="pe">' + esc(L.nofolders) + '</div>';
				ds.forEach(function (d) {
					var b = el('button', 'pi', ic('folder') + '<span class="tl"></span><span class="chev">' + ic('chevr') + '</span>');
					b.querySelector('.tl').textContent = d.name;
					b.onclick = function () {
						load(noq(d.url));
					};
					pl.appendChild(b);
				});
				var wr = (j.perms || []).indexOf('write') >= 0;
				var same = !copy && srcDirs.every(function (s) {
					return s == u;
				});
				if (okBtn)
					okBtn.disabled = !wr || same;
				body.querySelector('[data-pn]').disabled = !wr;
			}, function (e) {
				pl.innerHTML = '<div class="pe"></div>';
				pl.firstChild.textContent = e.message;
			});
		}
		body.querySelector('[data-pu]').onclick = function () {
			load(parentUrl(cur));
		};
		body.querySelector('[data-pn]').onclick = function () {
			var n = window.prompt(L.folder_name);
			if (!n)
				return;
			req('POST', cur, form({ act: 'mkdir', name: n })).then(function (x) {
				if (x.status >= 400)
					throw new Error(errmsg(x));
				load(cur + encodeURIComponent(n) + '/');
			}).catch(terr);
		};
		var title = (copy ? L.copy_to : L.move_to);
		var sub = items.length == 1 ? items[0].name : fmt(L.items_n, items.length);
		dialog(title, body, [
			{ label: L.cancel },
			{
				label: copy ? L.copy_here : L.move_here, cls: 'primary', id: 'pick_ok', fn: function () {
					var d = cur;
					closeLayer(function () {
						cpmv(items, d, copy);
					});
				}
			}
		], { wide: true, sub: sub });
		okBtn = $('pick_ok');
		load(S.dir);
	}

	// ---- share

	function shareDialog(items) {
		var dirs = items.filter(function (x) {
			return x.dir;
		});
		if (dirs.length && items.length > 1)
			return toast(L.sel_mixed, { err: true });
		var vps = items.map(function (x) {
			return dec(noq(x.url).slice(SR.length));
		});
		var body = el('div');
		var exps = [[L.e_1d, 1440], [L.e_7d, 10080], [L.e_30d, 43200], [L.e_never, 0]];
		var exp = 10080;
		body.innerHTML = '<div class="fld"><span>' + esc(L.expires) + '</span><div class="seg"></div></div>' +
			'<label class="fld"><span>' + esc(L.pw_opt) + '</span><input class="inp" type="text" autocomplete="off" spellcheck="false" id="sh_pw"></label>' +
			(dirs.length && can('write') ? '<label class="chk"><input type="checkbox" id="sh_wr"> ' + esc(L.allow_up) + '</label>' : '');
		var seg = body.querySelector('.seg');
		exps.forEach(function (e) {
			var b = el('button', e[1] == exp ? 'on' : '', esc(e[0]));
			b.type = 'button';
			b.onclick = function () {
				exp = e[1];
				seg.querySelectorAll('button').forEach(function (x) {
					x.classList.toggle('on', x == b);
				});
			};
			seg.appendChild(b);
		});
		var title = items.length == 1 ? fmt(L.share_title, items[0].name) : fmt(L.share_title_n, items.length);
		var ly = dialog(title, body, [
			{ label: L.cancel },
			{
				label: L.mklink, cls: 'primary', fn: function (b) {
					b.disabled = true;
					var perms = ['read'];
					var wr = $('sh_wr');
					if (wr && wr.checked)
						perms.push('write');
					var bodyj = {
						k: randkey(12),
						vp: vps,
						pw: $('sh_pw').value,
						exp: '' + exp,
						perms: perms
					};
					req('POST', SR + '/?share', JSON.stringify(bodyj), { 'Content-Type': 'text/plain' }).then(function (x) {
						if (x.status >= 400)
							throw new Error(errmsg(x));
						var url = x.responseText.trim().replace(/^created share: /, '');
						showLink(ly, url);
					}).catch(function (e) {
						b.disabled = false;
						terr(e);
					});
				}
			}
		]);
	}

	function showLink(ly, url) {
		var d = ly.box;
		d.querySelectorAll('.fld, .chk').forEach(function (x) {
			x.remove();
		});
		var lb = el('div', 'linkbox', '<input readonly>');
		lb.firstChild.value = url;
		var cb = el('button', 'btn primary', ic('copy') + '<span>' + esc(L.copylink) + '</span>');
		cb.onclick = function () {
			cliptxt(url).then(function () {
				toast(L.link_copied);
			});
		};
		lb.appendChild(cb);
		var acts = d.querySelector('.acts');
		d.insertBefore(lb, acts);
		var qr = el('img', 'qr');
		qr.alt = '';
		qr.src = addq(url, 'qr');
		qr.onerror = function () {
			qr.remove();
		};
		d.insertBefore(qr, acts);
		acts.innerHTML = '';
		if (navigator.share) {
			addBtn(acts, 'ghost', 'share', L.share_native, function () {
				navigator.share({ url: url }).catch(function () { });
			});
		}
		addBtn(acts, 'primary', 'check', L.done, function () {
			closeLayer();
		});
		lb.firstChild.focus();
		lb.firstChild.select();
	}

	// ---- info

	function infoDialog(it) {
		var dl_ = el('dl', 'kv');
		var rows = [];
		rows.push([L.type, it.dir ? L.folder : (fext(it.name).toUpperCase() || '—')]);
		if (!it.dir)
			rows.push([L.size, fsize(it.sz) + (it.sz >= 1024 ? ' (' + it.sz.toLocaleString(LOC) + ' B)' : '')]);
		else if (it.nfiles !== undefined)
			rows.push([L.size, nfiles(it.nfiles) + (it.sz ? ', ' + fsize(it.sz) : '')]);
		rows.push([L.modified, fdate(it.ts, true)]);
		rows.push([L.location, dec(parentUrl(noq(it.url)).slice(SR.length)) || '/']);
		var tg = it.tags || {};
		if (tg.res)
			rows.push([L.dims, tg.res.replace('x', ' × ')]);
		if (tg['.dur'])
			rows.push([L.duration, fdur(tg['.dur'])]);
		if (tg.title)
			rows.push([L.title, tg.title]);
		if (tg.artist)
			rows.push([L.artist, tg.artist]);
		if (tg.album)
			rows.push([L.album, tg.album]);
		var cod = [tg.vc, tg.ac].filter(Boolean).join(' / ');
		if (cod)
			rows.push([L.codec, cod]);
		if (tg['.q'])
			rows.push([L.bitrate, tg['.q'] + ' kbps']);
		rows.forEach(function (r) {
			var dt = el('dt'), dd = el('dd');
			dt.textContent = r[0];
			dd.textContent = r[1];
			dl_.appendChild(dt);
			dl_.appendChild(dd);
		});
		dialog(it.name, dl_, [{ label: L.close, cls: 'primary' }]);
	}

	// ---- account

	function loginCard() {
		var c = el('form', 'login');
		c.innerHTML = '<div class="art">' + ic('lock') + '</div><h2>' + esc(L.login) + '</h2><p></p>' +
			(NUI.un ? '<label class="fld"><span>' + esc(L.user) + '</span><input class="inp" name="uname" autocomplete="username" autocapitalize="off" spellcheck="false"></label>' : '') +
			'<label class="fld"><span>' + esc(L.pass) + '</span><input class="inp" type="password" name="cppwd" autocomplete="current-password"></label>' +
			'<div class="err" role="alert"></div><button class="btn primary" type="submit">' + esc(L.login_btn) + '</button>';
		c.querySelector('p').remove();
		c.onsubmit = function (e) {
			e.preventDefault();
			doLogin(c);
		};
		setTimeout(function () {
			var i = c.querySelector('input');
			i && !COARSE.matches && i.focus();
		}, 50);
		return c;
	}

	function loginDialog() {
		var c = loginCard();
		c.classList.remove('login');
		c.querySelector('.art').remove();
		c.querySelector('h2').remove();
		var ly = dialog(L.login, c, []);
		return ly;
	}

	function doLogin(c) {
		var b = c.querySelector('button[type=submit]'), er = c.querySelector('.err');
		b.disabled = true;
		er.textContent = '';
		var f = { act: 'login', cppwd: c.cppwd.value };
		if (c.uname)
			f.uname = c.uname.value;
		req('POST', S.dir, form(f)).then(function () {
			return req('GET', addq(S.dir, 'ls'));
		}).then(function (x) {
			var j = {};
			try {
				j = JSON.parse(x.responseText);
			}
			catch (ex) { }
			if (!j.acct || j.acct == '*') {
				b.disabled = false;
				er.textContent = L.badpw;
				c.cppwd.select();
				return;
			}
			location.reload();
		}).catch(function (e) {
			b.disabled = false;
			er.textContent = e.message;
		});
	}

	function logout() {
		req('POST', S.dir, form({ act: 'logout' })).then(function () {
			location.href = rootUrl();
		}).catch(terr);
	}

	// ---- menus in the top bar

	function newMenu(anchor) {
		var a = [];
		if (can('write')) {
			a.push({ icon: 'upload', label: L.upload_files, fn: pickFiles });
			if (!COARSE.matches)
				a.push({ icon: 'folderup', label: L.upload_folder, fn: pickDir });
			a.push('-');
			a.push({ icon: 'folderplus', label: L.new_folder, fn: mkdir });
			a.push({ icon: 'fileplus', label: L.new_text, fn: newText });
		}
		if (!a.length)
			return toast(L.up_noperm, { err: true });
		menu(anchor, a, { alignLeft: false });
	}

	function viewMenu(anchor) {
		var setv = function (v) {
			return function () {
				S.viewmode = v;
				localStorage.nui_view = v;
				render(true);
			};
		};
		var sets = function (k) {
			return function () {
				if (S.sortk == k)
					S.sortd = -S.sortd;
				else {
					S.sortk = k;
					S.sortd = k == 'name' ? 1 : -1;
				}
				saveSort();
				render(true);
			};
		};
		var sett = function (t) {
			return function () {
				S.theme = t;
				localStorage.nui_theme = t;
				applyTheme();
			};
		};
		var dirIcon = function (k) {
			return S.sortk == k ? (S.sortd > 0 ? 'arrowup' : 'arrowdown') : null;
		};
		var a = [
			{ head: L.view },
			{ icon: 'sliders', label: L.v_auto, on: S.viewmode == 'auto', fn: setv('auto') },
			{ icon: 'list', label: L.v_list, on: S.viewmode == 'list', fn: setv('list') },
			{ icon: 'grid', label: L.v_grid, on: S.viewmode == 'grid', fn: setv('grid') },
			{ head: L.sort },
			{ icon: dirIcon('name') || 'filetext', label: L.name, on: S.sortk == 'name', fn: sets('name') },
			{ icon: dirIcon('ts') || 'refresh', label: L.modified, on: S.sortk == 'ts', fn: sets('ts') },
			{ icon: dirIcon('sz') || 'drive', label: L.size, on: S.sortk == 'sz', fn: sets('sz') },
			{ head: L.theme },
			{ icon: 'monitor', label: L.t_auto, on: S.theme == 'auto', fn: sett('auto') },
			{ icon: 'sun', label: L.t_light, on: S.theme == 'light', fn: sett('light') },
			{ icon: 'moon', label: L.t_dark, on: S.theme == 'dark', fn: sett('dark') },
			'-'
		];
		if (CGV1.have_shr && S.acct != '*')
			a.push({ icon: 'link', label: L.shares, fn: function () { location.href = SR + '/?shares'; } });
		a.push({ icon: 'cog', label: L.ctlpanel, fn: function () { location.href = SR + '/?h'; } });
		a.push({
			icon: 'layout', label: L.classic, fn: function () {
				document.cookie = 'cpui=c; path=/; max-age=31536000; SameSite=Lax';
				location.href = S.dir;
			}
		});
		menu(anchor, a);
	}

	function pickFiles() {
		if (!can('write'))
			return toast(L.up_noperm, { err: true });
		$('fpick').click();
	}

	function pickDir() {
		if (!can('write'))
			return toast(L.up_noperm, { err: true });
		$('dpick').click();
	}

	$('fpick').onchange = function () {
		var fl = Array.prototype.map.call(this.files, function (f) {
			return { f: f, rel: '' };
		});
		this.value = '';
		Up.add(fl, S.dir);
	};

	$('dpick').onchange = function () {
		var fl = Array.prototype.map.call(this.files, function (f) {
			var rp = f.webkitRelativePath || '';
			return { f: f, rel: rp.slice(0, rp.lastIndexOf('/') + 1) };
		});
		this.value = '';
		Up.add(fl, S.dir);
	};

	// ---- generic click dispatch for data-act buttons

	document.addEventListener('click', function (e) {
		var b = e.target.closest('[data-act]');
		if (!b)
			return;
		var a = b.getAttribute('data-act');
		switch (a) {
			case 'drawer':
				drawer(true);
				break;
			case 'drawer-close':
				drawer(false);
				break;
			case 'up':
				if (S.srch)
					clearSearch();
				else
					go(parentUrl(S.dir), { restore: true });
				break;
			case 'upload':
				pickFiles();
				break;
			case 'newmenu':
				newMenu(b);
				break;
			case 'viewmenu':
				viewMenu(b);
				break;
			case 'sel-clear':
				clearSel();
				break;
			case 'search-open':
				openSearch();
				break;
			case 'search-close':
				e.preventDefault();
				if (searchLy)
					closeLayer();
				break;
		}
	});

	// ------------------------------------------------------------ search

	var qIn = $('q'), qT = null, searchLy = null;

	qIn.addEventListener('input', function () {
		clearTimeout(qT);
		qT = setTimeout(function () {
			S.q = qIn.value.trim();
			if (S.srch && !S.q)
				S.srch = null;
			if (!S.srch)
				render(true);
		}, 60);
	});

	qIn.addEventListener('keydown', function (e) {
		if (e.key == 'Enter' && qIn.value.trim() && CGV1.have_up2k_idx && S.acct != '*') {
			e.preventDefault();
			globalSearch(qIn.value.trim());
		}
		else if (e.key == 'Escape') {
			e.stopPropagation();
			if (qIn.value) {
				qIn.value = '';
				S.q = '';
				if (S.srch)
					clearSearch();
				else
					render(true);
			}
			else if (searchLy)
				closeLayer();
			else
				qIn.blur();
		}
		else if (e.key == 'ArrowDown') {
			e.preventDefault();
			qIn.blur();
			kbMove(0, true);
		}
	});

	function openSearch() {
		$('bar').classList.add('searching');
		searchLy = pushLayer({
			close: function () {
				$('bar').classList.remove('searching');
				searchLy = null;
				if (qIn.value || S.srch) {
					qIn.value = '';
					S.q = '';
					S.srch = null;
					render(true);
				}
			}
		});
		qIn.focus();
	}

	function globalSearch(q) {
		var terms = q.split(/\s+/).filter(Boolean).map(function (t) {
			t = t.replace(/"/g, '');
			return 'name like ' + (/\s/.test(t) ? '"*' + t + '*"' : '*' + t + '*');
		});
		req('POST', SR + '/?srch', JSON.stringify({ q: terms.join(' and '), n: 1000 }), { 'Content-Type': 'text/plain' }).then(function (x) {
			if (x.status >= 400)
				throw new Error(errmsg(x));
			var j = JSON.parse(x.responseText);
			var items = (j.hits || []).map(function (h) {
				var u = SR + '/' + h.rp;
				var it = mkItem('', { href: u, sz: h.sz, ts: h.ts, tags: h.tags }, false);
				it.url = u;
				return it;
			});
			S.srch = { q: q, items: items, trunc: j.trunc };
			S.sel.clear();
			render();
			if (j.trunc)
				toast(fmt(L.search_more, items.length));
			qIn.blur();
		}).catch(terr);
	}

	function clearSearch() {
		S.srch = null;
		S.q = '';
		qIn.value = '';
		if (searchLy)
			closeLayer();
		render(true);
	}

	// ------------------------------------------------------------ keyboard

	function kbMove(d, abs) {
		var n = S.view.length;
		if (!n)
			return;
		var i = abs ? d : Math.max(0, Math.min(n - 1, (S.kb < 0 ? -1 : S.kb) + d));
		if (S.kb >= 0) {
			var o = rowEl(S.kb);
			o && o.classList.remove('kb');
		}
		S.kb = i;
		var r = rowEl(i);
		if (r) {
			r.classList.add('kb');
			r.scrollIntoView({ block: 'nearest' });
		}
	}

	function gridCols() {
		if (!$('list').classList.contains('grid'))
			return 1;
		var r = $('list').querySelectorAll('.row');
		if (r.length < 2)
			return 1;
		var top = r[0].offsetTop, c = 0;
		for (var i = 0; i < r.length && r[i].offsetTop == top; i++)
			c++;
		return c || 1;
	}

	document.addEventListener('keydown', function (e) {
		var t = e.target;
		var typing = t && (t.tagName == 'INPUT' || t.tagName == 'TEXTAREA' || t.isContentEditable);
		if (e.key == 'Escape') {
			if (LY.length) {
				e.preventDefault();
				closeLayer();
				return;
			}
			if (S.sel.size) {
				clearSel();
				return;
			}
			if (S.srch) {
				clearSearch();
				return;
			}
		}
		if (typing || LY.length || e.altKey && e.key != 'ArrowUp')
			return;
		var cur = S.view[S.kb];
		var mod = e.ctrlKey || e.metaKey;
		switch (e.key) {
			case '/':
				e.preventDefault();
				if (MOB.matches)
					openSearch();
				else
					qIn.focus();
				break;
			case 'ArrowDown':
				e.preventDefault();
				kbMove(gridCols());
				break;
			case 'ArrowUp':
				e.preventDefault();
				if (e.altKey)
					go(parentUrl(S.dir), { restore: true });
				else
					kbMove(-gridCols());
				break;
			case 'ArrowRight':
				if (gridCols() > 1) {
					e.preventDefault();
					kbMove(1);
				}
				break;
			case 'ArrowLeft':
				if (gridCols() > 1) {
					e.preventDefault();
					kbMove(-1);
				}
				break;
			case 'Home':
				kbMove(0, true);
				break;
			case 'End':
				kbMove(S.view.length - 1, true);
				break;
			case 'Enter':
				if (cur) {
					e.preventDefault();
					openItem(cur);
				}
				break;
			case ' ':
				if (cur && !S.srch) {
					e.preventDefault();
					toggleSel(cur);
					renderSel();
				}
				break;
			case 'Backspace':
				if (!isRoot()) {
					e.preventDefault();
					go(parentUrl(S.dir), { restore: true });
				}
				break;
			case 'Delete':
				var d = S.sel.size ? selItems() : cur ? [cur] : [];
				if (d.length && can('delete'))
					del(d);
				break;
			case 'F2':
				var r = S.sel.size == 1 ? selItems()[0] : cur;
				if (r && can('move')) {
					e.preventDefault();
					rename(r);
				}
				break;
			case 'a':
			case 'A':
				if (mod && !S.srch) {
					e.preventDefault();
					selectAll();
				}
				break;
		}
	});

	// ------------------------------------------------------------ viewer

	var Viewer = (function () {
		var V = null;

		function isOpen() {
			return !!V;
		}

		function open(it, items) {
			if (V) {
				show(items.indexOf(it) >= 0 ? items.indexOf(it) : 0);
				return;
			}
			var root = el('div', 'viewer');
			root.innerHTML = '<div class="vbar"><button class="ibtn" data-v="close">' + ic(MOB.matches ? 'arrowl' : 'x') + '</button><div class="vt"><b></b><small></small></div>' +
				'<button class="ibtn" data-v="dl" title="' + esc(L.download) + '">' + ic('download') + '</button>' +
				(canShare() ? '<button class="ibtn" data-v="share" title="' + esc(L.share) + '">' + ic('link') + '</button>' : '') +
				'<button class="ibtn" data-v="more" title="' + esc(L.more) + '">' + ic('more') + '</button></div>' +
				'<div class="stage"></div>' +
				'<button class="vnav l" data-v="prev" aria-label="' + esc(L.prev) + '">' + ic('chevl') + '</button>' +
				'<button class="vnav r" data-v="next" aria-label="' + esc(L.next) + '">' + ic('chevr') + '</button>';
			document.body.appendChild(root);
			V = { root: root, items: items, i: 0, stage: root.querySelector('.stage') };
			pushLayer({
				close: function () {
					var v = root.querySelector('video');
					if (v)
						v.pause();
					root.remove();
					V = null;
				}
			});
			root.addEventListener('click', onClick);
			swipe(V.stage);
			show(Math.max(0, items.indexOf(it)));
		}

		function onClick(e) {
			var b = e.target.closest('[data-v]');
			var it = V.items[V.i];
			if (!b) {
				if (e.target.tagName == 'IMG' && !MOB.matches)
					return zoom(e);
				if (e.target == V.stage || e.target.tagName == 'IMG')
					V.root.classList.toggle('bare');
				return;
			}
			switch (b.getAttribute('data-v')) {
				case 'close':
					closeLayer();
					break;
				case 'prev':
					step(-1);
					break;
				case 'next':
					step(1);
					break;
				case 'dl':
					dl(addq(it.url, 'dl'));
					break;
				case 'share':
					shareDialog([it]);
					break;
				case 'more':
					var a = itemActions(it).filter(function (x) {
						return x == '-' || x.label != L.open && x.label != L.select;
					});
					a.unshift({ icon: 'external', label: L.open_tab, fn: function () { window.open(it.url, '_blank', 'noopener'); } });
					menu(b, a, { title: MOB.matches ? it.name : null });
					break;
			}
		}

		function zoom(e) {
			var im = e.target;
			if (im.classList.contains('zoom')) {
				im.classList.remove('zoom');
				im.style.transform = '';
				return;
			}
			// the img box fills the stage; find the drawn picture inside it (object-fit: contain)
			var r = im.getBoundingClientRect();
			var k = Math.min(r.width / im.naturalWidth, r.height / im.naturalHeight);
			var w = im.naturalWidth * k, h = im.naturalHeight * k;
			var x0 = r.left + (r.width - w) / 2, y0 = r.top + (r.height - h) / 2;
			if (e.clientX < x0 || e.clientX > x0 + w || e.clientY < y0 || e.clientY > y0 + h) {
				V.root.classList.toggle('bare');
				return;
			}
			var s = Math.max(2, Math.min(4, 1 / k));
			im.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%';
			im.style.transform = 'scale(' + s + ')';
			im.classList.add('zoom');
		}

		function step(d) {
			if (!V)
				return;
			var n = V.items.length;
			if (n < 2)
				return;
			show((V.i + d + n) % n);
		}

		function show(i) {
			V.i = i;
			var it = V.items[i], st = V.stage;
			var vid = st.querySelector('video');
			if (vid)
				vid.pause();
			V.root.querySelector('.vt b').textContent = it.name;
			V.root.querySelector('.vt small').textContent = (V.items.length > 1 ? (i + 1) + ' / ' + V.items.length + ' · ' : '') + fsize(it.sz);
			V.root.querySelectorAll('.vnav').forEach(function (b) {
				b.hidden = V.items.length < 2;
			});
			st.innerHTML = '<div class="spin"></div>';
			var t = it.type, ex = fext(it.name);
			if (t == 'img' && ex != 'heic' && ex != 'heif' || ex == 'svg') {
				var im = new Image();
				im.alt = it.name;
				im.decoding = 'async';
				im.onload = function () {
					if (V && V.items[V.i] == it) {
						st.innerHTML = '';
						st.appendChild(im);
					}
				};
				im.onerror = function () {
					if (V && V.items[V.i] == it)
						card(it);
				};
				im.src = it.url;
				preload(i);
			}
			else if (t == 'vid') {
				var v = el('video');
				v.controls = true;
				v.autoplay = true;
				v.playsInline = true;
				v.preload = 'metadata';
				v.poster = thumbUrl(it);
				v.src = it.url;
				v.onerror = function () {
					card(it);
				};
				st.innerHTML = '';
				st.appendChild(v);
			}
			else if (ex == 'pdf' && navigator.pdfViewerEnabled !== false && !COARSE.matches) {
				var fr = el('iframe');
				fr.src = it.url;
				fr.title = it.name;
				st.innerHTML = '';
				st.appendChild(fr);
			}
			else if ((t == 'txt' || t == 'code' || TXTPREV.has(ex)) && it.sz < 2 * 1024 * 1024) {
				req('GET', addq(it.url, 'raw')).then(function (x) {
					if (!V || V.items[V.i] != it)
						return;
					if (x.status >= 400)
						throw new Error(errmsg(x));
					var d = el('div', 'doc', '<pre></pre>');
					d.firstChild.textContent = x.responseText;
					st.innerHTML = '';
					st.appendChild(d);
				}).catch(function () {
					card(it);
				});
			}
			else
				card(it);
		}

		function card(it) {
			var t = TICON[it.type] || TICON.other;
			var c = el('div', 'card', '<div class="fi ' + t[1] + '">' + ic(t[0]) + '</div><h3></h3><p></p><div class="acts" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"></div>');
			c.querySelector('h3').textContent = it.name;
			c.querySelector('p').textContent = fsize(it.sz) + ' · ' + fdate(it.ts);
			var a = c.querySelector('.acts');
			addBtn(a, 'primary', 'download', L.download, function () {
				dl(addq(it.url, 'dl'));
			});
			addBtn(a, 'ghost', 'external', L.open_tab, function () {
				window.open(it.url, '_blank', 'noopener');
			});
			V.stage.innerHTML = '';
			V.stage.appendChild(c);
		}

		function preload(i) {
			[i + 1, i - 1].forEach(function (k) {
				var it = V.items[(k + V.items.length) % V.items.length];
				if (it && it.type == 'img')
					(new Image()).src = it.url;
			});
		}

		function swipe(st) {
			var x0 = 0, y0 = 0, t0 = 0, tracking = false;
			st.addEventListener('touchstart', function (e) {
				if (e.touches.length != 1 || window.visualViewport && visualViewport.scale > 1.05) {
					tracking = false;
					return;
				}
				tracking = true;
				x0 = e.touches[0].clientX;
				y0 = e.touches[0].clientY;
				t0 = Date.now();
			}, { passive: true });
			st.addEventListener('touchend', function (e) {
				if (!tracking)
					return;
				tracking = false;
				var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
				if (Date.now() - t0 > 600)
					return;
				if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5)
					step(dx < 0 ? 1 : -1);
				else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5 && !st.querySelector('.doc'))
					closeLayer();
			}, { passive: true });
		}

		document.addEventListener('keydown', function (e) {
			if (!V || LY[LY.length - 1] && document.querySelector('.layer'))
				return;
			if (e.key == 'ArrowRight') {
				e.preventDefault();
				step(1);
			}
			else if (e.key == 'ArrowLeft') {
				e.preventDefault();
				step(-1);
			}
		});

		return { open: open, isOpen: isOpen };
	})();

	// ------------------------------------------------------------ audio player

	var Player = (function () {
		var au = new Audio(), q = [], i = -1, root = $('player');
		au.preload = 'auto';

		root.innerHTML = '<div class="seek"><i></i></div><div class="cv">' + ic('music') + '</div><div class="meta"><b></b><small></small></div>' +
			'<div class="ctl"><button class="ibtn pv" data-p="prev" aria-label="' + esc(L.prev) + '">' + ic('prev') + '</button>' +
			'<button class="ibtn pp" data-p="pp" aria-label="' + esc(L.play) + '">' + ic('play') + '</button>' +
			'<button class="ibtn nx" data-p="next" aria-label="' + esc(L.next) + '">' + ic('next') + '</button>' +
			'<button class="ibtn" data-p="close" aria-label="' + esc(L.close) + '">' + ic('x') + '</button></div>';

		var seek = root.querySelector('.seek'), bar = seek.firstChild, ppb = root.querySelector('.pp');

		function cur() {
			return q[i];
		}

		function playFrom(it, list) {
			q = list.slice();
			i = q.indexOf(it);
			if (i < 0) {
				q = [it];
				i = 0;
			}
			load();
		}

		function load() {
			var it = cur();
			if (!it)
				return;
			au.src = it.url;
			au.play().catch(function () { });
			markNow(it.url);
			root.hidden = false;
			document.body.classList.add('playing');
			var tg = it.tags || {};
			root.querySelector('.meta b').textContent = tg.title || it.name.replace(/\.[^.]+$/, '');
			meta();
			var cv = root.querySelector('.cv');
			cv.innerHTML = ic('music');
			var im = new Image();
			im.onload = function () {
				if (im.naturalWidth > 1 && cur() == it && !blank(im))
					cv.appendChild(im);
			};
			im.src = addq(it.url, 'th=j');
			if ('mediaSession' in navigator) {
				try {
					navigator.mediaSession.metadata = new MediaMetadata({
						title: tg.title || it.name,
						artist: tg.artist || '',
						album: tg.album || '',
						artwork: [{ src: location.origin + addq(it.url, 'th=j'), type: 'image/jpeg' }]
					});
				}
				catch (ex) { }
			}
		}

		function blank(im) {
			// files without embedded art get a mostly black spectrogram; skip those
			try {
				var c = document.createElement('canvas');
				c.width = c.height = 12;
				var x = c.getContext('2d');
				x.drawImage(im, 0, 0, 12, 12);
				var d = x.getImageData(0, 0, 12, 12).data, sum = 0;
				for (var i = 0; i < d.length; i += 4)
					sum += d[i] + d[i + 1] + d[i + 2];
				return sum / (d.length / 4) / 3 < 24;
			}
			catch (ex) {
				return false;
			}
		}

		function meta() {
			var it = cur();
			if (!it)
				return;
			var tg = it.tags || {};
			var t = fdur(au.currentTime) + ' / ' + fdur(au.duration || tg['.dur']);
			root.querySelector('.meta small').textContent = (tg.artist ? tg.artist + ' · ' : '') + t;
			var d = au.duration || tg['.dur'] || 0;
			bar.style.width = d ? (au.currentTime / d * 100) + '%' : '0';
		}

		function step(d) {
			if (!q.length)
				return;
			if (d < 0 && au.currentTime > 3) {
				au.currentTime = 0;
				return;
			}
			i = (i + d + q.length) % q.length;
			load();
		}

		function markNow(u) {
			$('list').querySelectorAll('.row').forEach(function (r) {
				var x = S.view[+r.getAttribute('data-i')];
				r.classList.toggle('now', !!x && x.url == u);
			});
		}

		function stop() {
			au.pause();
			au.removeAttribute('src');
			au.load();
			root.hidden = true;
			document.body.classList.remove('playing');
			q = [];
			i = -1;
			markNow(null);
		}

		au.addEventListener('timeupdate', meta);
		au.addEventListener('play', function () {
			ppb.innerHTML = ic('pause');
			ppb.setAttribute('aria-label', L.pause);
		});
		au.addEventListener('pause', function () {
			ppb.innerHTML = ic('play');
			ppb.setAttribute('aria-label', L.play);
		});
		au.addEventListener('ended', function () {
			if (i < q.length - 1)
				step(1);
		});
		au.addEventListener('error', function () {
			if (au.getAttribute('src'))
				toast(cur() ? cur().name : '', { err: true });
		});

		root.addEventListener('click', function (e) {
			var b = e.target.closest('[data-p]');
			if (!b)
				return;
			var a = b.getAttribute('data-p');
			if (a == 'pp')
				au.paused ? au.play() : au.pause();
			else if (a == 'prev')
				step(-1);
			else if (a == 'next')
				step(1);
			else if (a == 'close')
				stop();
		});

		function seekTo(e) {
			var r = seek.getBoundingClientRect(), d = au.duration;
			if (!d)
				return;
			au.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * d;
		}
		seek.addEventListener('pointerdown', function (e) {
			seekTo(e);
			seek.setPointerCapture(e.pointerId);
			seek.onpointermove = seekTo;
		});
		seek.addEventListener('pointerup', function () {
			seek.onpointermove = null;
		});

		if ('mediaSession' in navigator) {
			var ms = navigator.mediaSession;
			try {
				ms.setActionHandler('play', function () { au.play(); });
				ms.setActionHandler('pause', function () { au.pause(); });
				ms.setActionHandler('previoustrack', function () { step(-1); });
				ms.setActionHandler('nexttrack', function () { step(1); });
			}
			catch (ex) { }
		}

		return {
			playFrom: playFrom,
			now: function () {
				return cur() ? cur().url : null;
			}
		};
	})();

	// ------------------------------------------------------------ uploads (up2k protocol)

	var Up = (function () {
		var tasks = [], nid = 0, hashing = false, inflight = 0, chunkq = [], subtle = null, acLoad = null;
		var NPAR = 3;
		var panel = $('uppanel'), minimized = false, spd = { t: 0, b: 0, v: 0 };
		var refreshT = null, dirsTouched = new Set();

		try {
			subtle = window.isSecureContext && crypto.subtle;
		}
		catch (ex) { }

		function chunksize(sz) {
			var cs = 1024 * 1024, step = 512 * 1024;
			for (; ;) {
				for (var mul = 1; mul <= 2; mul++) {
					var nc = Math.ceil(sz / cs);
					if (nc <= 256 || (cs >= 32 * 1024 * 1024 && nc <= 4096))
						return cs;
					cs += step;
					step *= mul;
				}
			}
		}

		function b64u(u8) {
			var s = '';
			for (var i = 0; i < u8.length; i++)
				s += String.fromCharCode(u8[i]);
			return btoa(s).replace(/\+/g, '-').replace(/\//g, '_');
		}

		function sha512(buf) {
			if (subtle)
				return subtle.digest('SHA-512', buf).then(function (h) {
					return new Uint8Array(h);
				});
			if (!acLoad)
				acLoad = new Promise(function (ok, ng) {
					var s = document.createElement('script');
					s.src = SR + '/.cpr/w/deps/sha512.ac.js?_=' + TS;
					s.nonce = (document.currentScript || document.querySelector('script[nonce]') || {}).nonce || '';
					s.onload = ok;
					s.onerror = ng;
					document.head.appendChild(s);
				});
			return acLoad.then(function () {
				var h = new window.asmCrypto.Sha512();
				h.process(new Uint8Array(buf));
				h.finish();
				return h.result;
			});
		}

		function add(files, dir) {
			if (!files.length)
				return;
			files.forEach(function (x) {
				var purl = dir + encp(x.rel || '');
				tasks.push({
					id: ++nid,
					f: x.f,
					name: x.f.name,
					purl: purl,
					size: x.f.size,
					st: 'queued',   // queued hashing hs uploading done dup err
					hash: [],
					need: [],
					sent: 0,        // bytes confirmed
					prog: {},       // in-flight bytes per chunk
					tries: 0
				});
			});
			minimized = false;
			draw();
			hashNext();
		}

		function hashNext() {
			if (hashing)
				return;
			var t = tasks.find(function (x) {
				return x.st == 'queued';
			});
			if (!t)
				return;
			hashing = true;
			t.st = 'hashing';
			t.hp = 0;
			var cs = chunksize(t.size), n = Math.ceil(t.size / cs), k = 0;
			var lastDraw = 0;
			function one() {
				if (t.st == 'cancel') {
					hashing = false;
					return hashNext();
				}
				if (k >= n)
					return done();
				var a = k * cs, b = Math.min(t.size, a + cs);
				t.f.slice(a, b).arrayBuffer().then(sha512).then(function (h) {
					t.hash.push(b64u(h.subarray(0, 33)));
					k++;
					t.hp = b / t.size;
					if (Date.now() - lastDraw > 200) {
						lastDraw = Date.now();
						draw();
					}
					one();
				}, function (e) {
					fail(t, e.message || ('' + e));
					hashing = false;
					hashNext();
				});
			}
			function done() {
				hashing = false;
				handshake(t);
				hashNext();
			}
			one();
		}

		function handshake(t, final) {
			t.st = final ? 'uploading' : 'hs';
			draw();
			var body = {
				name: t.name,
				size: t.size,
				lmod: Math.floor((t.f.lastModified || 0) / 1000),
				hash: t.hash
			};
			if (CGV1.lifetime)
				body.life = CGV1.lifetime;
			req('POST', t.purl, JSON.stringify(body), { 'Content-Type': 'text/plain' }).then(function (x) {
				if (t.st == 'cancel')
					return;
				if (x.status >= 400) {
					var m = errmsg(x);
					if (x.status == 409 || /file already exists/.test(m))
						return finish(t, 'dup');
					if (/partial upload exists|source file busy/.test(m) && t.tries++ < 5)
						return setTimeout(function () {
							handshake(t, final);
						}, 2000);
					return fail(t, m);
				}
				var j = JSON.parse(x.responseText);
				t.purl = j.purl;
				t.wark = j.wark;
				t.srvname = j.name;
				t.need = j.hash || [];
				if (!t.need.length) {
					var wasNew = final || t.sentAny;
					return finish(t, wasNew ? 'done' : 'dup');
				}
				if (final && t.tries++ > 4)
					return fail(t, 'chunk verification failed');
				t.st = 'uploading';
				var cs = chunksize(t.size);
				var needBytes = 0;
				t.need.forEach(function (h) {
					var ci = t.hash.indexOf(h);
					var len = Math.min(cs, t.size - ci * cs);
					needBytes += len;
					chunkq.push({ t: t, h: h, ci: ci, a: ci * cs, b: ci * cs + len });
				});
				t.sent = t.size - needBytes;
				t.pending = t.need.length;
				draw();
				pump();
			}, function (e) {
				if (t.tries++ < 5)
					return setTimeout(function () {
						handshake(t, final);
					}, 1500 * t.tries);
				fail(t, e.message);
			});
		}

		function pump() {
			while (inflight < NPAR && chunkq.length) {
				var c = chunkq.shift();
				if (c.t.st != 'uploading')
					continue;
				send(c);
			}
		}

		function send(c) {
			inflight++;
			var t = c.t, x = new XMLHttpRequest();
			c.x = x;
			t.xs = t.xs || new Set();
			t.xs.add(x);
			x.open('POST', t.purl, true);
			x.setRequestHeader('X-Up2k-Hash', c.h);
			x.setRequestHeader('X-Up2k-Wark', t.wark);
			x.setRequestHeader('Content-Type', 'application/octet-stream');
			x.upload.onprogress = function (e) {
				t.prog[c.ci] = e.loaded;
				tick();
			};
			var end = function (ok, msg) {
				inflight--;
				t.xs.delete(x);
				delete t.prog[c.ci];
				if (t.st == 'cancel')
					return pump();
				if (ok) {
					t.sent += c.b - c.a;
					t.sentAny = true;
					if (--t.pending <= 0)
						handshake(t, true);
				}
				else if ((c.tries = (c.tries || 0) + 1) < 5) {
					setTimeout(function () {
						chunkq.unshift(c);
						pump();
					}, 1000 * c.tries);
				}
				else
					fail(t, msg);
				tick();
				pump();
			};
			x.onload = function () {
				if (x.status == 200)
					return end(true);
				var m = errmsg(x);
				if (/already got that|already being written/.test(m))
					return end(true);
				end(false, m);
			};
			x.onerror = function () {
				end(false, L.net_err);
			};
			x.send(t.f.slice(c.a, c.b));
		}

		function finish(t, st) {
			t.st = st;
			t.sent = t.size;
			var d = t.purl.slice(0, t.purl.lastIndexOf('/') + 1);
			dirsTouched.add(d);
			draw();
			schedRefresh();
		}

		function fail(t, msg) {
			t.st = 'err';
			t.err = msg;
			draw();
		}

		function cancel(t) {
			if (t.st == 'done' || t.st == 'dup' || t.st == 'err') {
				tasks.splice(tasks.indexOf(t), 1);
				draw();
				return;
			}
			t.st = 'cancel';
			if (t.xs)
				t.xs.forEach(function (x) {
					x.abort();
				});
			tasks.splice(tasks.indexOf(t), 1);
			draw();
			pump();
		}

		function retry(t) {
			t.st = 'queued';
			t.hash = [];
			t.tries = 0;
			t.err = '';
			t.sent = 0;
			draw();
			hashNext();
		}

		function schedRefresh() {
			clearTimeout(refreshT);
			refreshT = setTimeout(function () {
				var cur = S.dir, hit = false;
				dirsTouched.forEach(function (d) {
					if (d.indexOf(cur) == 0)
						hit = true;
				});
				dirsTouched.clear();
				if (hit && !S.srch && !S.sel.size)
					refresh();
			}, 700);
		}

		function busy() {
			return tasks.some(function (t) {
				return t.st == 'queued' || t.st == 'hashing' || t.st == 'hs' || t.st == 'uploading';
			});
		}

		var tickT = 0;
		function tick() {
			if (tickT)
				return;
			tickT = setTimeout(function () {
				tickT = 0;
				draw();
			}, 250);
		}

		function totals() {
			var tot = 0, sent = 0, nd = 0, ne = 0;
			tasks.forEach(function (t) {
				tot += t.size;
				var s = t.sent;
				for (var k in t.prog)
					s += t.prog[k];
				if (t.st == 'hashing')
					s = 0;
				sent += Math.min(t.size, s);
				if (t.st == 'done' || t.st == 'dup')
					nd++;
				if (t.st == 'err')
					ne++;
			});
			return { tot: tot, sent: sent, nd: nd, ne: ne, n: tasks.length };
		}

		function draw() {
			if (!tasks.length) {
				panel.hidden = true;
				return;
			}
			panel.hidden = false;
			panel.classList.toggle('min', minimized);
			var T = totals(), run = busy();
			var now = Date.now();
			if (now - spd.t > 900) {
				if (spd.t)
					spd.v = spd.v * 0.5 + Math.max(0, (T.sent - spd.b) / ((now - spd.t) / 1000)) * 0.5;
				spd.t = now;
				spd.b = T.sent;
			}
			if (!run)
				spd = { t: 0, b: 0, v: 0 };
			var pct = T.tot ? T.sent / T.tot : (run ? 0 : 1);
			var title = run ? L.up_title : (T.ne ? fmt(L.up_failed, T.ne) : L.up_done);
			var sub = fmt(L.up_of, T.nd, T.n);
			if (run && spd.v > 1024) {
				sub += ' · ' + fsize(spd.v) + '/s';
				var left = (T.tot - T.sent) / spd.v;
				if (left > 2)
					sub += ' · ' + fmt(L.up_left, fdur(left));
			}
			var h = '<div class="up-h" data-u="min"><div class="t"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div>' +
				'<button class="ibtn tg" data-u="min" aria-label="' + esc(L.more) + '">' + ic('chevd') + '</button>' +
				(run ? '' : '<button class="ibtn" data-u="close" aria-label="' + esc(L.close) + '">' + ic('x') + '</button>') + '</div>' +
				'<div class="up-prog' + (run ? '' : ' done') + '"><i style="width:' + (pct * 100).toFixed(1) + '%"></i></div><div class="up-l">';
			tasks.forEach(function (t) {
				var ty = TICON[ftype(t.name)];
				var p = null, cls = '';
				if (t.st == 'hashing')
					p = 0;
				else if (t.st == 'uploading') {
					var b = t.sent;
					for (var k in t.prog)
						b += t.prog[k];
					p = t.size ? Math.min(1, b / t.size) : 1;
				}
				else if (t.st == 'done' || t.st == 'dup')
					cls = 'ok';
				else if (t.st == 'err')
					cls = 'ng';
				h += '<div class="up-i ' + cls + '" data-id="' + t.id + '"><span class="fi ' + ty[1] + '">' + ic(ty[0]) + '</span><div style="min-width:0"><div class="n"></div><div class="s"></div>' +
					(p !== null ? '<div class="bar2"><i style="width:' + (p * 100).toFixed(1) + '%"></i></div>' : '') + '</div><span class="st">' +
					(cls == 'ok' ? ic('check') : cls == 'ng' ? '<button class="ibtn" data-u="retry" title="' + esc(L.retry) + '">' + ic('refresh') + '</button>' : '<button class="ibtn" data-u="cancel" aria-label="' + esc(L.cancel) + '">' + ic('x') + '</button>') + '</span></div>';
			});
			h += '</div>';
			var sc = panel.querySelector('.up-l');
			var st = sc ? sc.scrollTop : 0;
			panel.innerHTML = h;
			// names and status via textContent; both may hold arbitrary text
			panel.querySelectorAll('.up-i').forEach(function (r) {
				var t = byId(+r.getAttribute('data-id'));
				r.querySelector('.n').textContent = t.srvname || t.name;
				r.querySelector('.n').title = t.name;
				r.querySelector('.s').textContent = statusText(t);
			});
			var nsc = panel.querySelector('.up-l');
			if (nsc)
				nsc.scrollTop = st;
		}

		function statusText(t) {
			switch (t.st) {
				case 'queued':
					return L.up_wait;
				case 'hashing':
					return L.up_hash + ' · ' + Math.round((t.hp || 0) * 100) + '%';
				case 'hs':
					return L.up_hash;
				case 'uploading':
					var b = t.sent;
					for (var k in t.prog)
						b += t.prog[k];
					return fsize(Math.min(b, t.size)) + ' / ' + fsize(t.size);
				case 'done':
					return fsize(t.size);
				case 'dup':
					return L.up_dup;
				case 'err':
					return t.err || '';
			}
			return '';
		}

		function byId(id) {
			return tasks.find(function (t) {
				return t.id == id;
			});
		}

		panel.addEventListener('click', function (e) {
			var b = e.target.closest('[data-u]');
			if (!b)
				return;
			var a = b.getAttribute('data-u');
			if (a == 'min') {
				if (e.target.closest('button') && e.target.closest('button') != b)
					return;
				minimized = !minimized;
				draw();
			}
			else if (a == 'close') {
				e.stopPropagation();
				tasks = tasks.filter(function (t) {
					return t.st != 'done' && t.st != 'dup' && t.st != 'err';
				});
				draw();
			}
			else {
				e.stopPropagation();
				var t = byId(+b.closest('.up-i').getAttribute('data-id'));
				if (!t)
					return;
				if (a == 'cancel')
					cancel(t);
				else if (a == 'retry')
					retry(t);
			}
		});

		window.addEventListener('beforeunload', function (e) {
			if (busy()) {
				e.preventDefault();
				e.returnValue = L.up_busy;
				return L.up_busy;
			}
		});

		return { add: add, busy: busy };
	})();

	function updateUploadUi() {
		var w = can('write');
		$('b_upload').hidden = !w;
		$('b_new').hidden = !w;
		$('fab').hidden = !w;
		$('search').hidden = $('b_search').hidden = !can('read');
	}

	// ------------------------------------------------------------ boot

	function boot() {
		// back from the classic ui
		if (/(?:^|; *)cpui=c/.test(document.cookie))
			document.cookie = 'cpui=; path=/; max-age=0';
		if (/[?&]nui\b/.test(location.search))
			history.replaceState(null, '', location.pathname + location.search.replace(/[?&]nui\b(=[^&]*)?/, '').replace(/^&/, '?') + location.hash);

		initShell();
		history.replaceState({ nui: 1, ly: 0 }, '', location.href);

		var ls0 = CGV.ls0;
		if (ls0 && (ls0.dirs.length || ls0.files.length || can('read'))) {
			setListing({ dirs: ls0.dirs, files: ls0.files, perms: CGV.perms, acct: CGV.acct, readmes: CGV.readmes }, S.dir);
			render();
			renderAcct();
			updateUploadUi();
			treeOpenTo(S.dir).then(renderTree);
			renderTree();
		}
		else
			go(S.dir, { nopush: true });

		var h = location.hash.slice(1);
		if (h && ls0) {
			var it = S.items.find(function (x) {
				return x.name == dec(h);
			});
			if (it)
				setTimeout(function () {
					openItem(it);
				}, 50);
		}
	}

	MOB.addEventListener && MOB.addEventListener('change', function () {
		popLayers(0);
		render(true);
	});

	boot();

})();
