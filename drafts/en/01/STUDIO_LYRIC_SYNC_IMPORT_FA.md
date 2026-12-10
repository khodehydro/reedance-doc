# راهنمای ایجنت استودیو (ویندوز): پشتیبانی از لیریکِ سینک‌شده در جیسون دوز

> **مخاطب:** ایجنتی که روی **Reedance Studio ویندوز** کار می‌کند (Electron + TypeScript، ریپو `khodehydro/reedance-desktop`).
> **هدف:** استودیو بتواند پیش‌نویس‌هایی را بپذیرد که سینکِ لیریک همراهشان آمده — **چه سینک پیدا شده باشد، چه نه** — بدون اینکه قانون «ویندوز مالک زمان است» بشکند.
> **مرجع‌ها:** `contracts/draft.schema.json`، `contracts/lesson.schema.json`، `docs/interop/STORY_AUDIO_SYNC_FA.md`، `src/main/import.ts`، `src/main/projects.ts`، `src/shared/timing.ts`، `src/shared/syncCarry.ts`، `src/shared/autoSync.ts`.
> **نسخهٔ هدف:** Studio ≥ 1.0.38 (این راهنما داخل خودِ ریپو نوشته نشده، جای پیشنهادی‌اش در ادامه آمده).

---

## ۰. تصمیم معماری در یک نگاه

**سینک شکاری (hunting)** یک کار **سمت محتوا** است و **سینک نهایی** یک کار **سمت ویندوز** است. پس:

1. ایجنت محتوا (در ریپوی `reedance-doc`) برای هر آهنگ، از منابع عمومیِ متن+تایم (به‌صورت داخلی) **پیشنهادِ زمان** می‌گیرد، ولی **متن و ترجمه را از آن منابع کپی نمی‌کند** — فقط تایم‌ها را به سطرهای خودمان نگاشت می‌کند.
2. این پیشنهاد در **فایل کنارِ جیسون** (`<stem>.lyricsync.json`) ذخیره می‌شود، **نه داخل `<stem>.rddraft.json`**.
   دلیل قطعی: در `src/main/import.ts` تابع `findForbiddenKeys` کلیدهای `startMs`/`endMs` را **هر جای درخت جیسون** که باشند رد می‌کند («Windows selects media and owns timing»)، و `draft.schema.json` هم `additionalProperties: false` دارد. پس گذاشتن تایم داخل پیش‌نویس = خطای import.
3. استودیو در زمان import این فایل را **اختیاری** می‌خواند و زمان‌ها را با **`source: "imported"`** در `lyric_marks` می‌نشاند؛ همان جدولی که تایم‌لاین دستی و سینک اتوماتیک Whisper در آن می‌نویسند.
4. استودیو این زمان‌ها را **هرگز بی‌بازبینی منتشر نمی‌کند**: هر سطر برچسبِ منبع و اطمینان دارد، سطرهای مشکوک زرد می‌شوند، و **آهنگ‌هایی که سینک ندارند** دقیقاً مثل امروز (همان مسیر دستی/Whisper) کار می‌کنند.
5. بعد از **«جایگزینی JSON»** سینک از دست نمی‌رود: `syncCarry.ts` این کار را با تطبیق متن انجام می‌دهد؛ فقط باید تایمِ منتقل‌شده هم برچسب/اطمینانش را با خود ببرد.

```
reedance-doc (agent)                         reedance-desktop (Windows)
──────────────────────                       ───────────────────────────
<stem>.rddraft.json   ──(بدون تغییر)──►  import / replace  ──►  projects.db
<stem>.lyricsync.json ──(اختیاری)───►      lyricSyncImport        │
   {lineId,startMs,endMs,                   │  (validate+match)    ▼
    source,confidence}                      └───────────────►  lyric_marks
                                                                  (start/end + source + confidence)
                                                                        │
                             تایم‌لاین (بازبینی) ◄──────────────────────┘
                                     │
                              Whisper (برای سطرهای بی‌تایم یا بازبینی)
                                     ▼
                               export → lesson.json (startMs/endMs) → بسته
```

