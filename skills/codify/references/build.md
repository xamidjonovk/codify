# Kichik bosqichlarda ishlaydigan mahsulot

**Ish rejimi.** Mavjud loyihada joriy xulqni qayta ko‘rsat, kod uslubi va ishlayotgan kontraktni saqla. Yangi loyihada eng xavfli taxminni kichik tajriba bilan tekshir. Sof API uchun avval misol so‘rov, javob, xato va ruxsat chegaralarini belgilab ol. Kichik bug uchun uni qayta ko‘rsatuvchi testdan boshla.

**Qabul mezoni.** Katta funksiyani [GitHub Spec Kit](https://github.com/github/spec-kit) tamoyili bilan talab, reja va mustaqil tekshiriladigan ishlarga ajrat. Har bir ishda shart, amal, kutilgan natija va salbiy ssenariy bo‘lsin. Masalan, bitta bo‘sh joyga ikki administrator bir vaqtda yozsa, faqat bitta yozuv tasdiqlanadi, ikkinchisi tushunarli javob oladi. Ikkala foydalanuvchi ham to‘g‘ri qoldiqni ko‘radi.

**Arxitektura.** FastAPI modular monolit qur. Modullarni biznes imkoniyatlari bo‘yicha tashkil qil. Domen qoidalari va use case’lar HTTP, ORM va AI provayderidan mustaqil bo‘lsin. Modullar ochiq kontrakt orqali ishlasin va o‘z yozuvlariga egalik qilsin. Abstraksiyani real o‘zgarish yoki test ehtiyoji asosida kirit. FastAPI, PostgreSQL va Next.js bilan boshla. Redis, broker, alohida servis va GPU’ni o‘lchangan ehtiyoj, nosozlik oqibati va oylik narx orqali asosla.

**Har bir o‘zgarish.** Mavjud kutubxona va komponentlarni tekshir. Aniq nom, kichik funksiya, chegarada validatsiya va aniq xato turini ishlat. Keraksiz abstraksiya, katta formatlash va aloqasiz refaktorni chetga chiqar. O‘zgargan xulq uchun testni avval eski holatda, so‘ng tuzatishdan keyin sinab ko‘r. Tekshiruvni susaytirib natijani yashirma.

**Davom ettirish.** [Bitta oqimni yakunlash](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) uchun real kirish nuqtasidan saqlash va qayta yuklashgacha sinab ko‘r. Diffni begona o‘zgarishlar, eski klient, parallel so‘rov va xato yo‘li bo‘yicha qayta o‘qi. Takroriy xatoda [systematic-debugging](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging) bilan muammoni kichraytir, taxminni ajratib tekshir, so‘ng patch qil.
