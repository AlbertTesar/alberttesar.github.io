# alberttesar.github.io

Практические лабораторные работы 0, 1 и 2.1 по CDN, вариант 12.

Alb Pay - документация платёжного шлюза. Сайт статический; реальные платежи не выполняются.

## GitHub Pages

В Settings → Pages выберите Deploy from a branch, ветку main и папку / (root). Главная доступна по адресу https://alberttesar.github.io/.

## CDN - лабораторная 2.1

- Origin: https://alberttesar.github.io/
- Адрес сайта: https://albpay.dpdns.org/
- Домен albpay.dpdns.org зарегистрирован бесплатно через DigitalPlat Domains.
- DNS обслуживает Cloudflare на бесплатном плане.
- В Cloudflare создана запись CNAME: albpay.dpdns.org → alberttesar.github.io, Proxy включён.
- В DigitalPlat указаны nameserver'ы Cloudflare: boyd.ns.cloudflare.com и lorna.ns.cloudflare.com.
- Файл CNAME в корне репозитория подключает домен к GitHub Pages.

После обновления сертификата проверьте сайт по адресу https://albpay.dpdns.org/. Во вкладке Network браузера проверьте Remote Address и заголовки ответа Cloudflare. Повторный запрос к статическому ресурсу должен показывать CF-Cache-Status: HIT.

Схема использует бесплатные варианты GitHub Pages, DigitalPlat Domains и Cloudflare Free. Путь запроса: Client → Edge → Origin.

## Структура

- index.html - главная;
- about/index.html и blog/post1.html - страницы в подкаталогах с относительными путями;
- docs/ - справочник по платежам, тестовым сценариям и webhooks;
- docs/data/test-cards.json - фиктивные токены;
- docs/assets/diagram.svg - схема платежного потока;
- images/test.svg - схема Client → Edge → Origin для практической части CDN.
