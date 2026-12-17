# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page website for "Warung Bu Tini", a home-cooking rice stall near a school. It has a hero (name, slogan, opening hours with a live open/closed badge), a menu with an order cart, the address, and a WhatsApp order button.

The user is new to Claude Code and writes in Indonesian. Reply in Indonesian, in simple language. All user-facing text on the site is Indonesian.

## Hard constraints

- Use plain HTML, CSS and JavaScript only, with no framework, build step, package manager or external CDN or fonts. The site must work when `index.html` is opened directly from disk (`file://`).
- Keep the three-file split: `index.html`, `style.css`, `script.js`.
- The site must look right on a phone first.

## Commands

There is no build, lint or test suite, and the folder is not a git repository.

- Open in the default browser: `Start-Process index.html` (PowerShell). Claude cannot see the browser, so ask the user to check what is on screen.
- Syntax check: `node --check script.js` (Node is installed).

## Architecture

**Editable data is at the top of `script.js` only.** `NOMOR_WA` holds the WhatsApp number in `62…` format, with no leading 0 or `+`. The same block holds `ALAMAT`, `DAFTAR_MENU` (`{ nama, harga }`, with prices as plain integers) and `JAM_BUKA`/`JAM_TUTUP`. Values marked `// GANTI` are placeholders, including the number `6280000000000`. Keep new owner-editable settings in this block and do not hard-code them in HTML.

**The HTML is a shell that JS fills in by element id.** The ids are `daftar-menu` (menu cards are generated), `ringkasan` (cart summary), `tombol-wa`, `alamat`, `link-maps`, `status` and `tahun`. If you rename an id, update both files.

**Cart model:**
- `keranjang` is an array of quantities whose indices match `DAFTAR_MENU`.
- One delegated click listener on `#daftar-menu` reads `data-aksi` (`tambah`/`kurang`) and `data-nomor` from `.tombol-jumlah` buttons. It refuses to decrement below 0.
- After every change, `perbaruiKeranjang()` recomputes all totals from scratch and does the rest of the work. It updates each card's quantity, disables the "Kurang" button at 0, toggles the `.dipilih` class and rewrites the summary. It also sets the `#tombol-wa` `href` from `susunPesan()`.
- Keep totals computed from scratch, not incremental: this is what keeps add/remove-to-zero correct.
- An empty cart sends a plain greeting message.

**Rupiah format:** `"Rp" + new Intl.NumberFormat("id-ID").format(n)` gives `Rp15.000`, with no space. Do not switch to `style: "currency"`, which inserts a non-breaking space.

**WhatsApp links:** `https://wa.me/<NOMOR_WA>?text=<encodeURIComponent(message)>`. Messages use `\n` line breaks.

**Open/closed badge:** it uses the visitor's device clock. Monday–Saturday (`getDay()` 1–6), with `JAM_BUKA <= hour < JAM_TUTUP`.

**CSS:**
- Mobile-first, with breakpoints at 600px (2-column menu) and 900px (3-column menu, cart bar narrowed to 480px).
- `.wadah-pesan` (cart summary plus WhatsApp button) is `position: fixed` at the bottom at every width. `body { padding-bottom: 8rem }` reserves space for it. Adjust that padding if the bar's height changes.
- Colors are CSS variables in `:root`.
- Touch targets are at least 44px.
