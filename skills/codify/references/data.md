# FastAPI va PostgreSQL

**I/O.** [FastAPI](https://fastapi.tiangolo.com/async/) event loop’ida bloklovchi ishni aniqlab, sinxron I/O’ni cheklangan thread pool’ga, og‘ir hisoblashni worker’ga chiqar. Tashqi klientlarni lifespan orqali boshqar. Har mustaqil task uchun alohida [AsyncSession](https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html) ishlat. Deadline, cancellation va graceful shutdown paytida resurslarni bo‘shat.

**Ma’lumot yaxlitligi.** PostgreSQL asosiy manba bo‘lsin. PK, FK, UNIQUE, NOT NULL va CHECK bilan qoidalarni mustahkamla. Pulga aniq birlik va valyuta, vaqtga aniq zona belgilab, mahalliy sana chegaralarini test qil. Tenantli jadvallarda bog‘lanish ham tenantni tekshirsin. [RLS](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) ishlatilsa, servis roli va qayta ishlatilgan ulanishda ikki tenantni navbatlab sinab ko‘r.

**Parallel yozuv.** Qoldiq, bron va balans uchun atomik shartli yozuv, constraint yoki mos lock tanla. Idempotency kalitini foydalanuvchi, operatsiya va so‘rov mazmuniga bog‘la. Takrorida oldingi natijani qaytar, boshqa mazmundagi kalitni rad et. DB tranzaksiyasini tashqi chaqiruvdan oldin yakunla. Kafolatli hodisada transactional outbox va takroriy yetkazishga chidamli consumer ishlat. Tashqi natija noaniq bo‘lsa holatni avval tekshir.

**Sig‘im.** Barcha jarayonlar uchun replika × worker × (pool_size + max_overflow) qiymatlarini jamla. Deploy vaqtida eski va yangi nusxalar, fon ishlari, migration, admin va rezervni [ulanish limitiga](https://www.postgresql.org/docs/current/runtime-config-connection.html) sig‘dir. Pooler bo‘lsa klient va server limitlarini alohida hisobla. Pool kutishi, statement_timeout va lock_timeout’ni operatsiya muddatiga sig‘dir.

**So‘rovlar.** [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) ichidan tegishli qoidani tanla. Sekin so‘rovni pg_stat_statements va staging’da EXPLAIN (ANALYZE, BUFFERS) bilan o‘lcha. N+1, noto‘g‘ri indeks, katta javob va lock kutishini tekshir. Indeksning yozish xarajatini hisobga ol. Cursor tartibida noyob yakuniy kalit bo‘lsin.

**Migratsiya.** Yangi sxemani avval eski klient bilan mos qo‘sh. Ma’lumotni bo‘laklab, qayta boshlash mumkin bo‘lgan tarzda ko‘chir. Tekshiruvdan so‘ng o‘qishni yangila. Eski ustunni faqat avvalgi versiya undan foydalanishni tugatgach chiqar. Zaxira va [PITR](https://www.postgresql.org/docs/current/continuous-archiving.html) orqali alohida muhitda tiklab, yo‘qolishi mumkin bo‘lgan vaqt oralig‘i (RPO) hamda tiklash muddati (RTO)ni tekshir.
