/* ==========================================================================
   Samo Medical 24/7 — Interactive Application Logic
   Implements:
   - Instant Uzbek (uz) / Russian (ru) bilingual localization
   - Department & Doctor category filtering
   - Native <dialog> booking modal + Safari closedby="any" light-dismiss fallback
   - Modern Web Guidance accessible form validation (:user-invalid + ARIA sync)
   - Compositor-friendly scroll reveal respecting prefers-reduced-motion
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Bilingual Translations (Uzbek Default + Russian)
     ------------------------------------------------------------------------ */
  const i18n = {
    uz: {
      skip: "Asosiy kontentga o'tish",
      top_address: "Toshkent, Yangihayot tumani, Shokirariq ko'chasi, 180A · 4-metro bekati yonida",
      top_hours: "24/7 Tunu-kun ishlaydi",
      brand_sub: "Ko'p tarmoqli klinika · 24/7",
      nav_services: "Bo'limlar va narxlar",
      nav_checkup: "Check-up",
      nav_doctors: "Shifokorlar",
      nav_reviews: "Fikrlar",
      nav_faq: "Savol-javob",
      nav_contact: "Manzil",
      btn_book: "Qabulga yozilish",
      hero_status: "24/7 Ochiq · Tunu-kun navbatchi pediatr va LOR",
      hero_title: 'Oilangiz va farzandingiz salomatligi — <span class="accent-crimson">24/7</span> ishonchli qo\'llarda',
      hero_subtitle: "Samo Medical — Yangihayot (Sergeli) tumanidagi zamonaviy ko'p tarmoqli tibbiyot markazi. 20+ tor doiradagi shifokorlar, aniq UZI va laboratoriya tahlillari, uyga tahlil chaqirish hamda 1-qavatda dorixona xizmati.",
      hero_cta_book: "Onlayn qabulga yozilish",
      proof_rating: "Google Maps (24) & Med24.uz",
      proof_doctors: "Tajribali tor mutaxassislar",
      proof_insta: "Instagram @samo.medical",
      float_night_title: "Tungi qabul mavjud",
      float_night_desc: "Pediatr · LOR · Rentgen 24 soat",
      float_loc_title: "4-metro bekati yonida",
      float_loc_desc: "Yangihayot · 1-qavatda Dorixona",
      p1_title: "24/7 Tunu-kun xizmat",
      p1_desc: "Kechasi ham navbatchi pediatr (18:30–08:00), LOR (18:00–06:00) va rentgen ishlaydi.",
      p2_title: "Uyga laboratoriya",
      p2_desc: "Uydan chiqmasdan qon, biokimyo, gormon va PZR tahlillarini topshirish imkoniyati.",
      p3_title: "Aniq diagnostika",
      p3_desc: "2D/3D/4D UZI, NSG, EXO-KG + Doppler, EKG, EEG, Xolter va videoendoskopiya.",
      p4_title: "Klinikada Dorixona",
      p4_desc: "Shifokor buyurgan dori vositalarini 1-qavatdagi dorixonadan darhol xarid qilish mumkin.",
      srv_eyebrow: "Yo'nalishlar va narxlar",
      srv_title: "Bolalar va kattalar uchun barcha tibbiy bo'limlar",
      srv_desc: "Shaffof boshlang'ich narxlar bilan tanishing va kerakli mutaxassis qabuliga bir necha soniyada yoziling.",
      srv_cta_all: "Tezkor qabulga yozilish",
      flt_all: "Barchasi",
      flt_ped: "Pediatriya va LOR",
      flt_spec: "Tor mutaxassislar",
      flt_diag: "Diagnostika va UZI",
      flt_lab: "Laboratoriya va muolaja",
      s1_title: "Pediatriya va Bolalar ko'rigi",
      s1_desc: "Chaqaloqlar va bolalar salomatligi nazorati, tungi navbatchi pediatr (18:30–08:00), shamollash va allergiya davosi.",
      s2_title: "LOR (Otolaringologiya)",
      s2_desc: "Tomoq, burun va quloq kasalliklari davosi, tomoq yuvish (40 000 so'm), tungi LOR qabuli (18:00–06:00).",
      s3_title: "Pulmonologiya va Kardiologiya",
      s3_desc: "Bronxit, astma, yurak-qon tomir kasalliklari tashxisi, EKG, Xolter va EXO-KG Doppler tekshiruvi.",
      s4_title: "Ginekologiya va Endokrinologiya",
      s4_desc: "Homiladorlik nazorati, kolposkopiya, gisteroskopiya, gormonal buzilishlar va qalqonsimon bez davosi.",
      s5_title: "Nevrologiya, Ortopediya, Urologiya",
      s5_desc: "Nevropatolog, ignaterapiya, travmatolog-ortoped, xirurg, urolog, stomatolog, dermatolog va gepatolog qabullari.",
      s6_title: "UZI, NSG va Homila Doppleri",
      s6_desc: "Bo'g'imlar (70 000), qalqonsimon bez (100 000), neyrosonografiya (120 000), qorin bo'shlig'i (180 000), 3D homila UZI (320 000).",
      s7_title: "EKG, EEG, EXO-KG va Rentgen",
      s7_desc: "EKG (80 000), 2 proyeksiyali Rentgen (130 000), EEG 30/60 daq (150 000 / 250 000), EXO-KG + Doppler (180 000).",
      s8_title: "Laboratoriya va Fizioterapiya",
      s8_desc: "Umumiy qon tahlili (60 000), koagulogramma (130 000), TORCH, PZR, ingalyatsiya va tubus-kvarts (30 000), massaj va ignaterapiya.",
      price_from: "Boshlang'ich narx",
      p_30: "30 000 so'm",
      p_50: "50 000 so'm",
      p_70: "70 000 so'm",
      p_80: "80 000 so'm",
      p_150: "150 000 so'm",
      p_200: "200 000 so'm",
      p_300: "300 000 so'm",
      tag_top: "Oliy toifa",
      tag_multi: "Ko'p tarmoqli",
      tag_home: "Uyga chaqiruv",
      tag_phd: "PhD · Oliy toifa",
      tag_xray: "Rentgen 24/7",
      opt_ped: "Pediatriya (24/7)",
      opt_lor: "LOR (Otolaringologiya · 24/7)",
      opt_cardio: "Pulmonologiya / Kardiologiya",
      opt_gyn: "Ginekologiya / Endokrinologiya",
      opt_neuro: "Nevrologiya / Ortopediya / Urologiya",
      opt_inf: "Infeksionist / Gepatolog",
      opt_diag: "UZI / EKG / EEG / Rentgen",
      opt_xray: "EKG / EEG / Rentgen 24/7",
      opt_lab: "Laboratoriya / Uyga chaqiruv",
      opt_chk: "Check-Up paketi",
      btn_short_book: "Yozilish",
      chk_eyebrow: "Kompleks tekshiruvlar",
      chk_title: "Samo Medical asosiy Check-Up paketlari",
      chk_desc: "Kasallikni erta aniqlash va oldini olish uchun shifokorlarimiz tomonidan tuzilgan kompleks dasturlar — bir kunda barcha asosiy ko'riklar.",
      c1_badge: "Bolalar uchun",
      c1_title: "Bolalar Check-Up",
      c1_lead: "Farzandingiz o'sishi, immuniteti va ichki a'zolari to'liq nazorati.",
      c1_i1: "Pediatr va LOR mutaxassis ko'rigi",
      c1_i2: "Umumiy qon tahlili va vitaminlar",
      c1_i3: "Neyrosonografiya (NSG) yoki Qorin bo'shlig'i UZI",
      c1_i4: "Individual profilaktika va tavsiyalar",
      c2_badge: "Eng ommabop",
      c2_title: "Asosiy Check-Up",
      c2_lead: "@samo.medical sahifasida eng ko'p so'raladigan kattalar uchun to'liq tekshiruv.",
      c2_i1: "Terapevt va Kardiolog konsultatsiyasi",
      c2_i2: "EKG va Yurak EXO-KG + Doppler tekshiruvi",
      c2_i3: "Qorin bo'shlig'i va qalqonsimon bez UZI",
      c2_i4: "Umumiy qon, biokimyo va koagulogramma",
      c3_badge: "Ayollar salomatligi",
      c3_title: "Ayollar va Gormonal Check-Up",
      c3_lead: "Oliy toifali PhD ginekolog va endokrinolog nazoratida keng qamrovli ko'rik.",
      c3_i1: "Ginekolog (PhD) va Endokrinolog qabuli",
      c3_i2: "Kichik chanoq UZI va videokolposkopiya",
      c3_i3: "Asosiy gormonlar, TORCH va onkomarkerlar",
      c3_i4: "Homiladorlikka tayyorgarlik rejasi",
      btn_choose_pkg: "Paketni tanlash",
      fac1_badge: "Zamonaviy uskunalar",
      fac1_title: "2D/3D/4D UZI va aniq laboratoriya",
      fac1_desc: "Klinikada barcha tekshiruvlar bir joyda o'tkaziladi — natijalar qisqa muddatda tayyor bo'ladi.",
      fac2_badge: "Tunu-kun 24/7",
      fac2_title: "Kechasi ham shoshilinch qabul",
      fac2_desc: "Farzandingiz harorati ko'tarilganda yoki quloq-tomoq og'rig'ida tuni bilan navbatchi shifokorlar kutib oladi.",
      doc_eyebrow: "Klinika jamoasi",
      doc_title: "Tajribali shifokorlarimiz",
      doc_desc: "Oliy toifali, fan nomzodi (PhD) va ko'p yillik amaliy tajribaga ega mutaxassislar xizmatingizda.",
      dflt_all: "Barcha shifokorlar",
      dflt_ped: "Pediatrlar",
      dflt_lor: "LOR",
      dflt_cardio: "Pulmonolog / Kardiolog",
      dflt_other: "Ginekolog / Nevrolog / Boshqa",
      doc1_role: "Pediatr · Dermatolog · Terapevt",
      doc2_role: "Pediatr",
      doc3_role: "LOR (Otolaringolog)",
      doc4_role: "LOR · Oliy toifali shifokor",
      doc5_role: "Pulmonolog · Kardiolog",
      doc6_role: "Ginekolog · PhD",
      doc7_role: "Infeksionist · Gepatolog · Parazitolog",
      doc8_role: "Nevropatolog · Ignaterapevt",
      exp_9: "9 yil tajriba",
      exp_11: "11 yil tajriba",
      exp_13: "13 yil tajriba",
      exp_15: "15 yil tajriba",
      exp_29: "29 yil tajriba",
      shift_247: "24/7 Navbatchi",
      cat_both: "Bolalar va kattalar",
      rev_eyebrow: "Bemorlar ishonchi va Instagram",
      rev_title: "Bemorlarimiz fikrlari va @samo.medical sahifasi",
      rev_gmaps: "Google Maps · 24 sharh",
      rev_med24: "Med24.uz · Tasdiqlangan",
      rev1_text: '"Menga ushbu klinika shifokorlari juda yoqdi. LOR shifokori ikki kun ichida tomoq og\'rig\'ini davoladi. Pulmonolog esa juda tajribali mutaxassis ekan — hammasini yaxshi tushuntirib, o\'g\'limga to\'g\'ri dorilar yozib berdi va o\'g\'lim tezda tuzaldi. Rahmat!"',
      rev2_text: '"Kechasi bolamning harorati ko\'tarilib qolganda 24/7 ishlashi juda qo\'l keldi. Navbatchi pediatr darhol ko\'rikdan o\'tkazib, 1-qavatdagi dorixonadan kerakli dorilarni olib berishimizga yordam berdi. Yangihayot metrosiga yaqinligi ham qulay."',
      rev2_author: "Yangihayot tumani bemori",
      quality_note: "Sifat nazorati: Biz har bir bemor fikrini qadrlaymiz. Xizmat sifati yoki qabul bo'yicha taklif va e'tirozlaringiz bo'lsa, bevosita Call-markaz (+998 91 003 09 90) orqali bog'laning — har bir murojaat rahbariyat tomonidan ko'rib chiqiladi.",
      insta_stats: "13 600+ obunachi · 388 post · Samo Medical 24/7",
      savol_1: "Bolalar tez-tez kasal bo'lmasligi uchun nima qilish kerak?",
      savol_2: "Quloq shang'illashi sabablari va LOR maslahati",
      savol_3: "Samo Medical asosiy Check-up paketi va aksiyalar",
      btn_insta: "Instagramga o'tish",
      btn_tg: "Telegram kanal",
      faq_eyebrow: "Ko'p beriladigan savollar",
      faq_title: "Qabul va xizmatlar bo'yicha savol-javoblar",
      faq1_q: "Klinika haqiqatan ham 24/7 tunu-kun ishlaydimi?",
      faq1_a: "Ha, Samo Medical 24/7 rejimida ishlaydi. Kunduzgi qabullardan tashqari tungi smenada ham navbatchi pediatr (18:30–08:00), LOR shifokori (18:00–06:00) hamda 24 soatlik rentgen xizmati faoliyat ko'rsatadi. Bayram kunlari jadvalni +998 91 003 09 90 orqali aniqlashtirishingiz mumkin.",
      faq2_q: "Oldindan yozilmasdan ham kelsam bo'ladimi?",
      faq2_a: "Shoshilinch holatlarda navbatchi pediatr va LOR qabuliga oldindan yozilmasdan kelishingiz mumkin. Tor doiradagi mutaxassislar (PhD ginekolog, endokrinolog, pulmonolog, UZI) uchun navbat kutmaslik maqsadida onlayn yoki telefon orqali oldindan yozilishni tavsiya qilamiz.",
      faq3_q: "Uyga laboratoriya (qon tahlili) chaqirish xizmati bormi?",
      faq3_a: "Ha, hamshira uyga borib barcha asosiy laboratoriya tahlillarini (umumiy qon, biokimyo, gormonlar, TORCH, PZR) olishi mumkin. Buyurtma uchun +998 91 003 09 90 raqamiga qo'ng'iroq qiling yoki sayt orqali ariza qoldiring.",
      faq4_q: "Klinikaga metro orqali qanday boriladi?",
      faq4_a: "Klinikamiz Toshkent shahri, Yangihayot (Sergeli) tumani, Shokirariq ko'chasi 180A (80-uy) manzilida, Yangihayot (4-bekat) metro bekati yonida joylashgan. Google Maps Plus kodi: 6675+597.",
      faq5_q: "To'lov turlari va 1-qavatdagi dorixona haqida ma'lumot bering",
      faq5_a: "To'lovlarni naqd pul, Uzcard, Humo plastik kartalari va mobil ilovalar orqali amalga oshirishingiz mumkin. Klinikaning 1-qavatida dorixona (DORIXONA) mavjud bo'lib, ko'rikdan so'ng kerakli dorilarni shu yerning o'zidan olish qulay.",
      cnt_eyebrow: "Manzil va aloqa",
      cnt_title: "Bizni qanday topishingiz mumkin?",
      cnt_addr_label: "Manzil",
      cnt_addr_val: "Toshkent sh., Yangihayot tumani, Shokirariq ko'chasi, 180A (80-uy, 100084)",
      cnt_addr_landmark: "Mo'ljal: Yangihayot (4-bekat) metro bekati yonida · Google Plus: 6675+597",
      cnt_phone_label: "Aloqa markazi (24/7)",
      cnt_phone_alt: "Qo'shimcha raqam:",
      cnt_hours_label: "Ish vaqti",
      cnt_hours_val: "Har kuni, 24 soat (Tunu-kun · 24/7)",
      cnt_hours_sub: "Bayram kunlari ish vaqti o'zgarishi mumkin — qo'ng'iroq qilib aniqlashtiring",
      btn_gmaps: "Google Maps yo'nalish",
      btn_ymaps: "Yandex Maps",
      form_inline_title: "Qayta qo'ng'iroq buyurtma qiling",
      form_inline_desc: "Raqamingizni qoldiring — administratorimiz 5–10 daqiqa ichida bog'lanib, qulay vaqtni tasdiqlaydi.",
      lbl_name: "Ismingiz",
      hint_name: "Masalan: Dilnoza Karimova",
      err_name: "Iltimos, ismingizni kamida 2 ta harf bilan kiriting.",
      lbl_phone: "Telefon raqamingiz",
      hint_phone: "Format: +998 90 123 45 67",
      err_phone: "Telefon raqamini to'g'ri kiriting (masalan: +998 90 123 45 67).",
      lbl_dept: "Kerakli bo'lim",
      lbl_doctor: "Shifokor (ixtiyoriy)",
      lbl_time: "Qachon kelmoqchisiz?",
      time_now: "Hozir (24/7)",
      time_today: "Bugun",
      time_tomorrow: "Ertaga",
      btn_submit_callback: "Ariza yuborish",
      footer_desc: "Ko'p tarmoqli va pediatriya tibbiyot markazi. 2023-yildan beri Yangihayot (Sergeli) aholisi xizmatida — tunu-kun 24/7.",
      ftr_nav: "Bo'limlar",
      ftr_social: "Ijtimoiy tarmoqlar",
      ftr_contacts: "Aloqa",
      ftr_addr: "Shokirariq 180A, Yangihayot",
      ftr_rights: "Demo landing page.",
      ftr_disclaimer: "Narxlar va jadval ma'lumotnomaviy xarakterga ega — qo'ng'iroq orqali aniqlashtiring.",
      mob_call: "Qo'ng'iroq 24/7",
      dlg_title: "Onlayn qabulga yozilish",
      dlg_sub: "Samo Medical 24/7 · Tezkor tasdiqlash",
      btn_confirm_booking: "Qabulni tasdiqlash",
      success_title: "Arizangiz qabul qilindi!",
      success_body: "Buyurtma raqami #{code}. Administratorimiz tez orada {phone} raqamiga bog'lanadi."
    },
    ru: {
      skip: "Перейти к основному содержанию",
      top_address: "Ташкент, Янгихаётский район, ул. Шокирарык, 180А · рядом с метро 4-бекат",
      top_hours: "Работаем круглосуточно 24/7",
      brand_sub: "Многопрофильная клиника · 24/7",
      nav_services: "Отделения и цены",
      nav_checkup: "Check-up",
      nav_doctors: "Врачи",
      nav_reviews: "Отзывы",
      nav_faq: "Вопросы",
      nav_contact: "Адрес",
      btn_book: "Записаться",
      hero_status: "Открыто 24/7 · Ночной дежурный педиатр и ЛОР",
      hero_title: 'Здоровье вашей семьи и детей — в надёжных руках <span class="accent-crimson">24/7</span>',
      hero_subtitle: "Samo Medical — современный многопрофильный медицинский центр в Янгихаётском (Сергелийском) районе Ташкента. Более 20 врачей, точное УЗИ и лаборатория, выезд лаборатории на дом и аптека на 1-м этаже.",
      hero_cta_book: "Записаться онлайн",
      proof_rating: "Google Карты (24) и Med24.uz",
      proof_doctors: "Опытных узких специалистов",
      proof_insta: "Instagram @samo.medical",
      float_night_title: "Ночной приём 24/7",
      float_night_desc: "Педиатр · ЛОР · Рентген круглосуточно",
      float_loc_title: "У метро Янгихаёт (4-бекат)",
      float_loc_desc: "Аптека на 1-м этаже клиники",
      p1_title: "Круглосуточно 24/7",
      p1_desc: "Ночью ведут приём дежурный педиатр (18:30–08:00), ЛОР (18:00–06:00) и рентген.",
      p2_title: "Лаборатория на дом",
      p2_desc: "Забор крови, биохимия, гормоны и ПЦР-анализы без выезда из дома.",
      p3_title: "Точная диагностика",
      p3_desc: "УЗИ 2D/3D/4D, НСГ, ЭхоКГ + допплер, ЭКГ, ЭЭГ, Холтер и видеоэндоскопия.",
      p4_title: "Аптека в здании",
      p4_desc: "Назначенные врачом препараты можно сразу приобрести в аптеке на 1-м этаже.",
      srv_eyebrow: "Направления и прайс",
      srv_title: "Медицинские отделения для детей и взрослых",
      srv_desc: "Прозрачные стартовые цены и быстрая онлайн-запись к нужному специалисту.",
      srv_cta_all: "Быстрая запись",
      flt_all: "Все направления",
      flt_ped: "Педиатрия и ЛОР",
      flt_spec: "Узкие специалисты",
      flt_diag: "Диагностика и УЗИ",
      flt_lab: "Лаборатория и процедуры",
      s1_title: "Педиатрия и детский приём",
      s1_desc: "Наблюдение малышей и детей, ночной дежурный педиатр (18:30–08:00), лечение ОРВИ и аллергии.",
      s2_title: "ЛОР (Отоларингология)",
      s2_desc: "Лечение горла, носа и ушей, промывание миндалин (40 000 сум), ночной ЛОР (18:00–06:00).",
      s3_title: "Пульмонология и Кардиология",
      s3_desc: "Диагностика и лечение бронхита, астмы и заболеваний сердца, ЭКГ, Холтер и ЭхоКГ с допплером.",
      s4_title: "Гинекология и Эндокринология",
      s4_desc: "Ведение беременности, кольпоскопия, гистероскопия, коррекция гормонов и щитовидной железы.",
      s5_title: "Неврология, Ортопедия, Урология",
      s5_desc: "Невропатолог, иглотерапия, травматолог-ортопед, хирург, уролог, стоматолог, дерматолог и гепатолог.",
      s6_title: "УЗИ, НСГ и допплер плода",
      s6_desc: "Суставы (70 000), щитовидная железа (100 000), НСГ (120 000), брюшная полость (180 000), 3D УЗИ плода (320 000).",
      s7_title: "ЭКГ, ЭЭГ, ЭхоКГ и Рентген",
      s7_desc: "ЭКГ (80 000), Рентген 2 проекции (130 000), ЭЭГ 30/60 мин (150 000 / 250 000), ЭхоКГ + допплер (180 000).",
      s8_title: "Лаборатория и Физиотерапия",
      s8_desc: "ОАК (60 000), коагулограмма (130 000), TORCH, ПЦР, ингаляция и тубус-кварц (30 000), массаж и иглотерапия.",
      price_from: "Стоимость от",
      p_30: "30 000 сум",
      p_50: "50 000 сум",
      p_70: "70 000 сум",
      p_80: "80 000 сум",
      p_150: "150 000 сум",
      p_200: "200 000 сум",
      p_300: "300 000 сум",
      tag_top: "Высшая категория",
      tag_multi: "Многопрофильный",
      tag_home: "Выезд на дом",
      tag_phd: "PhD · Высшая кат.",
      tag_xray: "Рентген 24/7",
      opt_ped: "Педиатрия (24/7)",
      opt_lor: "ЛОР (Отоларингология · 24/7)",
      opt_cardio: "Пульмонология / Кардиология",
      opt_gyn: "Гинекология / Эндокринология",
      opt_neuro: "Неврология / Ортопедия / Урология",
      opt_inf: "Инфекционист / Гепатолог",
      opt_diag: "УЗИ / ЭКГ / ЭЭГ / Рентген",
      opt_xray: "ЭКГ / ЭЭГ / Рентген 24/7",
      opt_lab: "Лаборатория / Выезд на дом",
      opt_chk: "Check-Up пакет",
      btn_short_book: "Записаться",
      chk_eyebrow: "Комплексные обследования",
      chk_title: "Основные Check-Up программы Samo Medical",
      chk_desc: "Комплексная диагностика за один визит — для раннего выявления и профилактики заболеваний всей семьи.",
      c1_badge: "Для детей",
      c1_title: "Детский Check-Up",
      c1_lead: "Полный контроль развития, иммунитета и внутренних органов ребёнка.",
      c1_i1: "Приём педиатра и ЛОР-специалиста",
      c1_i2: "Общий анализ крови и витаминный профиль",
      c1_i3: "Нейросонография (НСГ) или УЗИ брюшной полости",
      c1_i4: "Индивидуальные рекомендации по профилактике",
      c2_badge: "Популярный",
      c2_title: "Базовый Check-Up",
      c2_lead: "Самый востребованный комплексный пакет для взрослых из @samo.medical.",
      c2_i1: "Консультации терапевта и кардиолога",
      c2_i2: "ЭКГ и ЭхоКГ сердца с допплерографией",
      c2_i3: "УЗИ брюшной полости и щитовидной железы",
      c2_i4: "ОАК, биохимия крови и коагулограмма",
      c3_badge: "Женское здоровье",
      c3_title: "Женский и гормональный Check-Up",
      c3_lead: "Обследование под контролем гинеколога (PhD) и эндокринолога высшей категории.",
      c3_i1: "Приём гинеколога (PhD) и эндокринолога",
      c3_i2: "УЗИ органов малого таза и видеокольпоскопия",
      c3_i3: "Гормональная панель, TORCH и онкомаркеры",
      c3_i4: "План подготовки к беременности и наблюдение",
      btn_choose_pkg: "Выбрать пакет",
      fac1_badge: "Современное оборудование",
      fac1_title: "УЗИ 2D/3D/4D и собственная лаборатория",
      fac1_desc: "Все ключевые обследования проходят в одном здании с быстрой выдачей результатов.",
      fac2_badge: "Круглосуточно 24/7",
      fac2_title: "Экстренный приём даже ночью",
      fac2_desc: "При высокой температуре у ребёнка или острой боли в ухе и горле дежурные врачи примут в любое время суток.",
      doc_eyebrow: "Команда клиники",
      doc_title: "Наши опытные специалисты",
      doc_desc: "Врачи высшей категории, кандидаты наук (PhD) и специалисты с многолетней клинической практикой.",
      dflt_all: "Все врачи",
      dflt_ped: "Педиатры",
      dflt_lor: "ЛОР",
      dflt_cardio: "Пульмонолог / Кардиолог",
      dflt_other: "Гинеколог / Невролог / Другие",
      doc1_role: "Педиатр · Дерматолог · Терапевт",
      doc2_role: "Педиатр",
      doc3_role: "ЛОР (Отоларинголог)",
      doc4_role: "ЛОР · Врач высшей категории",
      doc5_role: "Пульмонолог · Кардиолог",
      doc6_role: "Гинеколог · PhD",
      doc7_role: "Инфекционист · Гепатолог · Паразитолог",
      doc8_role: "Невропатолог · Иглотерапевт",
      exp_9: "Стаж 9 лет",
      exp_11: "Стаж 11 лет",
      exp_13: "Стаж 13 лет",
      exp_15: "Стаж 15 лет",
      exp_29: "Стаж 29 лет",
      shift_247: "Дежурный 24/7",
      cat_both: "Дети и взрослые",
      rev_eyebrow: "Доверие пациентов и Instagram",
      rev_title: "Отзывы пациентов и лента @samo.medical",
      rev_gmaps: "Google Карты · 24 отзыва",
      rev_med24: "Med24.uz · Проверено",
      rev1_text: '"Мне очень понравились врачи этой клиники. ЛОР-врач за два дня вылечил боли в горле. Пульмонолог очень опытный врач — посоветовал всё хорошо, назначил сыну хорошие лекарства, и сын быстро вылечился. Спасибо!"',
      rev2_text: '"Когда ночью у ребёнка поднялась температура, круглосуточный режим очень выручил. Дежурный педиатр сразу осмотрел, а лекарства купили прямо в аптеке на 1-м этаже. Очень удобно рядом с метро Янгихаёт."',
      rev2_author: "Пациент Янгихаётского района",
      quality_note: "Контроль качества: Мы ценим каждое мнение. Если у вас есть пожелания или замечания по сервису, позвоните в наш колл-центр (+998 91 003 09 90) — каждое обращение рассматривается руководством.",
      insta_stats: "13 600+ подписчиков · 388 публикаций · Samo Medical 24/7",
      savol_1: "Как укрепить иммунитет ребёнка, чтобы он реже болел?",
      savol_2: "Причины шума в ушах и советы ЛОР-врача",
      savol_3: "Базовый Check-Up пакет и акции Samo Medical",
      btn_insta: "Открыть Instagram",
      btn_tg: "Telegram-канал",
      faq_eyebrow: "Частые вопросы",
      faq_title: "Ответы на вопросы о приёме и услугах",
      faq1_q: "Клиника действительно работает круглосуточно 24/7?",
      faq1_a: "Да, Samo Medical работает 24/7. Помимо дневного приёма, ночью дежурят педиатр (18:30–08:00), ЛОР (18:00–06:00) и круглосуточный рентген. В праздничные дни график можно уточнить по номеру +998 91 003 09 90.",
      faq2_q: "Можно ли прийти без предварительной записи?",
      faq2_a: "В экстренных случаях к дежурному педиатру и ЛОР-врачу можно обратиться без записи. К узким специалистам (гинеколог PhD, эндокринолог, пульмонолог, УЗИ) рекомендуем записываться заранее, чтобы не ждать в очереди.",
      faq3_q: "Есть ли услуга вызова лаборатории на дом?",
      faq3_a: "Да, медсестра выезжает на дом для забора крови и основных анализов (ОАК, биохимия, гормоны, TORCH, ПЦР). Для вызова позвоните по номеру +998 91 003 09 90 или оставьте заявку на сайте.",
      faq4_q: "Как добраться до клиники на метро?",
      faq4_a: "Мы находимся по адресу: Ташкент, Янгихаётский район, ул. Шокирарык, 180А (дом 80), рядом со станцией метро Янгихаёт (4-бекат). Google Plus Code: 6675+597.",
      faq5_q: "Какие способы оплаты доступны и есть ли аптека?",
      faq5_a: "Оплата принимается наличными, картами Uzcard, Humo и через платёжные приложения. На 1-м этаже клиники работает аптека (DORIXONA).",
      cnt_eyebrow: "Адрес и контакты",
      cnt_title: "Как нас найти?",
      cnt_addr_label: "Адрес",
      cnt_addr_val: "г. Ташкент, Янгихаётский район, ул. Шокирарык, 180А (дом 80, 100084)",
      cnt_addr_landmark: "Ориентир: рядом со станцией метро Янгихаёт (4-бекат) · Plus Code: 6675+597",
      cnt_phone_label: "Колл-центр (24/7)",
      cnt_phone_alt: "Дополнительный номер:",
      cnt_hours_label: "Режим работы",
      cnt_hours_val: "Ежедневно, круглосуточно (24/7)",
      cnt_hours_sub: "В праздничные дни часы работы могут меняться — уточняйте по телефону",
      btn_gmaps: "Маршрут в Google Maps",
      btn_ymaps: "Яндекс Карты",
      form_inline_title: "Закажите обратный звонок",
      form_inline_desc: "Оставьте номер телефона — администратор свяжется с вами в течение 5–10 минут и подберёт удобное время.",
      lbl_name: "Ваше имя",
      hint_name: "Например: Дильноза Каримова",
      err_name: "Пожалуйста, введите имя (минимум 2 символа).",
      lbl_phone: "Номер телефона",
      hint_phone: "Формат: +998 90 123 45 67",
      err_phone: "Введите корректный номер телефона (например: +998 90 123 45 67).",
      lbl_dept: "Нужное отделение",
      lbl_doctor: "Врач (по желанию)",
      lbl_time: "Когда планируете визит?",
      time_now: "Сейчас (24/7)",
      time_today: "Сегодня",
      time_tomorrow: "Завтра",
      btn_submit_callback: "Отправить заявку",
      footer_desc: "Многопрофильный и педиатрический медицинский центр. С 2023 года на страже здоровья жителей Янгихаётского и Сергелийского районов 24/7.",
      ftr_nav: "Разделы",
      ftr_social: "Социальные сети",
      ftr_contacts: "Контакты",
      ftr_addr: "ул. Шокирарык, 180А, Янгихаёт",
      ftr_rights: "Демо лендинг.",
      ftr_disclaimer: "Цены и график носят справочный характер — уточняйте по телефону колл-центра.",
      mob_call: "Позвонить 24/7",
      dlg_title: "Онлайн-запись на приём",
      dlg_sub: "Samo Medical 24/7 · Быстрое подтверждение",
      btn_confirm_booking: "Подтвердить запись",
      success_title: "Заявка принята!",
      success_body: "Номер заявки #{code}. Администратор скоро свяжется с вами по номеру {phone}."
    }
  };

  let currentLang = 'uz';

  function applyLanguage(lang) {
    const dict = i18n[lang] || i18n.uz;
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     2. Sticky Header Shadow & Scroll Reveal
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. Filterable Departments & Doctors
     ------------------------------------------------------------------------ */
  function setupFilter(containerId, btnAttr, itemSelector, itemAttr) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    const buttons = bar.querySelectorAll(`[${btnAttr}]`);
    const items = document.querySelectorAll(itemSelector);

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest(`[${btnAttr}]`);
      if (!btn) return;
      const filter = btn.getAttribute(btnAttr);

      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      items.forEach((item) => {
        const match = filter === 'all' || item.getAttribute(itemAttr) === filter;
        item.hidden = !match;
        if (match) item.classList.add('is-visible');
      });
    });
  }

  setupFilter('service-filters', 'data-service-filter', '#services-grid .service-card', 'data-category');
  setupFilter('doctor-filters', 'data-doc-filter', '#doctors-grid .doctor-card', 'data-doc-cat');

  /* ------------------------------------------------------------------------
     4. Native <dialog> Booking Modal & Mobile Drawer + closedBy Fallback
     ------------------------------------------------------------------------ */
  const bookingDialog = document.getElementById('booking-dialog');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const modalDept = document.getElementById('modal-dept');
  const modalDoctor = document.getElementById('modal-doctor');
  const modalSuccess = document.getElementById('modal-success');

  function openBookingModal(dept, doctor) {
    if (mobileDrawer?.open) mobileDrawer.close();
    if (modalSuccess) {
      modalSuccess.hidden = true;
      modalSuccess.textContent = '';
    }
    if (dept && modalDept) {
      const matchOption = [...modalDept.options].find((o) => o.value === dept);
      if (matchOption) modalDept.value = dept;
    }
    if (modalDoctor) {
      modalDoctor.value = doctor || '';
    }
    bookingDialog?.showModal();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-booking]');
    if (trigger) {
      openBookingModal(trigger.dataset.dept, trigger.dataset.doctor);
      return;
    }
    if (e.target.closest('[data-close-dialog]')) {
      bookingDialog?.close();
      return;
    }
    if (e.target.closest('#menu-toggle')) {
      mobileDrawer?.showModal();
      return;
    }
    if (e.target.closest('[data-close-drawer]') || e.target.closest('[data-drawer-link]')) {
      if (mobileDrawer?.open) mobileDrawer.close();
    }
  });

  // Reset dialog.returnValue on close per Modern Web Guidance
  [bookingDialog, mobileDrawer].forEach((dlg) => {
    dlg?.addEventListener('close', () => {
      dlg.returnValue = '';
    });
  });

  // Progressive-enhancement fallback for <dialog closedby="any"> (Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dlg of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dlg);
      });
      dlg.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dlg)) dlg.close();
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Accessible Validation After Interaction (:user-invalid + ARIA Sync)
     ------------------------------------------------------------------------ */
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyMap = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = el.dataset.error ? document.getElementById(el.dataset.error) : null;
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const syncFieldAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const isInvalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');

    if (isInvalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  document.querySelectorAll('input, select, textarea').forEach((el) => {
    el.setAttribute('aria-invalid', 'false');
  });

  if (!supportsUserInvalid) {
    const updateFallback = (el) => {
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
      syncFieldAria(el, !valid);
    };

    document.addEventListener(
      'blur',
      (e) => {
        const el = e.target;
        if (!el.checkValidity) return;
        const st = dirtyMap.get(el) || { interacted: false, blurred: false };
        st.blurred = true;
        dirtyMap.set(el, st);
        if (st.interacted) updateFallback(el);
      },
      true
    );

    document.addEventListener('input', (e) => {
      const el = e.target;
      if (!el.checkValidity) return;
      const st = dirtyMap.get(el) || { interacted: false, blurred: false };
      st.interacted = true;
      dirtyMap.set(el, st);
      if (st.blurred) updateFallback(el);
    });
  } else {
    document.addEventListener('blur', (e) => syncFieldAria(e.target, true), true);
    document.addEventListener('input', (e) => {
      if (e.target.hasAttribute?.('aria-invalid')) syncFieldAria(e.target);
    });
    document.addEventListener('change', (e) => syncFieldAria(e.target, true), true);
  }

  /* ------------------------------------------------------------------------
     6. Form Submission Handling (Inline & Modal)
     ------------------------------------------------------------------------ */
  function wireBookingForm(formId, successId) {
    const form = document.getElementById(formId);
    const successBox = document.getElementById(successId);
    if (!form || !successBox) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Trigger constraint check and focus first invalid field
      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        form.querySelectorAll('input, select, textarea').forEach((el) => {
          if (!el.validity.valid) {
            if (!supportsUserInvalid) el.classList.add('user-invalid-fallback');
            announced.add(el);
            el.setAttribute('aria-invalid', 'true');
            linkError(el, true);
            flagged.add(el);
          }
        });
        firstInvalid?.focus();
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const phone = String(data.get('phone') || '').trim();
      const code = `SM-${Math.floor(1000 + Math.random() * 9000)}`;
      const dict = i18n[currentLang] || i18n.uz;

      successBox.innerHTML = '';
      const strong = document.createElement('strong');
      strong.textContent = dict.success_title;
      const msg = document.createElement('span');
      msg.textContent = dict.success_body.replace('{code}', code).replace('{phone}', phone);
      successBox.append(strong, msg);
      successBox.hidden = false;
      successBox.scrollIntoView({ block: 'nearest', behavior: prefersReduced ? 'auto' : 'smooth' });

      form.reset();
      form.querySelectorAll('input, select, textarea').forEach((el) => {
        el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      });
    });
  }

  wireBookingForm('inline-booking-form', 'inline-success');
  wireBookingForm('modal-booking-form', 'modal-success');
})();
