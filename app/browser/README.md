# Browser Module

Handles browser-side code injection and communication with the Outlook web interface.

## Structure

- **[preload.js](preload.js)**: Preload script for the Outlook window; loads the tools below once on the trusted `DOMContentLoaded` and exposes the narrow `electronAPI` to the page (see [ADR-035](../../docs-site/docs/development/adr/035-renderer-trust-boundary.md))
- **[notifications/](notifications/)**: Bridges main-process notification click/close events back to the page's notification objects
- **[tools/](tools/)**: Client-side scripts injected into Outlook interface


## Key Features

- Notification count tracking and tray icon updates
- Browser API patching for enhanced functionality
- Keyboard shortcuts and zoom controls
