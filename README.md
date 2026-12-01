# alberttesar.github.io

Практические лабораторные работы 0 и 1 по CDN, вариант 12.

Сфера Pay — вымышленная документация платёжного шлюза. Сайт статический; реальные платежи не выполняются.

## GitHub Pages
В Settings → Pages выберите Deploy from a branch, ветку main и папку / (root). После публикации главная доступна по адресу https://alberttesar.github.io/.

## Структура
- index.html — главная;
- about/index.html и blog/post1.html — страницы в подкаталогах с относительными путями;
- docs/ — справочник по платежам, тестовым сценариям и webhooks;
- docs/data/test-cards.json — фиктивные токены;
- docs/assets/diagram.svg — схема платежного потока.
- images/test.svg — схема Client → Edge → Origin для практической части CDN.
