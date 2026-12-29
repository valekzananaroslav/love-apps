# Два романтических Telegram Mini App — бесплатная заготовка

В папках `love` и `newyear` находятся две отдельные страницы:
- `love/index.html` — нежно-розовое сердце из признаний на разных языках. Музыка подключается файлом `love/music.mp3`.
- `newyear/index.html` — новогодняя страница с большим письмом и анимацией снега.

## Важно про бесплатный хостинг
GitHub Pages подходит для этих статических страниц и выдаёт HTTPS-ссылку бесплатно.
Telegram Mini Apps требуют публичный HTTPS-адрес. GitHub Pages не запускает Telegram-бота — для inline-ответов используется отдельный бесплатный Cloudflare Worker.

## Публикация страниц через GitHub Pages
1. Создай аккаунт на github.com и новый публичный репозиторий, например `love-apps`.
2. Загрузи в корень репозитория папки `love` и `newyear`.
3. Открой Settings → Pages → Build and deployment → Deploy from a branch.
4. Выбери `main` и `/ (root)`, сохрани.
5. Через некоторое время страницы будут доступны по адресам:
   `https://ТВОЙ-ЛОГИН.github.io/love-apps/love/`
   `https://ТВОЙ-ЛОГИН.github.io/love-apps/newyear/`

## Подключение музыки
В архив уже добавлен предоставленный аудиофайл `love/music.mp3` (17 Seventeen — «На полу»). Если захочешь заменить его, положи другой MP3 в папку `love` под именем `music.mp3`.
Если файл в другом формате, лучше конвертировать в MP3. Используй только музыку, которую имеешь право использовать.
Автовоспроизведение может блокироваться Telegram/браузером, поэтому в приложении есть кнопка включения музыки.

## Создание ботов
Для каждого бота отдельно:
1. Открой @BotFather → `/newbot`, создай бота и сохрани токен только у себя. Никому не отправляй токен.
2. Включи inline mode командой `/setinline` и задай короткую подсказку.
3. Настрой Main Mini App через BotFather (Bot Settings → Configure Mini App / Main App, если доступно) либо Menu Button через `/setmenubutton`.
4. Для кнопки `Открыть` в inline-сообщении используется ссылка на Mini App вида `https://t.me/ИМЯ_БОТА?startapp=love` (или `newyear`). Сначала нужно привязать соответствующую HTTPS-страницу в настройках Mini App.

## Inline-ответы через Cloudflare Worker
1. Создай бесплатный аккаунт Cloudflare и Worker.
2. Вставь код из `cloudflare-worker/worker.js`.
3. В Settings → Variables and Secrets добавь:
   - `BOT_TOKEN` — токен этого бота (Secret);
   - `APP_URL` — ссылка `https://t.me/ИМЯ_БОТА?startapp=love` либо `...=newyear`;
   - `APP_KIND` — `love` для первого бота или `newyear` для второго.
4. Установи webhook, открыв в браузере (подставь токен и URL Worker):
   `https://api.telegram.org/botТОКЕН/setWebhook?url=URL_WORKER`
5. Повтори для второго бота: отдельный Worker и второй токен/APP_URL; для него укажи `APP_KIND=newyear`, а для первого — `APP_KIND=love`.

В чате набери `@usernameбота` и выбери появившийся результат. Кнопка откроет привязанное приложение.
Не публикуй токены в GitHub и не присылай их в чат.

## Что пока нужно заменить
- Заменить ссылки на Telegram Mini Apps после создания ботов и публикации GitHub Pages.
- Добавить свой файл `love/music.mp3`.
- При желании поменять текст и языки в `love/index.html` и письмо в `newyear/index.html`.
