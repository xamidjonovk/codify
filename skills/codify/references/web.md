# Next.js va PWA

**Kontrakt.** Next.js App Router + TypeScript asosiy web platforma bo‘lsin. Server Components’ni o‘qish va render uchun, Client Components’ni interaktiv qismlar uchun ishlat. Mikrofon, audio va STT runtime’ini ehtiyojga qarab yukla. OpenAPI’dan frontend tiplari va API kontraktini ol. Biznes qoidalari va authorization FastAPI’da markazlashsin. Server Actions va route handler’larda sessiya va kirishni tekshir. Klientga faqat UI uchun kerakli maydonlarni uzat. Xatoda barqaror kod, tushunarli xabar va request ID qaytar.

**Tezlik.** [vercel-react-best-practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) va [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist) bo‘yicha mustaqil so‘rovlarni parallel boshlash, sahifa bo‘yicha code splitting, next/image va next/font’ni tekshir. Birinchi ekranga zarur resursni ustuvor yukla. Eskirgan so‘rovni bekor qil yoki javobini tashla. Katta ro‘yxatni o‘lchab virtualizatsiya qil. Route bo‘yicha JS hajmi va render muddatini oldingi versiya bilan solishtir.

**Cache.** Ommaviy kontentda tegishli til, parametr va versiyani cache kalitiga kirit. Yozuvdan so‘ng eski qiymatlarni yangila. Shaxsiy API, audio va suhbatni umumiy cache hamda service worker saqlashidan chiqar. Logout va shu qurilmada boshqa hisobga kirishni sinab ko‘r.

**PWA.** [Next.js PWA](https://nextjs.org/docs/app/guides/progressive-web-apps) uchun HTTPS, manifest, ikonlar va versiyalangan service worker tayyorla. Lokal modelda checksum, hajm limiti va eski versiyani tozalashni ko‘zda tut. Yangilashni faol suhbat tugaguncha kechiktir. Offline rejimda ishlaydigan imkoniyatni ko‘rsat. Navbatdagi yozuvlarni faqat idempotent va konflikt qoidasi aniq bo‘lsa qayta yubor.

**Natija.** iOS va Android’da brauzer va o‘rnatilgan PWA’ni, kuchsiz qurilma va sekin tarmoqni sinab ko‘r. [Core Web Vitals](https://web.dev/articles/vitals) uchun real trafikda mobil va desktopni ajratib p75 ni kuzat. Dastlabki maqsadlar LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Laboratoriya o‘lchovini alohida belgilab qo‘y.
