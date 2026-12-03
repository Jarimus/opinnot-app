# AGENTS.md

Opinnot-app is a small, build-free static web app (UI in Finnish) for tracking vocational course progress. Everything lives in `docs/` and is served as-is; there is no `package.json`, bundler, test suite, linter, or CI.

## Run / verify

- Open `docs/index.html` directly, or serve it locally: `python3 -m http.server -d docs`.
- Verify changes by exercising the page in a browser; there is no automated build or test command.

## Architecture

- `docs/index.html` loads plain global scripts in a fixed order: `data_theme.js` → `info.js` → `courses.js` → `summary.js` → `index.js`. Do not reorder; later files call globals defined by earlier ones.
- Scripts are not ES modules. Avoid `import`/`export` unless you also switch the tags to `type="module"` and re-verify load order.
- `courses.js` holds default course data, table rendering, grade/name persistence, the vocational program selector, and reset. `summary.js` computes totals. `index.js` is the entrypoint that wires everything together.
- The vocational table shows the selected program's mandatory courses followed by two editable elective rows (name, osp, grade). Until a program is selected, the table is hidden and a prompt points to the picker in "Asetukset".
- All persistence is browser `localStorage` under keys `mandatory`, `elective`, `vocationalProgram`, `nyoMandatory`, `laoMandatory`, `nyoElective`, `laoElective`, `data-theme`, and `hideInfoPopup`. There is no backend and no network calls.
- Stored course data overrides the defaults in `courses.js`, so changing defaults does not update returning users. "Nollaa tiedot" removes course/program data (`mandatory`, `elective`, `vocationalProgram`, `nyoMandatory`, `laoMandatory`, `nyoElective`, `laoElective`) but not theme/popup preferences.

## Conventions / gotchas

- Keep user-facing text in Finnish, including terms such as `osp` and the grade values (`Palautettu`, `Valmis`, `T1`–`K5`).
- Any non-empty grade (including `Palautettu`/`Valmis`) counts as completed in `summary.js`.
- Totals of 26 osp (mandatory) and 9 osp (elective) are hardcoded in `summary.js`; keep them in sync when adding or changing courses.
- Theme is the `data-theme="dark|light"` attribute on `<html>`; theme CSS variables are in `custom.css`.
