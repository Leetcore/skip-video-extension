# YouTube Ad Video Skipper

Diese Firefox-WebExtension sucht auf YouTube nach erkannten Anzeigenvideos und
springt automatisch an das Ende des Videos.

## Installation in Firefox

1. Öffne `about:debugging#/runtime/this-firefox`.
2. Klicke auf **Temporäres Add-on laden ...**.
3. Wähle die Datei `manifest.json` in diesem Verzeichnis aus.
4. Öffne oder lade eine YouTube-Seite neu.

Die Erweiterung läuft nur auf YouTube und beobachtet auch dynamische Seitenwechsel
innerhalb der YouTube-Single-Page-App.

## YouTube

```javascript
if (document.querySelector('div[id^="ad-simple-attributed"]')) {
    document.querySelector('video').muted = true;
    document.querySelector('video').playbackRate = 16.0;
    document.querySelector('video').currentTime = document.querySelector('video').duration - 1; 
    document.querySelector('video').playbackRate = 1.0;
    document.querySelector('video').muted = false;
}
```
