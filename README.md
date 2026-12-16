# Codify

O‘zbekcha brifdan ishlaydigan mahsulotgacha olib boradigan [Agent Skill](https://agentskills.io/specification). Yangi UI uchun Codify avval uchta prototipni ko‘rsatadi. Siz yo‘nalishni tanlaysiz. Agent tanlangan variantni kichik bosqichlarda quradi va natijani test bilan ko‘rsatadi.

**Asosiy stek** — FastAPI modular monoliti, PostgreSQL va Next.js PWA. Zaruratga qarab Expo, o‘zbekcha ovoz va LLM integratsiyalari qo‘shiladi. Mavjud loyihada agent joriy stekni hisobga oladi.

## O‘rnatish

Loyiha papkasida [Skills CLI](https://github.com/vercel-labs/skills) orqali o‘rnating.

```sh
npx skills add xamidjonovk/codify --skill codify
```

[Codex](https://developers.openai.com/codex/skills/) uchun qo‘lda o‘rnatishda [skills/codify](skills/codify) papkasini butunligicha loyiha ichidagi `.agents/skills/codify/` manziliga nusxalang. Agentda skill ro‘yxatini yangilang. Resurslar kerak bo‘lganda o‘qiladi.

## Birinchi loyiha

```text
$codify O‘quv markazi uchun administrator panelini yarat.
Asosiy vazifa — telefon orqali kelgan o‘quvchini bo‘sh guruhga yozish.
Ikki administrator oxirgi joyni bir vaqtda band qila olmasin.
Telefon va kompyuterda ishlasin. Server 2 vCPU, 4 GB RAM.
```

Birinchi javobda bir xil ma’lumot bilan A, B, C variantlarini, tavsiya va tanlov savolini kuting. Keyingi xabarda qaroringizni yozing.

```text
B variantini tasdiqlayman. Mobil ekranda guruh tanlovi birinchi bo‘lsin.
Qabul mezonlarini bajar va parallel yozuv testini ko‘rsat.
```

## Mavjud loyihada

| Vazifa | Agentning birinchi qadami | Yakuniy dalil |
| --- | --- | --- |
| Yangi UX | Uchta ko‘rinadigan prototip, tanlovni kutish | Tasdiqlangan oqim va brauzer sinovi |
| API yoki kichik xato | Kontrakt yoki xatoni qaytaruvchi test | Patch va regressiya testi |
| Ovozli AI | Alifbo, audio va ruxsat chegarasi | Talaffuz, kechikish va suhbatni bo‘lish testi |
| Tezlik | Bir xil sharoitda boshlang‘ich o‘lchov | Avvalgi va yangi natija, xarajat |

## Kontekst va sifat

[SKILL.md](skills/codify/SKILL.md) agentga yo‘nalish beradi. [O‘nta modul](skills/codify/references) ichidan joriy vazifaga moslari ochiladi. Tashqi dizayn skill’lari va vositalar zarur bosqichda alohida tekshiriladi. Mahsulot API kalitlari skillni o‘rnatish uchun kerak emas.

Token samaradorligini o‘z loyihangizda [qabul qilingan vazifa narxi](skills/codify/references/context.md) bilan o‘lchang. Kontekst fayllari bo‘yicha tajribalarda natijalar farq qilgan. [124 pull request tahlili](https://arxiv.org/abs/2601.20404) va [AGENTS.md baholashi](https://arxiv.org/abs/2602.11988).
