# Afterhours Dispatch Directory

Modern single-page app for keeping every afterhours dispatcher one click away. Open it in any desktop or mobile browser and you are ready to email, search, and filter.

## Getting Started
- Open `index.html` in your preferred browser (double-click from File Explorer works).
- Add the page to your bookmarks or pin it for fast access before starting a shift.

## Main Features
- Search across names, shifts, regions, and notes as you type.
- Filter by shift coverage to zero in on the right contact for the current handoff window.
- Launch a pre-filled email, copy the address, or blast an update to every dispatcher.
- Responsive, high-contrast design that works well in the cab at night.

## Customizing The Directory
You can edit the dispatcher roster inside `app.js`. Each dispatcher entry includes name, email, shift, region, and notes.

```js
{
  name: "Marcus Reed",
  email: "marcus.reed@nightfleetdispatch.com",
  shift: "Weekday Evenings",
  region: "I-95 Corridor",
  notes: "Primary point of contact for East Coast freight changes."
}
```

Add, remove, or adjust entries to match your company roster. Shift options update automatically based on what you enter.

## Suggested Next Steps
1. Add real dispatcher emails and notes that match your operation.
2. Sync the folder to a cloud drive or put it on your phone for quick reference.
