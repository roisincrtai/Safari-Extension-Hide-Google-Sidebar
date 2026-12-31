# Hide Google Sidebar for Safari

A CSS-only Safari extension that hides the left-hand AI sidebar on the Google homepage and gives its space back to the search box. It runs on `google.com` and `google.ie`, including their `www` hosts and `/webhp` homepages.

## Build

Run `make release` from the repository root. The command packages the files in `src/` into `build/release/Hide Google Sidebar.zip`.

## Load in Safari 18.4 or later on Mac

1. Open **Safari → Settings → Advanced** and enable **Show features for web developers**.
2. In **Settings → Developer**, click **Add Temporary Extension…** and select `build/release/Hide Google Sidebar.zip`. Approve Safari’s authentication prompt if asked.
3. In **Settings → Extensions**, enable **Hide Google Sidebar** and allow access to the Google website you use.
4. Reload the Google homepage. To restore the sidebar, disable the extension and reload.

Safari removes temporary extensions after 24 hours or when it quits, whichever comes first. You can load the same ZIP again. [Apple’s guide to running Safari web extensions](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension)

## How it works

The manifest loads `src/sidebar.css` as the homepage begins loading. The stylesheet matches known sidebar elements and clears the gutter on their page containers. It also applies when Google inserts a matching sidebar later. Google can change those selectors as it rolls out new layouts.