---

## ۱. قواعدی که نباید شکسته شوند (از خود کد استخراج شده)

| قانون | جایی که اعمال می‌شود | معنی برای این تسک |
|---|---|---|
| جیسون دوز «فقط محتوا» است | `findForbiddenKeys` در `validation.ts` | هیچ `startMs`/`endMs`/`audio*`/`media` داخل `.rddraft.json` نرود (حتی زیر یک کلید تازه). |
| اسکیمای دوز بسته است | `draft.schema.json` → `additionalProperties: false` | کلید تازه مثل `lyricsSync` هم مجاز نیست؛ فقط فایل کنارِ جیسون. |
| ویندوز مالک صوت و زمان است | توضیح `untimedLine` در `lesson.schema.json` | منبعِ حقیقت نهایی تایم = `lyric_marks` در پروژه، نه فایل محتوا. |
| تایم به **متن** تعلق دارد | `syncCarry.ts` (`syncTextKey`) | با جایگزینی JSON، تایم سطرهای هم‌متن منتقل می‌شود؛ سطرِ حذف‌شده‌اش park می‌شود. |
| زمان منتشرشده باید معتبر باشد | `timing.ts` → `resolveTimings`/`isBlockingProblem` | start صعودی، end>start، داخل صوت، بدون هم‌پوشانی (برای آهنگ هم «هم‌پوشانی» بلاک‌کننده است). |
| هر سطرِ لیریک باید تایم داشته باشد | `lesson.line` (`startMs` اجباری) | آهنگِ بدون سینک = همهٔ سطرها از مسیر دستی/Whisper؛ import نباید چیزی را «نیمه‌تایم» بگذارد و خروجی را بشکند. |

**نتیجه:** «پشتیبانی از جیسون‌های سینک‌شده» = یک **ورودی جانبی اختیاری** + یک **ستون منبع در `lyric_marks`** + قواعد بازبینی. هیچ تغییری در اسکیمای دوز لازم نیست (و مجاز هم نیست بدون نسخهٔ تازه).

---

## ۲. قالب فایل سینک: `<stem>.lyricsync.json`

فایل باید **هم‌نام و کنارِ** `<stem>.rddraft.json` باشد (مثل `<stem>.story.txt`) و UTF-8 بدون BOM.

```json
{
  "syncSchemaVersion": 1,
  "songId": "selena-gomez-rare",
  "targetLanguage": "en",
  "draftSha256": "9f1c…e7",
  "generatedAt": "2026-12-07T10:00:00Z",
  "generator": "reedance-content-agent 4.x (lyricsync)",
  "alignment": {
    "matchedLines": 61,
    "draftLines": 64,
    "coverage": 0.953,
    "method": "order-preserving-fuzzy",
    "notes": "3 lines unmatched (spoken intro, repeated chorus tail)"
  },
  "lines": [
    { "lineId": "line-1",  "startMs": 1480, "endMs": 2960, "confidence": 0.98, "source": "provider-a" },
    { "lineId": "line-2",  "startMs": 3850, "endMs": 7430, "confidence": 0.91, "source": "provider-a" },
    { "lineId": "line-3",  "startMs": 9540, "endMs": 12080, "confidence": 0.74, "source": "provider-b" }
  ],
  "unmatched": [
    { "lineId": "line-4", "reason": "not-in-source" },
    { "lineId": "line-9", "reason": "ambiguous" }
  ]
}
```

قواعد فایل:

