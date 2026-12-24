# Little Friends — подарунок для подруги

[English](README.md)

Я створив цей форк [KuroCat](https://github.com/qianyiai/KuroCat) у подарунок подрузі. Тепер її коти Люцик, Мія і Семьон складають їй компанію на робочому столі, поки вона друкує.

Цей форк підтримує лише настільну версію для Windows, macOS і Linux.

У Windows під час першого запуску Little Friends використовує мову, яку ви вибрали під час встановлення. Щоб потім увімкнути українську мову, клацніть кота правою кнопкою миші й виберіть **System → Language → Українська**. Щоб повернутися до англійської, виберіть **Система → Мова → English**.

## Запуск програми

Встановіть Node.js, Rust і [необхідні для Tauri компоненти для вашої операційної системи](https://v2.tauri.app/start/prerequisites/). Потім виконайте:

```bash
git clone https://github.com/iluhaar/KuroCat.git
cd KuroCat
npm ci
npm run tauri:dev
```

Щоб зібрати релізну версію програми для свого комп’ютера, виконайте `npm run tauri:build`.

## Подяки й ліцензія

Дякую [qianyiai та всім учасникам проєкту KuroCat](https://github.com/qianyiai/KuroCat/graphs/contributors) за створення оригінальної програми й публікацію її коду за [ліцензією MIT](LICENSE).

Графіку BigFish адаптовано з проєкту [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet), створеного на основі [QCYTSN/dsh-dafeiyu](https://github.com/QCYTSN/dsh-dafeiyu). Див. [ліцензію MIT для цих матеріалів](src/assets/dafeiyu/LICENSE-MIT.txt).
