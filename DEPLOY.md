# Развёртывание приглашения на `obolensky.dev` (Docker + Nginx)

Проект собирается в статический бандл с помощью multi-stage `Dockerfile` (`node:22-alpine` → `nginx:1.27-alpine`).
Контейнер `egor-bday-app` слушает **`127.0.0.1:3022`** (свободный порт без конфликта с `nextcloud` на `8080`, `corgi-bday-app` на `3000` и `olya-bday-app` на `3021`) и потребляет **~10–15 МБ ОЗУ** (жёсткий лимит `64m`).

---

## 1. Настройка DNS для домена `obolensky.dev`

В панели управления доменом добавьте A-записи на IP сервера:

| Тип | Имя | Значение |
|---|---|---|
| `A` | `@` | `<IP вашего сервера>` |
| `A` | `www` | `<IP вашего сервера>` |

Проверка DNS:
```bash
dig +short obolensky.dev
```

---

## 2. Загрузка проекта на сервер

Склонируйте репозиторий на `server-home`:

```bash
git clone https://github.com/rokkiBalboa-sourse/mybday.git /opt/mybday
cd /opt/mybday
```

*(Для дальнейших обновлений достаточно выполнить `cd /opt/mybday && git pull && docker compose up -d --build`.)*

---

## 3. Запуск контейнера на сервере

```bash
cd /opt/mybday
docker compose up -d --build
```

Проверьте, что контейнер поднялся и отвечает на `127.0.0.1:3022`:
```bash
curl -i http://127.0.0.1:3022/healthz
# Ожидаемый ответ: 200 OK -> ok
```

---

## 4. Настройка системного Nginx + HTTPS для `obolensky.dev`

1. Скопируйте готовый конфиг и включите сайт:
   ```bash
   sudo cp /opt/mybday/nginx/host-obolensky.dev.conf /etc/nginx/sites-available/obolensky.dev
   sudo ln -sf /etc/nginx/sites-available/obolensky.dev /etc/nginx/sites-enabled/obolensky.dev
   sudo nginx -t && sudo systemctl reload nginx
   ```

2. Выпустите SSL-сертификат Let's Encrypt *(обязательно для зоны `.dev` — браузеры принудительно открывают `.dev` только по HTTPS)*:
   ```bash
   sudo certbot --nginx -d obolensky.dev -d www.obolensky.dev
   ```

---

## 5. Полезные команды

```bash
# Статус и потребление памяти
docker ps --filter name=egor-bday-app
docker stats --no-stream egor-bday-app

# Пересборка после правок
cd /opt/mybday && docker compose up -d --build

# Логи
docker compose logs -f

# Остановка
docker compose down
```
