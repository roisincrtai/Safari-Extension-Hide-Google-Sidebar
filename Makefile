.PHONY: release

release:
	@mkdir -p build/release
	cd src && zip -X -FS "../build/release/Hide Google Sidebar.zip" manifest.json sidebar.css sidebar.js popup.html popup.css popup.js icon.png
