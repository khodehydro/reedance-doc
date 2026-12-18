# گزارش اجرای راهنمای بازبینی نهایی آهنگ‌ها

تاریخ اجرا: ۱۸ دسامبر ۲۰۲۶ (UTC). مرجع اجرایی: `other/CONTENT_FINAL_REVIEW_GUIDE_FA.md`.

## خلاصهٔ صادقانه
- ۵۹ فایل JSON بررسی شدند؛ همه parse می‌شوند.
- ۱۶/۱۶ سطح ۰۱ در validator نسخهٔ Studio 1.0.75 strict پاس شدند.
- سطح ۰۲: هر ۴۳/۴۳ فایل در validator عادی پاس شدند؛ در حالت strict هر ۴۳ مورد رد شدند (نه به‌خاطر خطای JSON/schema). کنترل baseline نشان داد همین ۴۳ فایل پیش از این دور هم ۵٬۳۱۸ هشدار کیفیت داشتند؛ پس از این دور ۴٬۶۳۲ هشدار دارند (۶۸۶ مورد کمتر). مشکلات باقیمانده عمدتاً محتوای قدیمیِ مثال‌های واژگان، صرف، سؤال‌ها و داستان‌اند و باید جداگانه رفع شوند.
- کنترل ماشینی نشان داد سطرهای انگلیسیِ ترانه تغییر نکرده‌اند (`changedLines=0` در validator).
- ۲۰۵ باکس ویس تخمین ۹۰ تا ۱۴۹ ثانیه دارند؛ همگی داخل محدودهٔ ۱ تا ۴ دقیقه‌اند.
- هر ۴۳ آهنگ سطح ۰۲، ۸ سؤال شنیداری متصل دارند و همه شامل ترتیب انگلیسی، ترتیب فارسی و دیکته‌اند.
- در بازبینی زبانِ سطرها، ۱۶ تکرارِ عبارت هندی در `Symmetry` پیدا شد که ترجمه‌اش همان متن هندی بود و معنی یکی از توکن‌ها هم اشتباه ثبت شده بود؛ ترجمهٔ فارسی/انگلیسی و معنی سه توکن اصلاح شد و همان فایل دوباره validator عادی را پاس کرد.
- در سطح ۰۲، متن داستان در چندین درس فارسی است اما فیلد `translationFa` انگلیسی را تکرار می‌کند؛ این وارونگی به‌همراه ترجمهٔ واژه‌به‌واژه و پیوند داستان هنوز نیازمند اصلاح محتوایی است.
- بازبینی دستیِ معنای همهٔ ترجمه‌ها و طبیعی‌بودن همهٔ جمله‌ها/مثال‌ها هنوز انجام نشده؛ بنابراین هیچ آهنگی به‌عنوان تأیید نهاییِ معنایی اعلام نمی‌شود.

## نتیجهٔ آهنگ‌به‌آهنگ

