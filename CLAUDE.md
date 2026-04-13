# Pace Calculator — Project Context

## What This Is
A simple web-based running pace calculator. No framework, no build step — plain HTML, CSS, and JS.

Two pages:
- **Pace / Speed** (`index.html`) — convert between pace (min/km) and speed (km/h), shows race finish times for marathon, half marathon, 10k, 5k
- **Custom Distance** (`custom-distance.html`) — same conversion but for a user-entered distance

## File Map
| File | Purpose |
|------|---------|
| `index.html` | Main calculator page |
| `custom-distance.html` | Custom distance page |
| `style.css` | All styles (shared across both pages) |
| `scripts.js` | Logic for index.html |
| `custom-distance.js` | Logic for custom-distance.html |

## Key Implementation Notes

### Locale-safe decimal parsing
iOS devices with non-English locales show `,` as the decimal separator. Speed and distance inputs use `type="text"` + `inputmode="decimal"` (not `type="number"`) to accept both `,` and `.`. All decimal values are normalized before parsing:

```js
function parseDecimal(val) {
  return parseFloat(String(val).replace(',', '.'));
}
```

### Mobile touch targets
All inputs have `min-height: 44px` and `font-size: 1rem` (prevents iOS Safari auto-zoom on focus).

### Input modes
- Integer fields (minutes, seconds): `inputmode="numeric"`
- Decimal fields (speed, distance): `inputmode="decimal"`

## Planned: Native App (Capacitor)
Goal is to publish to Apple App Store and Google Play Store using [Capacitor](https://capacitorjs.com/).

**Status: not started yet.**

Plan:
1. Move web files into `www/` subdirectory
2. Add `package.json` + `capacitor.config.json`
3. `npx cap add android` + `npx cap add ios`
4. Build Android locally via Android Studio (Windows)
5. Build iOS via [Codemagic](https://codemagic.io) (cloud Mac — no physical Mac available)

**Developer accounts:** neither Apple ($99/yr) nor Google Play ($25) created yet.

## Environment
- Development machine: Windows 11
- No Mac available — iOS builds must use a cloud CI service (Codemagic)
- Node.js v22 available (`npm` works)
- Git initialized, single `master` branch
