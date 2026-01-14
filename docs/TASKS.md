# Задачи

## Инициализация репозитория
- [x] Зафиксировать структуру монорепозитория и корневые папки (`apps/`, `packages/`, `configs/`, `docker/`). — создано: `apps/api`, `apps/web`, `packages/`, `configs/`, `docker/`
- [x] Подготовить базовые конфиги для общего линтинга и форматирования (ESLint/Prettier). — обновлены `configs/eslint.config.cjs`, `configs/prettier.config.cjs`
- [x] Подготовить базовый TypeScript config для всех пакетов. — обновлен `configs/tsconfig.base.json`
- [x] Определить структуру env‑файлов и правила загрузки `.env`, `.env.local`, `.env.development`. — добавлен `docs/ENV.md`
- [x] Подготовить корневые скрипты для проверки кода (lint/format/typecheck). — добавлен `package.json`
- [x] Подготовить базовые ignore-файлы для репозитория и Docker. — добавлены `.gitignore`, `.dockerignore`
- [x] Подготовить Docker/Docker Compose структуру для запуска приложений. — обновлены `docker/compose.yaml`, `docker/web.Dockerfile`, `docker/nginx.conf`; добавлен `docker/nginx.Dockerfile`
- [x] Добавить минимальные манифесты и dev-скрипты для `apps/api` и `apps/web`. — добавлены `apps/api/package.json`, `apps/web/package.json`
- [x] Добавить инструкции по запуску и проверкам в README. — добавлен `README.md`

## Планирование функциональности (без реализации)
- [x] Описать доменные сущности и статусы (User, Role, Club, Membership, Report). — добавлено в `docs/PLAN.md`
- [x] Описать жизненный цикл пользователя: Telegram Login → интро → аппрув → доступ к клубам. — добавлено в `docs/PLAN.md`
- [x] Описать правила доступа и видимости (админ/модератор/болельщик/член клуба). — добавлено в `docs/PLAN.md`
- [x] Описать типы клубов и их отличия (дистанционные/недистанционные). — добавлено в `docs/PLAN.md`
- [x] Описать модель отчетов (много отчетов в день, даты в пределах месяца). — добавлено в `docs/PLAN.md`
- [x] Описать хранение пруфов и обработку (форматы, лимиты, сжатие, S3). — добавлено в `docs/PLAN.md`
- [x] Описать нотификации и конфигурацию каналов (Telegram/email/админка). — добавлено в `docs/PLAN.md`
- [x] Описать лидерборды и метрики статистики. — добавлено в `docs/PLAN.md`

## Планирование модели данных и API (без реализации)
- [x] Описать модель данных (PostgreSQL/Prisma, таблицы и связи). — добавлено в `docs/PLAN.md`, `docs/ERD.md`
- [x] Описать черновик API (эндпоинты и роли доступа). — добавлено в `docs/PLAN.md`, `docs/API.md`

## Реализация: стартовые функции
- [x] Подготовить базовый React каркас и роутинг. — добавлены Vite конфиг и базовые роуты
  - [x] Создать страницу аутентификации (layout + заглушка под Telegram Login Widget). — добавлена `apps/web/src/ui/AuthPage.tsx`
  - [x] Создать главную страницу (пока пустая, доступ после аппрува). — добавлена `apps/web/src/ui/HomePage.tsx`
- [x] Подготовить базовый Nest.js каркас API. — добавлены базовые модули и bootstrap
  - [x] Добавить минимальную Prisma схему для users. — добавлен `apps/api/prisma/schema.prisma`
  - [x] Реализовать логику "первый пользователь — админ". — добавлено в `apps/api/src/modules/auth/auth.service.ts`
  - [x] Добавить endpoint `/auth/telegram` (заглушка логина). — добавлено в `apps/api/src/modules/auth/auth.controller.ts`
  - [x] Добавить endpoint `/me`. — добавлено в `apps/api/src/modules/auth/auth.controller.ts`
  - [x] Добавить endpoint `/health`. — добавлено в `apps/api/src/modules/health/health.controller.ts`
