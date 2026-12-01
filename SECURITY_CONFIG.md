# Настройки безопасности Cloudflare

Зона: albpay.dpdns.org. Тариф: Free. Проверено 01.12.2026.

## Базовые параметры

- Security Level: Medium
- SSL/TLS: Full
- Always Use HTTPS: On
- Minimum TLS Version: 1.2
- TLS 1.3: On (value zrt)
- Opportunistic Encryption: On
- Automatic HTTPS Rewrites: On
- Challenge Passage: 30 minutes
- Server Side Excludes: On
- HTTP/2: On
- HTTP/3: On
- Brotli: On
- 0-RTT: On

## WAF

Активен Cloudflare Free Managed Ruleset. Создано три пользовательских правила с действием Block:

1. URI Path contains /admin или /wp-admin.
2. URI Path содержит ../ или %2e%2e.
3. User-Agent содержит sqlmap, nmap, metasploit или burpsuite.

Проверка /admin и User-Agent sqlmap дала 403. Записи доступны в Security Events через бесплатный набор firewallEventsAdaptive.

## Rate limiting

Одно правило для тестового пути /login:

- Характеристики: IP источника и Cloudflare colo.
- Порог: 5 запросов за 10 секунд.
- Действие: Block на 10 секунд.

В быстрой серии запросов Cloudflare вернул 429.

## Bot и response headers

Bot Fight Mode включён. Для безопасного теста оставлен обычный режим; глобальный I'm Under Attack не включён.

На ответы добавлены:

- X-Frame-Options: SAMEORIGIN
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin

## Уточнения

Сайт является учебной документацией, реальные платежи не выполняются. Endpoint /api/time принимает только GET и возвращает no-store. 0-RTT включён для этого статического учебного проекта; не добавлять через него действия с побочными эффектами.

В Cloudflare Free доступны Free Managed Ruleset и до пяти пользовательских WAF-правил, один rate limiting rule и Security Analytics. Полный Cloudflare Managed Ruleset, OWASP Core Ruleset, Argo и Log Explorer в этой работе не использовались.
