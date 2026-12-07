# AGENTS.md

Opinnot-app is a small, build-free static web app (UI in Finnish) for tracking vocational course progress. Everything lives in `docs/` and is served as-is; there is no `package.json`, bundler, test suite, linter, or CI.

## Run / verify

- Open `docs/index.html` directly, or serve it locally: `python3 -m http.server -d docs`.
- Verify changes by exercising the page in a browser; there is no automated build or test command.

## Architecture

- `docs/index.html` loads plain global scripts in a fixed order: `data_theme.js` → `info.js` → `storage.js` → `data.js` → `fireworks.js` → `course-table.js` → `courses.js` → `vocational.js` → `settings.js` → `summary.js` → `index.js`. Do not reorder; later files call globals defined by earlier ones.
- Scripts are not ES modules. Avoid `import`/`export` unless you also switch the tags to `type="module"` and re-verify load order.
- `storage.js` contains the `localStorage` load/save helpers. `data.js` holds constants, default course data, and program metadata. `fireworks.js` draws the grade-completion celebration on a fixed canvas overlay. `course-table.js` contains shared table/cell builders. `courses.js` renders the YTO tables, `vocational.js` handles the vocational table and program selector, `settings.js` handles reset, `summary.js` computes totals, and `index.js` wires everything together.
- The vocational table shows the selected program's mandatory courses followed by its editable elective rows (name, osp, grade). Until a program is selected, the table is hidden and a prompt points to the picker in "Asetukset".
- All persistence is browser `localStorage` under keys `ytoMandatory`, `elective`, `vocationalProgram`, `nyoMandatory`, `laoMandatory`, `nyoElective`, `laoElective`, `soteMandatory`, `soteElective`, `hikaMandatory`, `hikaElective`, `data-theme`, and `hideInfoPopup`. There is no backend and no network calls.
- Stored course data overrides the defaults in `data.js`, so changing defaults does not update returning users. "Nollaa tiedot" clears all `localStorage` and reloads the page.

## Conventions / gotchas

- Keep user-facing text in Finnish, including terms such as `osp` and the grade values (`Palautettu`, `Valmis`, `T1`–`K5`).
- Any non-empty grade (including `Palautettu`/`Valmis`) counts as completed in `summary.js`.
- Grade changes from empty to non-empty trigger fireworks via `launchFireworks` in `createGradeSelect` (`course-table.js`); all grade selects should go through `createGradeCell` so the hook keeps working.
- Totals of 26 osp (mandatory) and 9 osp (elective) are hardcoded in `summary.js`; keep them in sync when adding or changing courses.
- Theme is the `data-theme="dark|light"` attribute on `<html>`; theme CSS variables are in `custom.css`.
