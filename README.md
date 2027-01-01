# Micromatic 67 v0.12
Created by Christos A. Kazantzoglou — CK My Apps.
https://ckmyapps.substack.com

Micromatic 67 is a personal internet radio with a rotating retro dial.

## Controls / Χειριστήρια
- Settings → Links: add a station name and an authorized direct HTTPS audio stream and/or its official HTTPS player page. Direct streaming plays in the application; a page-only link opens the official player separately.
- No preset stations and no country selector. The dial cycles through only the stations the listener has saved, in their saved order. ON/OFF starts/stops in-app listening; external players must be stopped separately. If the list is empty, the dial turns without selecting a station; open Links manually through Settings. Adjust dial sensitivity and theme in Settings. Use your device's volume controls.
- Ρυθμίσεις → Σύνδεσμοι: προσθέστε τους σταθμούς σας με όνομα και εξουσιοδοτημένη απευθείας ροή HTTPS ή σύνδεσμο επίσημου player. Δεν υπάρχουν έτοιμοι σταθμοί ούτε επιλογή χώρας. Ο δίσκος συντονίζεται μόνο στους δικούς σας αποθηκευμένους σταθμούς. Χρησιμοποιήστε τα πλήκτρα έντασης της συσκευής.
- Previous custom stations and language/sensitivity preferences are retained. The favorites feature has been removed. Old built-in station IDs and the country filter are discarded.

## PWA and analytics
Install from a compatible HTTPS browser. The app shell works offline after a successful online load; live audio requires Internet. Only app assets are cached, never external audio or payment data. One Cloudflare Web Analytics beacon on ckmyapps.github.io only.

No accounts, subscriptions, ad scripts, audio assets, recordings, or streaming proxy. Station content belongs to broadcasters; listeners supply authorized stream links. Availability depends on the network and browser. Run `node test.js` for automated tests. Real playback depends on the listener's device and network.

## v0.6
The Links list now has a visible trash-can button next to each saved station. Deletion requires confirmation; it removes the station, preserving other settings. Station Order moves saved stations up and down; the dial follows the new saved order without interrupting playback. If the deleted station was selected, the next saved station is selected, or the receiver turns off when the last station is removed.

## v0.7
Added System, Light and Night appearance modes. Removed Favorites from the menu and station rows. The portrait layout now uses the dynamic screen height and safe-area insets, with the radio controls aligned to the bottom and the tuning disc kept circular. Theme and station order are saved locally.

## v0.8
Added an optional, locally generated mechanical dial click. Sound is enabled by default and can be switched off in Settings → Dial Sound. No external sound assets or music are used. Edit saved stations using the pencil icon; edits preserve the station ID and its order. A changed active audio URL is reconnected only when the listener saves the edit.

## v0.9
The Edit station screen now displays position and up/down arrows, in addition to the separate Station Order screen. Moving a station saves the new order without losing unsaved name or URL edits or restarting current audio. The mechanical dial click is louder while in-app audio plays, using a separate Web Audio effect without modifying the station volume or fetching audio. The effect resumes on interaction if Safari interrupts its audio context.

## v0.10
The tuning dial and power switch no longer open settings or Links automatically, even when the station list is empty, a station has only a player page, or a stream fails. Retry playback and open official player pages manually from Settings → Links. All saved stations and preferences are preserved.

## v0.11
A Donations button on the radio face opens the existing optional PayPal donation screen with its QR code; the Settings entry remains available. Opening it does not change playback or saved stations.

## v0.12
The same optional launch support screen used by Executive 72 appears when opening the app: Donate via PayPal or Skip. The radio face again contains only ON/OFF and Settings. Settings retains its optional PayPal donation screen with QR code. No payment is required.
