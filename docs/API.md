# API

Черновик API (ручная спецификация). Источник истины — этот документ до внедрения OpenAPI.

## Auth

### POST `/auth/telegram`
- Назначение: логин через Telegram Login Widget.
- Результат: сессия + профиль пользователя.

### GET `/me`
- Назначение: получить текущего пользователя и статус доступа.

### PATCH `/me`
- Назначение: обновить профиль (имя, о себе, телефон).

## Health

### GET `/health`
- Назначение: проверка доступности API.

## Admin users

### GET `/admin/users`
- Назначение: список пользователей с фильтрами по статусу.

### POST `/admin/users/{id}/approve`
### POST `/admin/users/{id}/deny`
### POST `/admin/users/{id}/ban`
- Назначение: управление доступом.
- Параметр: опция скрыть отчеты пользователя при бане.

## Clubs

### GET `/clubs`
- Назначение: список клубов (после аппрува).

### POST `/clubs`
- Назначение: создать клуб (admin).

### GET `/clubs/{id}`
- Назначение: карточка клуба.

### PATCH `/clubs/{id}`
- Назначение: обновить клуб (admin/moderator).

### GET `/clubs/{id}/members`
- Назначение: список участников.

### POST `/clubs/{id}/join-requests`
- Назначение: запрос на вступление.

### POST `/clubs/{id}/members/{memberId}/approve`
### POST `/clubs/{id}/members/{memberId}/deny`
### POST `/clubs/{id}/members/{memberId}/ban`
### POST `/clubs/{id}/members/{memberId}/role`
- Назначение: модерация участников и смена роли.

## Reports

### POST `/clubs/{id}/reports`
- Назначение: создать отчет.

### GET `/clubs/{id}/reports`
- Назначение: список отчетов (с фильтрами по дате).

### DELETE `/clubs/{id}/reports/{reportId}`
- Назначение: удалить отчет (moderator).

### POST `/clubs/{id}/reports/{reportId}/hide`
- Назначение: скрыть отчет (moderator).

### POST `/clubs/{id}/reports/{reportId}/complaints`
- Назначение: жалоба.

## Leaderboard

### GET `/clubs/{id}/leaderboard`
- Назначение: лидерборд (all_time/weekly, тип зависит от клуба).

## Notifications

### GET `/admin/notifications/settings`
### PATCH `/admin/notifications/settings`
- Назначение: настройка каналов уведомлений.
