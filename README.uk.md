<div align="center">

<img src="web/static/icon.svg" alt="Lumen Logo" width="72" />

# Lumen

**Особиста та сімейна self-hosted фото- і відеогалерея**

[![Статус](https://img.shields.io/badge/Статус-В_розробці-orange?style=for-the-badge)](.)
[![Базується на](https://img.shields.io/badge/Базується_на-Immich-4250af?style=for-the-badge)](https://github.com/immich-app/immich)
[![Ліцензія: AGPL v3](https://img.shields.io/badge/Ліцензія-AGPL_v3-blue?style=for-the-badge)](LICENSE)

[English](README.md) | **Українська**

</div>

---

**Lumen** — це кастомна self-hosted версія [Immich](https://github.com/immich-app/immich), адаптована для особистого та сімейного використання з власним дизайном і функціоналом.

## Статус проєкту

- [x] Базовий форк на основі [`immich-app/immich@91d4ccc`](https://github.com/immich-app/immich/commit/91d4ccc)
- [ ] Оновлення дизайну та UI
- [ ] Кастомні функції та доопрацювання
- [ ] Деплой на домашній сервер

## Дизайн

- Власний SVG-логотип **Lumen** (з розширеною назвою), фавікон, спінер завантаження та брендинг у заголовку вкладки по всьому вебінтерфейсу.
- Повноширинний рядок пошуку у верхній панелі та на сторінках Пошук, Альбоми, Люди й Місця.
- _Подальші зміни UI та тем додаватимуться сюди в процесі розробки._

## Функціонал

- Постійна оболонка навігації (`NavigationBar` + `UserSidebar`) між користувацькими сторінками — верхня панель і сайдбар не перемонтуються при переключенні вкладок.
- Попереднє завантаження сторінок при наведенні курсора (`data-sveltekit-preload-data="hover"`) на пунктах сайдбару для швидших переходів.
- _Подальші функції та доопрацювання додаватимуться сюди в процесі розробки._

## Локальна розробка

Для розробки на ноутбуці з миттєвим оновленням у браузері (hot-reload) використовується Docker Compose у dev-режимі:

```bash
cp docker/example.env docker/.env
docker compose -f docker/docker-compose.dev.yml up
```

Після запуску:
- **Вебінтерфейс (hot-reload):** `http://localhost:3000`
- **API / Сервер:** `http://localhost:2283`

Зупинка:

```bash
docker compose -f docker/docker-compose.dev.yml down
# За бажанням зупинити сам сервіс Docker:
sudo systemctl stop docker
```

> [!TIP]
> Для продакшн-запуску на домашньому сервері використовуйте [`docker/docker-compose.prod.yml`](docker/docker-compose.prod.yml) для збірки оптимізованих контейнерів із цього репозиторію.

## Цільове залізо

Запланований домашній сервер:
- **ПК:** HP EliteDesk 800 G3 SFF
- **CPU / GPU:** Intel Core i5-6500 (3.2 ГГц) · Intel HD Graphics 630 (апаратне транскодування QuickSync)
- **ОЗП:** 8 ГБ DDR4
- **Накопичувачі:** SSD 240 ГБ + додаткові слоти під диски для медіатеки

## Подяка та ліцензія

Проєкт базується на [Immich](https://github.com/immich-app/immich) і поширюється за ліцензією [AGPL-3.0](LICENSE).
