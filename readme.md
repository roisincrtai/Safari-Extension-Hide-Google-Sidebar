# Hide Google Sidebar for Safari

A Safari extension that hides the left-hand AI sidebar on the Google homepage and search pages, including AI Mode. On the homepage it also gives the sidebar's space back to the search box. It runs on `google.com` and `google.ie`, including their `www` hosts, on `/`, `/webhp` and `/search`.

## Build

Run `make release` from the repository root. The command packages the files in `src/` into `build/release/Hide Google Sidebar.zip`.

## Load in Safari 18.4 or later on Mac

1. Open **Safari → Settings → Advanced** and enable **Show features for web developers**.
2. In **Settings → Developer**, click **Add Temporary Extension…** and select `build/release/Hide Google Sidebar.zip`. Approve Safari’s authentication prompt if asked.
3. In **Settings → Extensions**, enable **Hide Google Sidebar** and allow access to the Google website you use.
4. Reload any open Google tabs.

Safari removes temporary extensions after 24 hours or when it quits, whichever comes first. If the sidebar comes back, load the same ZIP again. [Apple’s guide to running Safari web extensions](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension)

## Turn hiding on or off

Click the extension's toolbar icon and use the **Hide Google sidebar** switch. Open Google tabs update straight away, and Safari remembers the choice while the extension stays installed.

## How it works

The manifest loads `src/sidebar.css` as the page begins loading. The stylesheet matches known sidebar elements and clears the gutter on their page containers. It also applies when Google inserts a matching sidebar later. Google can change those selectors as it rolls out new layouts.

The popup saves the switch in the extension's local storage. `src/sidebar.js` reads it on each page and, when hiding is off, sets an attribute on `<html>` that stops the stylesheet from applying.