- `lines[]` **فقط** شامل سطرهایی است که تایم دارند؛ سطرِ بی‌تایم یا در `unmatched[]` می‌آید یا اصلاً نمی‌آید (نبودن = «سینک نشده»).
- `source` یک شناسهٔ کوتاه و **بدون نام تجاری در متنِ محصول** است (`provider-a`، `provider-b`، `provider-c`)؛ ایجنت محتوا اسم منبع واقعی را **فقط در گزارش داخلی** ثبت می‌کند، نه در فایلِ تحویلی و نه در UI.
- `draftSha256` = sha256 فایل `.rddraft.json` در همان لحظه. اگر جیسون بعداً عوض شود و این هش نخواند، استودیو باید فایل سینک را **نادیده بگیرد** (وگرنه تایم به متنِ دیگر می‌خورد).
- `startMs`/`endMs` عدد صحیح ≥ 0. `endMs` اختیاری است (اگر نباشد، ویندوز «تا شروع سطر بعد» می‌گیرد — همان قاعدهٔ `timing.ts`).
- `confidence` عدد ۰..۱ (اختیاری، پیش‌فرض ۰٫۵).

---

## ۳. تغییرهای پیشنهادی در استودیو (به ترتیب اولویت)

### ۳-۱. `shared/lyricsync.ts` (تازه) — فقط توابع خالص
- `parseLyricsSync(text): LyricsSyncFile` — پارس سخت‌گیرانه، رد BOM، خطای ساختاری با پیام روشن.
- `validateAgainstDraft(sync, draft): Issue[]` — این‌ها **error**: `lineId` ناشناخته، `songId` متفاوت، `targetLanguage` متفاوت، `startMs` منفی یا غیر عدد، `startMs` تکراری/غیرصعودی، `endMs ≤ startMs`. این‌ها **warning**: `draftSha256` نخواندن (بعداً کل فایل رد می‌شود)، `confidence < 0.6`، پوشش < ۵۰٪.
- `toMarks(sync, draft): LyricMarkCandidate[]` — `{lineId, startMs, endMs, source, confidence}` برای سطرهای موجود در پیش‌نویس.
- الگو: دقیقاً مثل `autoSync.ts`/`syncCarry.ts` (بدون Node/DOM، تست واحد در `tests/lyricsync.test.ts`).

### ۳-۲. `main/db.ts` — ستون‌های تازه با migration قابل برگشت
```sql
ALTER TABLE lyric_marks ADD COLUMN source TEXT;        -- 'manual' | 'imported' | 'whisper'
ALTER TABLE lyric_marks ADD COLUMN confidence REAL;    -- 0..1 یا NULL
ALTER TABLE lyric_marks ADD COLUMN reviewed INTEGER NOT NULL DEFAULT 0;
ALTER TABLE lyric_marks ADD COLUMN sync_ref TEXT;      -- sha فایل سینک/مدل، برای ردیابی
```
مهاجرت باید **بی‌خطر** باشد: ستون‌های نو با مقدار پیش‌فرض، بدون بازنویسی ردیف‌های موجود (تایم‌های فعلی `source='manual'` تلقی شوند).

### ۳-۳. `main/import.ts` — خواندن اختیاری فایل کنار
- بعد از `parseDraftFile`، اگر `<stem>.lyricsync.json` کنار فایل باشد: پارس + `validateAgainstDraft`؛ اگر `draftSha256` نخواند → **کل فایل رد** با warning (نه error) و import پیش‌نویس عادی ادامه یابد.
- مسیر تازه جدا از `findForbiddenKeys` است (چون فایل جداست)؛ **هیچ تغییری در قواعد سخت‌گیرانهٔ خود جیسون ندهید.**
- نتیجه در `ImportOutcome` بیاید: `{ lyricsSync: { applied: n, skipped: n, rejected?: reason } }`.

### ۳-۴. `main/projects.ts` — نوشتن در `lyric_marks` + سازگاری با جایگزینی
- تابع `applyImportedMarks(projectId, candidates)`:
  - فقط سطرهایی که **الان تایم دستی ندارند** (یا تایمشان `source='imported'` است) را پر کند؛ هرگز تایم `manual`/`whisper` را بی‌اجازه بازنویسی نکند (مگر با دکمهٔ «بازنویسی همه»).
  - `reviewed=0` و `confidence` را ذخیره کند.
