# Отчёт по лабораторным 2.2 и 3.1-3.4

Вариант 12. Сайт: [Alb Pay](https://albpay.dpdns.org/). Все проверки выполнены на собственном домене. Платные функции не включались.

## ЛР 2.2 - кэширование и инвалидация

Для примера создана отдельная страница [проверки кэша](https://albpay.dpdns.org/labs/2-2-cache/). Версия 1 использовала голубой CSS, исходный файл сохранён в [archive/style-v1.css](https://github.com/AlbertTesar/alberttesar.github.io/blob/main/labs/2-2-cache/archive/style-v1.css). Затем Origin обновлён до коралловой версии 2.

До очистки повторный запрос CSS возвращал старое содержимое с CF-Cache-Status: HIT. Это показывает, что Edge продолжал использовать копию до истечения TTL. Настройка Browser Cache TTL в Cloudflare: 14400 секунд, то есть 4 часа.

Для проверки обновления использована точечная очистка URL https://albpay.dpdns.org/labs/2-2-cache/style.css. После Purge первый запрос вернул новый CSS с MISS, следующий - с HIT. Точный Purge удобен для обновления одного файла. При массовом изменении можно очистить весь кэш, а для обычных публикаций применять версионирование URL, чтобы клиент не использовал локальную старую копию.

## ЛР 3.1 - WAF и DDoS

На Free включён Cloudflare Free Managed Ruleset. Также настроены правила:

- блокировать /admin и /wp-admin;
- блокировать строки path traversal;
- блокировать User-Agent популярных сканеров sqlmap, nmap, metasploit и burpsuite.

Запрос к /admin и запрос с User-Agent sqlmap получили HTTP 403. В Cloudflare Security Events GraphQL-записи отмечены как firewallCustom с действием block. Bot Fight Mode включён; события подозрительных ботов показываются как botFight с Managed Challenge.

Автоматическая HTTP DDoS-защита Cloudflare остаётся включённой. Глобальный режим I'm Under Attack не оставлен включённым, так как он добавляет проверку для всех посетителей.

## ЛР 3.2 - трафик и производительность

Выполнено 18 запросов к главной странице, CSS и SVG-изображению по 6 запросов на ресурс. Все вернули HTTP 200 через HTTP/2. Главная HTML-страница имеет CF-Cache-Status: DYNAMIC. Для CSS и SVG первый запрос после истечения или очистки кэша был MISS/EXPIRED, повторные запросы - HIT.

Для бесплатной зоны данные проверялись через GraphQL Analytics: httpRequestsAdaptiveGroups и firewallEventsAdaptive. Старый Zone Analytics API выведен из эксплуатации. Log Explorer не использовался, так как он не входит в бесплатный вариант.

## ЛР 3.3 - динамический запрос

Создан endpoint [https://albpay.dpdns.org/api/time](https://albpay.dpdns.org/api/time). Cloudflare Worker запрашивает тестовый origin httpbin.org/delay/1 и возвращает ответ с Cache-Control: no-store. Данные не кэшируются.

Три измерения TTFB:

| Маршрут | Значения, мс | Медиана |
| --- | --- | ---: |
| Напрямую к httpbin.org/delay/1 | 2062, 1291, 1288 | 1291 |
| Через домен Cloudflare и Worker | 2416, 1329, 1540 | 1540 |

В этом тесте ускорение не наблюдалось: динамический ответ каждый раз ждёт origin, а сетевые накладные расходы различаются. Worker показал время запроса к origin около 1113-1336 мс. Это демонстрация пути запроса, а не гарантия ускорения. Argo Smart Routing не включался, так как он платный.

## ЛР 3.4 - комплексная защита

Настроены Security Level Medium, SSL Full, Always Use HTTPS, Minimum TLS 1.2, TLS 1.3, Opportunistic Encryption, Server Side Excludes и Challenge Passage 30 минут. HTTP/2, HTTP/3, Brotli и 0-RTT включены. Endpoint Worker принимает только GET; реальные платежи и операции записи отсутствуют.

Добавлены заголовки X-Frame-Options: SAMEORIGIN, X-Content-Type-Options: nosniff и Referrer-Policy: strict-origin-when-cross-origin.

Одно бесплатное правило Rate Limiting настроено на несуществующий тестовый путь /login: 5 запросов за 10 секунд, блокировка на 10 секунд. В серии быстрых запросов получен HTTP 429.

Фиксированный доверенный IP для доступа к административному пути не задан. Путь /admin полностью блокируется WAF.

## Ограничения бесплатного тарифа

- Использован Free Managed Ruleset. Полный Cloudflare Managed Ruleset и OWASP Core Ruleset доступны на платных планах.
- Для Free действует лимит пяти пользовательских WAF-правил и одного Rate Limiting rule. Бесплатный Rate Limiting здесь допускает период 10 секунд и блокировку 10 секунд.
- Вместо платного Log Explorer использованы бесплатные адаптивные GraphQL-наборы.
- Argo Smart Routing не активирован.
- Workers Free имеет лимит 100000 запросов в сутки; использован только небольшой тестовый endpoint.

## Источники Cloudflare

- [WAF custom rules](https://developers.cloudflare.com/waf/custom-rules/)
- [Managed rulesets](https://developers.cloudflare.com/waf/managed-rules/)
- [Переход Zone Analytics на GraphQL](https://developers.cloudflare.com/analytics/graphql-api/migration-guides/zone-analytics/)
- [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
