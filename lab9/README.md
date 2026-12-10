# Лабораторна №9. Варіант 2

Контейнерні тести, послідовні перевірки, чотири паралельні частини та публікація HTML-звіту на GitHub Pages.

Команди виконуються з папки `lab9`:

```powershell
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run check:config
npm.cmd run test:full
docker build -t lab9-zapletniuk-tests .
node scripts/run-containers.cjs shards
node scripts/merge-local.cjs shards
npx.cmd playwright show-report evidence/shards/html
```

У Linux використовуйте `npm` і `npx` без `.cmd`.

Робочий процес: `../.github/workflows/tests.yml`. Послідовність: `quick → smoke → regression → report → deploy`.

У **Actions → Tests → Run workflow** можна вибрати 1 або 4 частини. Параметр `inject_failure=true` навмисно змінює очікування кількості товарів із 6 на 7; такий запуск має завершитися невдало. Артефакт `full-report` містить HTML і Allure, навіть коли тест упав.

Звіт основної гілки: https://yevgeniyzapletnyk.github.io/Testing-Automation-University/

Для тестів потрібен доступ до Swag Labs і The Internet. Версію Playwright та образу зафіксовано на `1.65.1`. Стан входу й результати не зберігаються в Git.