- در `replaceDraftFile` و `planSyncCarry` (از `syncCarry.ts`): وقتی تایم منتقل می‌شود، **`source`/`confidence` هم منتقل شوند** — وگرنه تایمِ وارداتی بعد از replace برچسب «دستی» می‌گیرد.
- سطرهایی که در سینک بودند ولی در JSON نیستند: مثل بقیه در `parked_marks` پارک شوند (قاعدهٔ موجود، `text_key`).

### ۳-۵. `main/lesson.ts` — گیت انتشار
- انتشار را تغییر ندهید؛ فقط **گزارش** اضافه کنید: «X سطر از منبع وارداتی تایم دارد و هنوز بازبینی نشده».
- پیشنهاد (اختیاری): پرچم پروژه `reviewGate: "imported-unreviewed"` که در «بازبینی و خروجی» یک callout می‌دهد: «N سطر تایمِ وارداتیِ بازبینی‌نشده دارد».
- خروجی `lesson.json` **بدون تغییر**: همان `lyrics[].startMs/endMs`؛ منبع/اطمینان هرگز به `lesson.json` یا بسته نرود (اسکیمای `lesson.line` هم `additionalProperties: false` است).

### ۳-۶. UI: دو جا
1. **تایم‌لاین لیریک:** سطرِ `source='imported'` با نشانِ کوچک «وارداتی» و نشانِ اطمینان (مثل رنگ زردِ Whisper)؛ دکمهٔ «تأیید سطر» → `reviewed=1`؛ دکمهٔ «پاک کردن تایم‌های وارداتی» (فقط `source='imported'`).
2. **نمای کلی/گزارش:** کارت «سینک لیریک: N/M سطر (متوسط اطمینان ۰٫۸۳، ۱۲ سطر بازبینی‌نشده)» + لینک به سطرها. اگر فایل سینک نبود: «سینک وارد نشده — از تایم‌لاین دستی یا سینک خودکار استفاده کنید».

### ۳-۷. تست‌ها (حداقل)
- `tests/lyricsync.test.ts`: پارس، هش ناخواندن، `lineId` ناشناخته، ترتیب غیرصعودی، `endMs` کوچک‌تر از start، پوشش جزئی.
- یک تست integration: import پیش‌نویس + سینک → `lyric_marks` درست؛ replace همان JSON با یک سطر تازه → تایم‌ها منتقل و `source` حفظ شود.
- یک fixture واقعی در `contracts/fixtures/`: یک پیش‌نویس کوچک + `lyricsync.json` (با ۲ سطر بی‌تایم و یک `unmatched`) — الگوی `contracts/fixtures/android-0.1.7-sample.lesson.json`.

---

## ۴. گزینه‌هایی که بررسی و رد شدند

| گزینه | چرا رد شد |
|---|---|
| گذاشتن `startMs`/`endMs` داخل `lyrics[].` جیسون | `findForbiddenKeys` کلید را در **هر عمقی** رد می‌کند؛ `additionalProperties: false` هم هست. یعنی import می‌شکند. |
| کلید تازه مثل `lyricsSync` داخل جیسون | همان دو دلیل بالا + قاعدهٔ «ویندوز مالک زمان است» را نقض می‌کند. |
| یک نوع فایل تازه (`.rdtimed.json`) به‌جای کنارِ جیسون | نسخهٔ اسکیما و همهٔ ابزارهای محتوا باید دو برابر شوند؛ فایل کنارِ جیسون همان الگوی `<stem>.story.txt` را دارد و هزینهٔ صفر. |
| ذخیرهٔ تایم در `sources`/`credits` | `sources` و `credits` هر دو `additionalProperties: false` دارند (درس منتشرشده)؛ و تایم جای «اعتبار/منبع متن» نیست. |
| import خودکار به‌عنوان «تایمِ قطعی» | تایم منابع عمومی همیشه با فایل صوتیِ شما یکی نیست (نسخهٔ ریمیکس/کاور/ادیت). باید بازبینی‌شده و برچسب‌دار باشد. |
| خواندن آنلاین از منبع در زمان import | وابستگی شبکه در مسیر import، کندی، و ریسک حقوقی/تغییر API. محتوا فقط تایمِ خودش را می‌آورد. |

