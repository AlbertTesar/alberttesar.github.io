# alberttesar.github.io

Практические лабораторные работы 0, 1, 2.1, 2.2 и 3.1-3.4 по CDN, вариант 12.

Alb Pay - документация вымышленного платёжного шлюза. Реальные платежи не выполняются.

## GitHub Pages

Доступна по адресу https://alberttesar.github.io/.

## CDN - лабораторная 2.1

- Origin: https://alberttesar.github.io/
- Адрес сайта: https://albpay.dpdns.org/
- Домен albpay.dpdns.org зарегистрирован бесплатно через DigitalPlat Domains.
- DNS обслуживает Cloudflare на бесплатном плане.
- В Cloudflare создана запись CNAME: albpay.dpdns.org -> alberttesar.github.io, Proxy вкл.
- В DigitalPlat указаны nameserver-ы Cloudflare: boyd.ns.cloudflare.com и lorna.ns.cloudflare.com.
- Файл CNAME в корне репозитория подключает домен к GitHub Pages.


## Лабораторные 2.2 и 3.1-3.4

- [Практикум и демонстрации](https://albpay.dpdns.org/labs/index.html)
- [Результаты измерений](labs/report.md)
- [Настройки безопасности Cloudflare](SECURITY_CONFIG.md)


## Структура

- index.html - главная;
- about/index.html и blog/post1.html - страницы в подкаталогах с относительными путями;
- docs/ - справочник по платежам, тестовым сценариям и webhooks;
- docs/data/test-cards.json - фиктивные токены;
- docs/assets/diagram.svg - схема платёжного потока;
- images/test.svg - схема Client -> Edge -> Origin для практической части CDN
