<div align="center">

<img src="web/static/icon.svg" alt="Lumen Logo" width="72" />

# Lumen

**Personal & family self-hosted photo and video gallery**

[![Status](https://img.shields.io/badge/Status-In_Development-orange?style=for-the-badge)](.)
[![Based on](https://img.shields.io/badge/Based_on-Immich-4250af?style=for-the-badge)](https://github.com/immich-app/immich)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue?style=for-the-badge)](LICENSE)

**English** | [Українська](README.uk.md)

</div>

---

**Lumen** is a customized self-hosted fork of [Immich](https://github.com/immich-app/immich), tailored for personal and family use with custom design and features.

## Project Status

- [x] Initial fork based on [`immich-app/immich@91d4ccc`](https://github.com/immich-app/immich/commit/91d4ccc)
- [ ] Custom design & UI updates
- [ ] Custom features & adjustments
- [ ] Deployment to home server

## Design

- Custom **Lumen** SVG logo (with wider wordmark), favicon, loading stencil, and browser tab branding across the web UI.
- Full-width search bars across the top navbar, Search, Albums, People, and Places pages.
- _Further UI & theme updates will be added here as development progresses._

## Features

- Persistent navigation shell (`NavigationBar` + `UserSidebar`) across user routes to avoid re-mounting the header and sidebar on page switches.
- Hover preloading (`data-sveltekit-preload-data="hover"`) on sidebar links for faster page transitions.
- _Further feature additions and adjustments will be listed here as development progresses._

## Local Development

The recommended way to develop locally with instant hot-reload in the browser is via Docker Compose:

```bash
cp docker/example.env docker/.env
docker compose -f docker/docker-compose.dev.yml up
```

Once started:
- **Web UI (hot-reload):** `http://localhost:3000`
- **API / Server:** `http://localhost:2283`

To stop:

```bash
docker compose -f docker/docker-compose.dev.yml down
# Optionally stop the Docker daemon (if autostart is disabled):
sudo systemctl stop docker
```

> [!TIP]
> For production deployment on the home server, use [`docker/docker-compose.prod.yml`](docker/docker-compose.prod.yml) to build and run optimized containers from this repository.

## Target Hardware

Planned self-hosted home server:
- **Machine:** HP EliteDesk 800 G3 SFF
- **CPU / GPU:** Intel Core i5-6500 (3.2 GHz) · Intel HD Graphics 630 (QuickSync hardware transcoding)
- **RAM:** 8 GB DDR4
- **Storage:** 240 GB SSD + additional drive bay(s) for media storage

## Credits & License

Lumen is based on [Immich](https://github.com/immich-app/immich) and distributed under the [AGPL-3.0](LICENSE) license.