---

## ۵. نکتهٔ حقوقی که باید در UI و گزارش بماند

- تایم‌ها **دادهٔ واقعیت** (کی کدام کلمه خوانده می‌شود) هستند، ولی متن ترانه متعلق به ناشران است. بنابراین:
  - متن/ترجمه **فقط** از جیسونِ خودمان می‌آید؛ از منبع بیرونی حتی یک کلمه کپی نمی‌شود.
  - در گزارش داخلی محتوا، منبعِ هر تایم ثبت می‌شود؛ در فایل تحویلی فقط `provider-a/b/c`.
  - برای انتشار تجاری، مسیر مطمئن: **سینک از صدای لایسنس‌دارِ خودتان** (همان Whisper داخلی استودیو) یا توافق با ارائه‌دهنده.
- سطر `credits.lyrics` دست‌نخورده بماند؛ سینک چیزی به آن اضافه نمی‌کند.

---

## ۶. تعریفِ «انجام‌شده» (acceptance)

- [ ] `<stem>.lyricsync.json` معتبر، بدون هیچ تغییری در `.rddraft.json` وارد می‌شود و تایم‌ها در `lyric_marks` با `source='imported'` می‌نشینند.
- [ ] پیش‌نویسِ **بدون** فایل سینک دقیقاً مثل امروز import می‌شود (هیچ رگرسیونی، هیچ warning اضافه).
- [ ] فایل سینکِ خراب/کهنه (`draftSha256` نخواندن، `lineId` ناشناخته) کل import را نمی‌شکند: رد می‌شود، دلیلش در notification می‌آید، خروجی «بدون سینک» ادامه می‌یابد.
- [ ] «جایگزینی JSON» تایم‌های وارداتی را برای سطرهای هم‌متن حفظ می‌کند و `source`/`confidence` را هم می‌برد.
- [ ] هیچ `startMs`/`endMs`/`source` در `lesson.json` و بستهٔ نهایی اضافه نشده (اسکیما دست‌نخورده).
- [ ] تایم‌لاین می‌تواند سطرهای وارداتی را فیلتر/تأیید/پاک کند؛ سطر تأییدنشده در «بازبینی و خروجی» شمرده می‌شود.
- [ ] تست‌های `tests/lyricsync.test.ts` و integration سبز.

---

## ۷. کارهای بعدی (خارج از این دور)

- **import LRC خام** (فایل `.lrc` یا متن چسبانده) در تایم‌لاین — همان منطق `toMarks`, فقط با parser LRC؛ برای اپراتورها مفید است، برای ایجنت لازم نیست.
- **سینک کلمه‌به‌کلمه**: `lesson.line` فعلاً فقط `startMs/endMs` سطر را دارد. اگر روزی کلمه‌به‌کلمه لازم شد، آن یک نسخهٔ اسکیمای تازه می‌خواهد (`words[].startMs`) و خارج از دامنهٔ این راهنماست.
- **پیشنهاد خودکار Whisper برای سطرهای بی‌تایم:** بعد از import سینک، دکمهٔ «بقیه را با Whisper کامل کن» — همان `AutoSyncDialog` با `onlyUntimed: true`.

---

## ۸. جای فایل در ریپوی استودیو

پیشنهاد: `docs/prompts/STUDIO_LYRIC_SYNC_IMPORT_FA.md` (کنار بقیهٔ پرامپت‌های `docs/prompts/`)، و یک اشارهٔ کوتاه در `docs/USER_GUIDE.md` بخش تایم‌لاین. نسخهٔ انگلیسی اگر لازم شد: `docs/prompts/STUDIO_LYRIC_SYNC_IMPORT_EN.md`.
