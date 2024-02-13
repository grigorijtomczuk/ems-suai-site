# ems-suai-site

### Установка зависимостей

```bash
$ npm install
```

### Dev

#### .env

```properties
# /.env
DATABASE_URL="file:./dev.db"
```

#### Генерация БД и PrismaClient из схемы

```bash
$ npm run prisma:dev
```

#### Mock-данные для БД

```ts
// Раскомментировать строку в /server/middleware/populateDatabase.ts:
await populateDatabase();
```

#### Dev-сервер на `http://localhost:3000`

```bash
$ npm run dev
```

### Сборка

```bash
$ npm run build
```

### Превью сборки

```bash
$ npm run preview
```
