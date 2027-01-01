# Micromatic 67 v0.6
Created by Christos A. Kazantzoglou — CK My Apps.
https://ckmyapps.substack.com

Micromatic 67 is a personal internet radio with a rotating retro dial.

## Controls / Χειριστήρια
- Settings → Links: add a station name and an authorized direct HTTPS audio stream and/or its official HTTPS player page. Direct streaming plays in the application; a page-only link opens the official player separately.
- No preset stations and no country selector. The dial cycles through only the stations the listener has saved, in their saved order. ON/OFF starts/stops in-app listening; external players must be stopped separately. If the list is empty, the controls open Links. Adjust dial sensitivity and save favorites in Settings. Use your device's volume controls.
- Ρυθμίσεις → Σύνδεσμοι: προσθέστε τους σταθμούς σας με όνομα και εξουσιοδοτημένη απευθείας ροή HTTPS ή σύνδεσμο επίσημου player. Δεν υπάρχουν έτοιμοι σταθμοί ούτε επιλογή χώρας. Ο δίσκος συντονίζεται μόνο στους δικούς σας αποθηκευμένους σταθμούς. Χρησιμοποιήστε τα πλήκτρα έντασης της συσκευής.
- Previous custom stations, their favorites, and language/sensitivity preferences are retained. Old built-in station IDs and the country filter are discarded.

## PWA and analytics
Install from a compatible HTTPS browser. The app shell works offline after a successful online load; live audio requires Internet. Only app assets are cached, never external audio or payment data. One Cloudflare Web Analytics beacon on ckmyapps.github.io only.

No accounts, subscriptions, ad scripts, audio assets, recordings, or streaming proxy. Station content belongs to broadcasters; listeners supply authorized stream links. Availability depends on the network and browser. Run `node test.js` for automated tests. Real playback depends on the listener's device and network.

## v0.6
The Links list now has a visible trash-can button next to each saved station. Deletion requires confirmation; it removes the station and its favorite entry, preserving other settings. Station Order moves saved stations up and down; the dial follows the new saved order without interrupting playback. If the deleted station was selected, the next saved station is selected, or the receiver turns off when the last station is removed.
