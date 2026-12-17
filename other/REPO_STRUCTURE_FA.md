# ساختار مخزن Reedance

مخزن عمداً سه پوشهٔ اصلی دارد:

- `reedance/` — همهٔ محتوای آهنگ‌ها. هر آهنگ در پوشهٔ خودش است؛ فایل متن ترانه و فایل درس JSON (اگر آماده باشد) کنار هم‌اند. فایل story مرتبط نیز در همان پوشه قرار می‌گیرد؛ `latest.json` و پوشه‌های `manifests/` نگه‌داری نمی‌شوند.
- `reeview/` — محتوای فیلم‌ها؛ فایل زیرنویس و JSON هر فیلم کنار هم در پوشهٔ همان فیلم‌اند.
- `other/` — راهنماها، گزارش‌ها، اسکریپت‌ها، داده‌های کمکی و فایل‌های توسعه‌ای که محتوای مستقیم آهنگ/فیلم نیستند.

## نمونه‌ها

```text
reedance/en/01/Kill Em With Kindness/
  Kill Em With Kindness.txt
  Kill Em With Kindness.rddraft.json
  Kill Em With Kindness.story.txt

reeview/Iyanu The War of Twin Princes/
  Iyanu The War of Twin Princes.srt
  Iyanu The War of Twin Princes.reeview.json
```

برای آهنگ‌هایی که هنوز JSON درس ندارند فقط فایل ترانه در پوشهٔ همان آهنگ قرار دارد. پوشهٔ جداگانه‌ای برای JSONها، متن ترانه‌ها یا زیرنویس‌ها نسازید.

راهنمای جامع ایجنت محتوا در ریشهٔ مخزن و کنار سه پوشه قرار دارد: `CONTENT_AGENT_GUIDE_FA.md`.
