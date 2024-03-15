# ems-suai-site

## Setup

### Установка зависимостей

```bash
$ npm install
```

### Development

#### Dev-сервер

1. Скопируйте `.env.example` в `.env.development` и укажите необходимые переменные в файле.

2. Генерация/ресет БД и генерация PrismaClient из схемы:

	```bash
	$ npm run prisma:dev
	```

3. Запустите сервер в development среде:

	```bash
	$ npm run dev
	```

#### Mock-данные для БД

```ts
// Раскомментировать строку в /server/middleware/populateDatabase.ts:
await populateDatabase();
```

### Сборка

Сборка проекта:

```bash
$ npm run build
```

Для локального предпросмотра сборки используйте development среду (cкопируйте `.env.example` в `.env.development` и укажите необходимые переменные в файле):

```bash
$ npm run preview
```

## Deploy

1. Скопируйте `.env.example` в `.env.production` и укажите необходимые переменные в файле.

2. Запустите `deploy.sh` (собирает проект, применяет миграции к БД и запускает сервер в production среде):

	```bash
	$ npm run deploy
	```

## API

### Swagger UI

`http://localhost:3000/_nitro/swagger`

### Images

- `GET /api/images` (getAll)
- `GET /api/images?page=1&limit=9` (getPage)
- `GET /api/images/:id` (getOne)
- `POST /api/images` (createOne)
- `PATCH /api/images/:id` (changeOne)
- `DELETE /api/images/:id` (deleteOne)

### News

- `GET /api/news` (getAll)
- `GET /api/news?page=1&limit=12` (getPage)
- `GET /api/news/:id` (getOne)
- `POST /api/news` (createOne)
- `PATCH /api/news/:id` (changeOne)
- `DELETE /api/news/:id` (deleteOne)

### Projects

- `GET /api/projects` (getAll)
- `GET /api/projects?page=1&limit=12` (getPage)
- `GET /api/projects/:id` (getOne)
- `POST /api/projects` (createOne)
- `PATCH /api/projects/:id` (changeOne)
- `DELETE /api/projects/:id` (deleteOne)

### Tags

- `GET /api/tags` (getAll)
- `GET /api/tags/:id` (getOne)
- `POST /api/tags` (createOne)
- `PATCH /api/tags/:id` (changeOne)
- `DELETE /api/tags/:id` (deleteOne)

### Users

- `GET /api/images` (getAll)
- `GET /api/images/:id` (getOne)
- `POST /api/images` (createOne)
- `PATCH /api/images/:id` (changeOne)
- `DELETE /api/images/:id` (deleteOne)
