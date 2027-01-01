# Micromatic 67 v0.4
Created by Christos A. Kazantzoglou — CK My Apps.
https://ckmyapps.substack.com

## Start
Unzip this folder. Open index.html for a local preview, or upload all app files together to a static HTTPS host (such as a GitHub Pages repository). The PWA installs after the first successful online load. It caches only the app shell; live radio requires Internet. No accounts, ad scripts, music assets, recordings, streaming proxy, or subscriptions.

## Controls / Χειριστήρια
- Rotate the large metal disc (touch/mouse), use arrow keys with the disc focused, or mouse wheel to tune. The dial markings are virtual positions, not actual AM frequencies. Select another country or station under Settings → Links; adjust Dial Sensitivity (Low, Normal or High). The power lamp is the only status indicator on the radio face.
- ON/OFF initiates or stops authorized direct audio playback. When a preset is link-only, Settings → Links offers its official player. External-tab playback is not controlled by this app. Use the device's physical volume controls.
- The gear includes country, links, favorites, English/Greek, dial sensitivity, help, optional PayPal donation and credits. Settings → Links lets you add/remove your own station, with an official HTTPS player URL and/or authorized direct HTTPS audio stream. The app saves settings and favorites locally.
- Περιστρέψτε τον δίσκο με το δάχτυλο (ή χρησιμοποιήστε τα βέλη). Οι ενδείξεις είναι εικονικές, όχι πραγματικές συχνότητες. Το ON/OFF αρχίζει ή σταματά την απευθείας ακρόαση· όταν υπάρχει μόνο επίσημη σελίδα, θα βρείτε τον σύνδεσμο στις Ρυθμίσεις → Σύνδεσμοι. Για ένταση χρησιμοποιήστε τα φυσικά πλήκτρα. Το γρανάζι περιέχει χώρα, συνδέσμους, αγαπημένα, γλώσσα, ευαισθησία δίσκου, οδηγίες, δωρεά και συντελεστές. Προσθέστε εξουσιοδοτημένες ροές μέσω Ρυθμίσεις → Σύνδεσμοι.

## Preset sources
- franceinfo (news/talk): https://developers.radiofrance.fr/doc/en/tutorial-by-example/list-brands — broadcaster-published direct stream example.
- Deutschlandradio Dokumente und Debatten (public affairs): https://www.deutschlandradio.de/dokumente-und-debatten-102.html — broadcaster-published web radio/player URL. Programming changes with schedule.
- ERTNEWS Radio: direct news stream address exposed in the official player's public HTML (https://www.ertecho.gr/radio/ertnewsradio/player/); the station also lists a personal-player option through an owner-verified directory. No broadcast media is downloaded or rehosted by CK My Apps.
- ΣΚΑΪ 100.3 and Αθήνα 9.84: official player pages https://www.skairadio.gr/ and https://athina984.gr/live/ (external links).
- BBC (official radio directory): https://www.bbc.com/audio/stations
- CGTN Radio (official player): https://radio.cgtn.com/CGTNRadioLive
- ABC NewsRadio (official player): https://www.abc.net.au/listen/live/news

The app does not supply/mirror broadcasters' content, record audio, bypass restrictions, or preload station audio. Stream availability, rights, browser support and geographic restrictions can change. In-app playback must be tested on the target iPhone and network. Do not use streams without permission. Only a user's explicit ON action or tuning while already ON begins a direct connection. No public radio audio was fetched during testing.

## PWA and analytics
Manual PWA display: Safari Share → Add to Home Screen. Requires hosting over HTTPS. Manifest contains 192/512 px icons; AppIcon-1024.png is the separate artwork using the same reference-derived dial as the app. Service worker caches only exact local assets; no external audio, payment, personal data or analytics requests. One Cloudflare Web Analytics beacon on ckmyapps.github.io only (existing CK My Apps token); no beacon on local preview. 
## Tests
Run `node test.js` (no dependencies). Engine and simulated DOM tests cover wrapping, favorites, country filter, station management, power and fallback handling. Real iOS/browser playback and PWA installation not yet verified. No hosting changes were made.

## v0.2
The circular tuning disc now uses a transparent asset closely based on the supplied original Micromatic photograph. The 1024, 512 and 192 px icons are generated from that exact same dial asset; the artwork has no title or separate radio housing. The markings are decorative; streaming still uses station presets, not RF tuning.

## v0.3
Removed the station name, playback status, external-player link and virtual-scale caption from the main radio face. The power LED remains. Settings now has a dedicated Links panel below Country, with the current station, player links, and custom-station management. Dial Sensitivity (Low by default, Normal, High) is saved locally and reduces accidental tuning. The original dial and matching app icon are unchanged.

## v0.4
Country selection now shows an explicit station list with the current station and playback status, a Listen/Retry button for direct streams, and a separate official-player link for external-only stations. Direct stations activate when selected; when powered on, tuning cycles through direct streams if available. Link-only stations remain available in the country list and Links panel; pressing ON in a link-only country opens the listening panel instead of appearing to play silently. On playback failure, the listening panel offers retry and the official player. Added three news/talk stations with broadcaster-published internet radio URLs: WPR News (https://www.wpr.org/ways-to-listen), Iowa Public Radio News (https://www.iowapublicradio.org/listening-digitally), and WXXI News (https://www.wxxi.org/troubleshooting/). Sources are documented here, not in Credits. No new broadcast media was downloaded. Availability depends on the listener's location and network.

Greece now includes the ERTNEWS direct news-stream link from the broadcaster's official public player, plus official links for SKAI and Athens 9.84. In-app listening depends on the listener's connection and geographic availability; no protected audio was fetched during development.