| سطح | آهنگ | Validator strict | کیفیت‌هایی که هنوز نیاز به رفع/داوری دارند | ترجمه و لحن: بازبینی دستی | نتیجهٔ نهایی |
|---|---|---|---|---|---|
| 01 | A Year Without Rain | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Come & Get It | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | It Ain't Me (with Selena Gomez) | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Kill Em With Kindness | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Let Me Get Me | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Look At Her Now | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Lose You To Love Me | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | My Mind & Me | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Naturally | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | People You Know | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Rare | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Round & Round | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Selfish Love (with Selena Gomez) | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Single Soon | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Who Says | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 01 | Younger And Hotter Than Me | PASS (strict) | — (validator) | NOT CHECKED دستی | BLOCKED: بازبینی معنایی دستی مانده |
| 02 | A Little More | FAIL (strict) | vocabulary (38), questions (8), grammar (6), notes (3), lyrics (1), highlights.grammar (1), highlights.sentences (1), story (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | American Town | FAIL (strict) | vocabulary (38), questions (15), grammar (3), lyrics (1), notes (1), highlights.grammar (1), highlights.sentences (1), story (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Azizam | FAIL (strict) | vocabulary (30), questions (9), lyrics (4), notes (1), highlights.grammar (1), highlights.sentences (1), highlights.vocabulary (1), story (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Bad Habits | FAIL (strict) | vocabulary (35), questions (11), grammar (4), notes (3), lyrics (1), highlights.grammar (1), highlights.sentences (1), story (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Bloodstream | FAIL (strict) | vocabulary (94), questions (7), story (2), lyrics (1), highlights.grammar (1), highlights.sentences (1), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Blue | FAIL (strict) | vocabulary (94), questions (9), grammar (3), story (2), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Boat | FAIL (strict) | vocabulary (99), questions (6), grammar (3), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Camera | FAIL (strict) | vocabulary (103), questions (11), grammar (2), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Castle on the Hill | FAIL (strict) | vocabulary (41), questions (8), notes (4), grammar (1), highlights.grammar (1), highlights.sentences (1), story (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Celestial | FAIL (strict) | vocabulary (107), questions (9), grammar (3), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Curtains | FAIL (strict) | vocabulary (102), questions (10), grammar (3), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Don't | FAIL (strict) | vocabulary (99), questions (8), lyrics (2), grammar (2), highlights.vocabulary (2), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Don’t Look Down | FAIL (strict) | vocabulary (107), questions (17), grammar (3), story (2), lyrics (1), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | End Of Youth | FAIL (strict) | vocabulary (102), questions (15), grammar (2), story (2), lyrics (1), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Eyes Closed | FAIL (strict) | vocabulary (101), questions (9), grammar (2), highlights.vocabulary (2), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | F64 | FAIL (strict) | vocabulary (104), questions (6), story (2), lyrics (1), grammar (1), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Freedom | FAIL (strict) | vocabulary (106), questions (8), highlights.vocabulary (3), story (2), lyrics (1), grammar (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Galway Girl | FAIL (strict) | vocabulary (107), questions (7), grammar (3), lyrics (2), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Give Me Love | FAIL (strict) | vocabulary (101), questions (9), grammar (3), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Happier | FAIL (strict) | vocabulary (106), questions (6), grammar (2), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Heaven | FAIL (strict) | vocabulary (108), questions (8), grammar (2), story (2), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | I Don't Care (with Justin Bieber) | FAIL (strict) | vocabulary (99), questions (5), lyrics (3), grammar (2), highlights.vocabulary (2), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | I See Fire | FAIL (strict) | vocabulary (102), questions (7), grammar (3), story (2), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | In Other Words | FAIL (strict) | vocabulary (103), questions (6), grammar (2), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Lego House | FAIL (strict) | vocabulary (101), questions (21), grammar (3), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Magical | FAIL (strict) | vocabulary (85), questions (8), lyrics (3), grammar (3), story (2), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Merry Christmas | FAIL (strict) | vocabulary (106), questions (14), grammar (2), highlights.vocabulary (2), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Old Phone | FAIL (strict) | vocabulary (94), questions (8), grammar (3), highlights.vocabulary (2), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Perfect | FAIL (strict) | story.pages (53), vocabulary (27), questions (7), grammar (2), highlights.vocabulary (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Photograph | FAIL (strict) | vocabulary (34), questions (7), grammar (5), notes (3), lyrics (1), highlights.grammar (1), highlights.sentences (1), story (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Sapphire | FAIL (strict) | vocabulary (107), questions (16), lyrics (4), grammar (3), story (2), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Satellite | FAIL (strict) | vocabulary (103), questions (7), grammar (2), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Shape of You | FAIL (strict) | vocabulary (104), questions (8), grammar (2), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Shivers | FAIL (strict) | vocabulary (100), questions (17), grammar (2), highlights.vocabulary (2), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Sing | FAIL (strict) | vocabulary (107), questions (8), grammar (2), highlights.vocabulary (2), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Skeletons | FAIL (strict) | vocabulary (110), questions (12), lyrics (3), grammar (3), story (2), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Supermarket Flowers | FAIL (strict) | vocabulary (34), questions (10), notes (3), lyrics (1), highlights.grammar (1), highlights.sentences (1), highlights.vocabulary (1), story (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Symmetry | FAIL (strict) | vocabulary (95), lyrics (33), questions (10), grammar (3), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Tenerife Sea | FAIL (strict) | vocabulary (101), questions (11), grammar (3), story (2) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | The A Team | FAIL (strict) | vocabulary (100), questions (10), grammar (3), story (2), lyrics (1), highlights.vocabulary (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Thinking out Loud | FAIL (strict) | story.pages (93), vocabulary (28), grammar (7), questions (6), highlights.vocabulary (3), lyrics (1), highlights.grammar (1), highlights.sentences (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | Visiting Hours | FAIL (strict) | vocabulary (100), questions (9), grammar (3), story (2), lyrics (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |
| 02 | You Need Me, I Don't Need You | FAIL (strict) | vocabulary (97), questions (6), lyrics (2), story (2), grammar (1) | NOT CHECKED دستی | BLOCKED: خطای validator و بازبینی دستی مانده |

## چه چیزهایی این گزارش تأیید نمی‌کند

Validator سبز به‌تنهایی وفاداری ترجمه، آهنگین‌بودن فارسی، معنای دقیق اصطلاح، کیفیت مثال تازه یا صحت توضیح آموزشی را ثابت نمی‌کند. به همین دلیل وضعیت دستیِ همهٔ ۵۹ آهنگ صریحاً NOT CHECKED ثبت شده است. سطح ۰۲ را هم نمی‌شود با حذف محتوا یا خاموش‌کردن کیفیت‌سنجی سبز نشان داد.

## فایل‌های اصلاح‌شده در این دور

- `other/CONTENT_FINAL_REVIEW_GUIDE_FA.md` — راهنمای ثابت و چک‌لیست بازبینی.
- ۵۹ draft — تغییرات محدود لحن فارسی؛ ۴۳ draft سطح ۰۲ علاوه بر آن، اتصال `lexemeId` برای توکن‌های ترانه دریافت کردند.

گزارش برای جلوگیری از جاافتادن کارهاست؛ PASS نهایی فقط پس از تکمیل تک‌تک ردیف‌های دستی مجاز است.
