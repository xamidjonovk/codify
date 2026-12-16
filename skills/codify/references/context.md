# Agent konteksti va token budjeti

**Doimiy qoidalar.** Mavjud [AGENTS.md](https://developers.openai.com/codex/guides/agents-md/) yoki muhitdagi teng faylda faqat repoga xos buyruqlar, yashirin bog‘liqliklar va buzilmas shartlarni saqla. Bir xil ko‘rsatmani bir necha konfiguratsiyaga nusxalama. [Agent Skills](https://agentskills.io/specification) usulida vazifa boshlanganda mos bo‘limni och.

**Qidiruv.** Avval o‘zgargan fayllar, kirish nuqtasi, tegishli funksiya, chaqiruvchi va testni top. rg yoki til serveri bilan aniq diapazonni o‘qi. Katta log va generatsiya qilingan fayllarni kontekstga to‘liq kiritma. Mavjud generator orqali API tiplarini yangila. Kutubxona bo‘yicha faqat o‘rnatilgan versiyaga mos manbani tekshir. Zarur bo‘lsa [Context7](https://github.com/upstash/context7) orqali ochiq API nomi va qisqa savol yubor.

**Natijani qisqartirish.** Takroriy CLI chiqishi katta bo‘lsa [RTK](https://github.com/rtk-ai/rtk) yoki vositaning qisqa rejimini sinab ko‘r. Exit code, yiqilgan test nomi va birinchi sababni saqla. Natija tushunarsiz yoki muhim bo‘lsa asl logni tekshir. Global hook o‘rnatishni odatiy qadamga aylantirma.

**Model tanlovi.** Qidiruv va formatlashni avval lokal vositalar bajarsin. Model tanlash imkoniyati bo‘lsa, oddiy tasnif va ajratish uchun arzonroq sinovdan o‘tgan modelni, murakkab qaror va sabab tahlili uchun kuchli modelni ishlat. Bir xil ishni bir nechta agentga takrorlatma. [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching/) mavjud bo‘lsa, barqaror qismni boshida, o‘zgaruvchi vazifani oxirida saqla. Cache samaradorligini telemetriyadan ol.

**Uzoq ish.** [Kontekstni boshqarish](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) uchun bosqich oxirida qisqa qayd qoldir. Unda tasdiqlangan qaror, o‘zgargan yo‘llar, oxirgi test, ochiq muammo va keyingi qadam bo‘lsin. Davom etishda qaydni joriy diff bilan solishtir.

**Tejamkorlikni tekshir.** Bir xil boshlang‘ich commit, model, testlar va o‘xshash vazifalarda oddiy hamda ixcham rejimni solishtir. Agentning input, cached input, output, qayta urinishlar, vaqt va to‘lovini mahsulot AI xarajatidan alohida hisobla. O‘tgan vazifa narxi = barcha urinishlar xarajati / qabul qilingan vazifalar soni. Hech biri o‘tmasa natija muvaffaqiyatsiz. Sifat pasaysa tejash usulini qayta ko‘r.
