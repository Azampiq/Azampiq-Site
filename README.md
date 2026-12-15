# RiotMine

Статическая копия сайта проекта RiotMine: главная страница, новости, правила и магазин.

## Страницы

- Главная — `index.html`
- Новости — `news/`
- Правила — `rules/`
- Магазин — `shop/`

## Скриншоты

**Главная**

![Главная страница RiotMine](screenshots/home.png)

**Новости**

![Новости RiotMine](screenshots/news.png)

**Правила**

![Правила RiotMine](screenshots/rules.png)

**Магазин**

![Магазин RiotMine](screenshots/shop.png)

## Локальный просмотр

Из корня репозитория запустите простой HTTP-сервер:

```powershell
python -m http.server 8000
```

Затем откройте <http://localhost:8000/>.

Это статический снимок: лента использует локальные данные из `news-data/feed.json`, а серверные API магазина и обновление статуса Minecraft-сервера в комплект не входят.
