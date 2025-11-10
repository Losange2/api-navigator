// Centralized script for InfoSystem — improves feature detection, UX and accessibility.
 
document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const browserContent = document.getElementById('browser-info-content');
    const systemContent = document.getElementById('system-info-content');
    const deviceContent = document.getElementById('device-info-content');
 
    const geoCheckBtn = document.getElementById('geo-check-btn');
    const geoGetBtn = document.getElementById('geo-get-btn');
    const geoResult = document.getElementById('geolocation-result');
 
    const clipboardReadBtn = document.getElementById('clipboard-read-btn');
    const clipboardCopyBtn = document.getElementById('clipboard-copy-btn');
    const textToCopyInput = document.getElementById('textToCopy');
    const clipboardResult = document.getElementById('clipboard-result');
 
    const networkBtn = document.getElementById('network-btn');
    const networkResult = document.getElementById('network-result');
 
    const vibrateShortBtn = document.getElementById('vibrate-short-btn');
    const vibrateLongBtn = document.getElementById('vibrate-long-btn');
    const vibratePatternBtn = document.getElementById('vibrate-pattern-btn');
    const vibrateResult = document.getElementById('vibrate-result');
 
    const notifyRequestBtn = document.getElementById('notify-request-btn');
    const notifySendBtn = document.getElementById('notify-send-btn');
    const notifyResult = document.getElementById('notify-result');
 
    const exportJsonBtn = document.getElementById('export-json-btn');
    const exportResult = document.getElementById('export-result');
 
    // Helper to add info rows
    function addInfo(container, label, value) {
        const p = document.createElement('p');
        p.className = 'info-item';
        p.innerHTML = `<strong>${label}:</strong> ${value}`;
        container.appendChild(p);
    }
 
    // Browser info
    const browserInfo = {
        'User Agent': navigator.userAgent || 'Inconnu',
        'Langue': navigator.language || 'Inconnue',
        'Cookies activés': navigator.cookieEnabled ? 'Oui' : 'Non',
        'En ligne': navigator.onLine ? 'Oui' : 'Non',
        'Vitesse maximale estimée (Mbps)': navigator.connection ? navigator.connection.downlink : 'Inconnue'
    };
 
    Object.entries(browserInfo).forEach(([k, v]) => addInfo(browserContent, k, v));
 
    // System info
    const systemInfo = {
        'Plateforme (OS)': navigator.platform || 'Inconnu',
        'Cœurs CPU': navigator.hardwareConcurrency || 'Non disponible',
        'Mémoire (estimation)': navigator.deviceMemory ? `${navigator.deviceMemory} Go` : 'Non disponible',
        'User agent vendor': navigator.vendor || 'Inconnu'
    };
    Object.entries(systemInfo).forEach(([k, v]) => addInfo(systemContent, k, v));
 
    // Device info
    function getDeviceType() {
        const ua = navigator.userAgent || '';
        if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) return 'Tablette';
        if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) return 'Mobile';
        return 'Desktop';
    }
 
    const orientationType = (screen && screen.orientation && screen.orientation.type) ? screen.orientation.type : (window.innerWidth > window.innerHeight ? 'landscape' : 'portrait');
 
    addInfo(deviceContent, 'Type d\'appareil', getDeviceType());
    addInfo(deviceContent, 'Taille de l\'écran', `${window.screen.width}x${window.screen.height}`);
    addInfo(deviceContent, 'Orientation', orientationType.includes('portrait') ? 'Portrait' : 'Paysage');
    addInfo(deviceContent, 'Écran tactile', (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ? 'Oui' : 'Non');
 
    // Geolocation
    function checkGeolocation() {
        if ('geolocation' in navigator) {
            geoResult.textContent = 'Géolocalisation disponible.';
            geoGetBtn.disabled = false;
        } else {
            geoResult.textContent = 'Géolocalisation non disponible.';
            geoGetBtn.disabled = true;
        }
    }
 
    async function getPosition() {
        if (!('geolocation' in navigator)) return;
        geoResult.textContent = 'Demande de position en cours...';
        navigator.geolocation.getCurrentPosition(
            (position) => {
                geoResult.innerHTML = `Latitude: ${position.coords.latitude}<br>Longitude: ${position.coords.longitude}<br>Précision: ${position.coords.accuracy}m<br>Date: ${new Date(position.timestamp).toLocaleString()}`;
            },
            (error) => {
                geoResult.textContent = `Erreur de géolocalisation: ${error.message}`;
                console.error(error);
            },
            { enableHighAccuracy: false, timeout: 10000 }
        );
    }
 
    // Clipboard
    async function readClipboard() {
        if (!navigator.clipboard || !navigator.clipboard.readText) {
            clipboardResult.textContent = 'API Clipboard non disponible.';
            return;
        }
        try {
            const text = await navigator.clipboard.readText();
            clipboardResult.textContent = `Contenu: ${text || '(vide)'}`;
        } catch (err) {
            clipboardResult.textContent = `Erreur lecture presse-papiers: ${err}`;
            console.error(err);
        }
    }
 
    async function copyToClipboard() {
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
            clipboardResult.textContent = 'API Clipboard non disponible.';
            return;
        }
        const text = textToCopyInput.value || '';
        try {
            await navigator.clipboard.writeText(text);
            clipboardResult.textContent = 'Texte copié avec succès.';
        } catch (err) {
            clipboardResult.textContent = `Erreur copie: ${err}`;
            console.error(err);
        }
    }
 
    // Network info
    function getNetworkInfo() {
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if (!connection) {
            networkResult.textContent = 'Informations réseau non disponibles.';
            return;
        }
        const info = `Type: ${connection.effectiveType || 'inconnu'}\nDownlink: ${connection.downlink || 'inconnu'} Mbps\nRTT: ${connection.rtt || 'inconnu'} ms\nÉconomie de données: ${connection.saveData ? 'Oui' : 'Non'}`;
        networkResult.textContent = info.replace(/\n/g, '\n');
    }
 
    // Vibration
    function canVibrate() { return 'vibrate' in navigator; }
    function vibrate(pattern) {
        if (!canVibrate()) {
            vibrateResult.textContent = 'Vibration non supportée.';
            return;
        }
        const ok = navigator.vibrate(pattern);
        vibrateResult.textContent = ok ? 'Vibration déclenchée' : 'Vibration non prise en charge';
    }
 
    // Notifications
    async function requestNotificationPermission() {
        if (!('Notification' in window)) {
            notifyResult.textContent = 'Notifications non supportées.';
            return;
        }
        try {
            const permission = await Notification.requestPermission();
            notifyResult.textContent = `Permission: ${permission}`;
        } catch (err) {
            notifyResult.textContent = `Erreur permission: ${err}`;
            console.error(err);
        }
    }
 
    function sendTestNotification() {
        if (!('Notification' in window)) {
            notifyResult.textContent = 'Notifications non supportées.';
            return;
        }
        if (Notification.permission !== 'granted') {
            notifyResult.textContent = `Permission actuelle: ${Notification.permission}`;
            return;
        }
        try {
            const n = new Notification('InfoSystem — test', { body: 'Ceci est une notification de test.' });
            notifyResult.textContent = 'Notification envoyée.';
            n.onclick = () => window.focus();
        } catch (err) {
            notifyResult.textContent = `Erreur envoi notification: ${err}`;
            console.error(err);
        }
    }
 
    // Export JSON
    function gatherAllInfo() {
        const info = {
            browser: browserInfo,
            system: systemInfo,
            device: {
                type: getDeviceType(),
                screen: `${window.screen.width}x${window.screen.height}`,
                orientation: orientationType,
                touch: navigator.maxTouchPoints || 0,
                vitessemaximale: navigator.connection ? navigator.connection.downlink : 'inconnue'
            },
            online: navigator.onLine,
            
        };
        return info;
    }
 
    function exportJSON() {
        const data = gatherAllInfo();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'infos-systeme.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        exportResult.textContent = 'Export JSON déclenché.';
    }
 
    // Wire up events and initial state
    checkGeolocation();
 
    geoCheckBtn.addEventListener('click', checkGeolocation);
    geoGetBtn.addEventListener('click', getPosition);
 
    clipboardReadBtn.addEventListener('click', readClipboard);
    clipboardCopyBtn.addEventListener('click', copyToClipboard);
 
    networkBtn.addEventListener('click', getNetworkInfo);
 
    vibrateShortBtn.addEventListener('click', () => vibrate(200));
    vibrateLongBtn.addEventListener('click', () => vibrate(1000));
    vibratePatternBtn.addEventListener('click', () => vibrate([200, 100, 200]));
 
    // Disable vibration buttons if unsupported
    if (!canVibrate()) {
        vibrateShortBtn.disabled = true;
        vibrateLongBtn.disabled = true;
        vibratePatternBtn.disabled = true;
        vibrateResult.textContent = 'Vibration non supportée sur cet appareil.';
    }
 
    notifyRequestBtn.addEventListener('click', requestNotificationPermission);
    notifySendBtn.addEventListener('click', sendTestNotification);
 
    // Disable notification send until permission granted
    if (!('Notification' in window)) {
        notifyRequestBtn.disabled = true;
        notifySendBtn.disabled = true;
        notifyResult.textContent = 'Notifications non supportées.';
    } else {
        if (Notification.permission !== 'granted') {
            notifySendBtn.disabled = true;
        }
        // update send button when permission changes
        document.addEventListener('visibilitychange', () => {
            notifySendBtn.disabled = Notification.permission !== 'granted';
        });
    }
 
    exportJsonBtn.addEventListener('click', exportJSON);
});
 