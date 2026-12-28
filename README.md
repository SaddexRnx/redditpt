# Reddit Power Toolkit

Makes long Reddit threads easier to read. It draws a map of the whole thread, one line per comment, and gives you a side panel to search, fold, filter and save. For Chrome, Edge, Brave, Opera, Firefox, and Kiwi on Android.

[![CI](https://github.com/SaddexRnx/redditpt/actions/workflows/ci.yml/badge.svg)](https://github.com/SaddexRnx/redditpt/actions/workflows/ci.yml)

**[Download for Chrome, Edge, Brave, Opera, Kiwi](https://github.com/SaddexRnx/redditpt/raw/main/public/reddit-power-toolkit-chrome.zip)** · **[Download for Firefox](https://github.com/SaddexRnx/redditpt/raw/main/public/reddit-power-toolkit-firefox.zip)** · version 2.1.0 · [Website](https://redditpt.sdxrnx.xyz)

<p>
  <img src="docs/thread-light.webp" width="49%" alt="A thread with the side panel open, light theme">
  <img src="docs/thread-dark.webp" width="49%" alt="The same in the dark theme">
</p>

No server, no tracking, no AI calls. Everything runs and stays in your browser.

## Why I made it

It started as a few tweaks for myself and grew. It's local because I don't want an extension that reads what I browse and sends it somewhere.

## What it does

- **Move around** with the thread map: lines are coloured by depth, and a click takes you to that comment
- **Cut the noise**: fold chains, hide comments, highlight words and authors with your own rules
- **See the shape of a thread**: numbers, health, and the top and most discussed comments
- **Keep things**: save comments and threads to collections, export as JSON, Markdown or CSV
- **Browse images** in a gallery that remembers where you stopped
- **Look at a subreddit**: charts, busiest hours, the last seven days
- **Do anything from the keyboard** with a command palette and shortcuts you can change

| Shortcut | Action |
| --- | --- |
| `Ctrl+K` | Command palette |
| `T` | Show or hide the side panel |
| `J` / `K` | Next / previous comment |
| `F` | Fold this chain |
| `Shift+C` / `Shift+E` | Fold all / open all |
| `S` | Summary |
| `C` | Read as a conversation |
| `R` | Read the thread again |
| `G` | Image gallery |
| `Esc` | Close |

## Install

**Chrome, Edge, Brave, Opera**

1. Download the zip above and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the unzipped folder.

**Firefox 128 or newer**

1. Download the zip above and unzip it.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on** and choose `manifest.json`. Firefox removes it when it restarts.

**Kiwi on Android**

1. Download the Chrome zip to your phone.
2. Open `kiwi://extensions` and turn on **Developer mode**.
3. Tap **+ (from .zip/.crx/.user.js)**, choose the zip, then close Kiwi fully and open it again.

Nothing happens when you click the icon? Reddit was already open. Press **Reload tab** in the popup.

## Permissions

`storage` keeps your settings, `activeTab` and `scripting` let the popup talk to the Reddit tab you are on. It can only reach Reddit. No cookies, no history, no code loaded from elsewhere. You can export or erase all your data from the options page.

## Build it yourself

```sh
cd extension-src
bun install
bun run package    # builds both versions and the zips
```

The landing page lives in the main folder: `bun install`, then `bun run dev`.

```
extension-src/   the extension (Manifest V3, React, TypeScript)
src/             the landing page (TanStack Start)
public/          ready-made zips
CHANGELOG.md     what changed
docs/            how to measure speed on huge threads
```

## Help out

Reddit changes its pages often, so the usual fix is a selector in `extension-src/src/content/legacy/content.js` (`RPT.selectors`). If something breaks, [open an issue](https://github.com/SaddexRnx/redditpt/issues/new) with the address of the page and what you expected.

## License

MIT. Built by [Saddek Renane](https://github.com/SaddexRnx), a developer in Algeria. Questions: [Telegram](https://t.me/Saddex_x).
