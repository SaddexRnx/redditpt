# Changelog

## 2.1.0

### New

- New design for the bar on Reddit, the side panel, popup, settings, reading history and all windows.
- The thread map: one line per comment, indented and coloured by depth. The frame shows where you are, a click takes you there. It is on Reddit and in the popup.
- Light, dark or automatic. Automatic follows Reddit on Reddit and your computer elsewhere.
- Five tabs in the side panel in place of eight, with one bar in place of two sets of buttons.

### Fixed

- The extension changed Reddit's own scrollbars, focus outlines and text selection.
- Hiding a comment (bots, low score, OP only) also hid every reply under it. Search in the panel had the same fault.
- `Shift+C` did nothing.
- The extra tools were sometimes missing, because the parts of the extension could load in the wrong order.
- Going from one thread to another without a full page load was not noticed.
- Reading history counted the same thread again each time comments loaded.
- "New comments" compared with the comments on screen, so long threads always showed new ones.
- Settings and shortcuts buttons in the panel did not open the settings page.
- The language picker did nothing in the popup and settings.
- Switches covered their own labels, the popup was cut off at the right, and hovered text vanished in the light theme.
- Shortcuts fired while typing in Reddit's own search and reply boxes.
- The version shown was different in each place. It now comes from the manifest.

### Changed

- The `tabs` permission is gone.
- `R` reads the thread again; before it needed Shift.
