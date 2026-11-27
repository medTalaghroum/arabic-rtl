# arabic-rtl

إضافة لـ Claude Code تعرض أسطر المحادثة التي فيها نص عربي من اليمين لليسار، حتى لو بدأ السطر بكلمة إنجليزية أو رقم.

A Claude Code mod that draws chat lines containing Arabic right-to-left, even when they start with an English word or a number.

## ماذا تفعل

- تضيف علامات اتجاه غير مرئية لكل سطر فيه حروف عربية، في رسائلك وفي ردود Claude.
- تُبقي تنسيق Markdown كما هو: القوائم والعناوين والاقتباسات، ولا تلمس كتل الكود.
- في الجداول تعالج كل خلية فيها نص عربي على حدة.
- تغيّر طريقة العرض فقط، ولا تغيّر النص المحفوظ.
- تعمل في تطبيق Claude Desktop وفي VS Code، ولا تعمل في الطرفية.

## التثبيت

في جلسة Claude Code داخل الطرفية، اكتب:

```
/plugin install arabic-rtl --marketplace medTalaghroum/arabic-rtl
```

اكتب `y` لإضافة الـ marketplace، ثم اختر نطاق التثبيت.

أو من سطر الأوامر:

```
claude plugin install arabic-rtl --marketplace medTalaghroum/arabic-rtl
```
