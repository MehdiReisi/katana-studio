// KATANA Studio — Supabase-backed portfolio and administrator access
document.addEventListener("DOMContentLoaded", async () => {
  const CONFIG=window.KATANA_CONFIG||{}, $=id=>document.getElementById(id);
  const categories=["graphic-design","websites","specialty-3","specialty-4"];
  const portfolioUiText={
    en:{all:"All work",introTitle:"Selected work, crafted with purpose.",introText:"Explore our creative disciplines and selected projects.",search:"Search project titles, descriptions or categories…",featuredFirst:"Featured first",newest:"Newest first",title:"Title A–Z",view:"VIEW PROJECT",featured:"FEATURED",empty:"This area is ready for new work. Check back soon.",noMatch:"No projects match your search.",count:(a,b)=>a+" / "+b+" projects"},
    fa:{all:"همه آثار",introTitle:"آثاری هدفمند و دقیق.",introText:"حوزه‌های خلاقیت و پروژه‌های منتخب ما را ببینید.",search:"جست‌وجوی عنوان، توضیحات یا دسته‌بندی پروژه…",featuredFirst:"ابتدا آثار ویژه",newest:"جدیدترین",title:"عنوان الف تا ی",view:"مشاهده پروژه",featured:"ویژه",empty:"این بخش برای آثار جدید آماده است؛ به‌زودی بازگردید.",noMatch:"نتیجه‌ای با این جست‌وجو پیدا نشد.",count:(a,b)=>a+" از "+b+" پروژه"},
    ja:{all:"すべての作品",introTitle:"目的を持って丁寧に制作した作品。",introText:"クリエイティブ分野と選りすぐりのプロジェクトをご覧ください。",search:"プロジェクト名・説明・カテゴリーを検索…",featuredFirst:"注目作品を先に",newest:"新着順",title:"タイトル順",view:"プロジェクトを見る",featured:"注目",empty:"新しい作品を準備中です。またご覧ください。",noMatch:"検索条件に一致する作品はありません。",count:(a,b)=>b+"件中 "+a+"件"},
    ko:{all:"전체 작업",introTitle:"목적을 담아 정교하게 만든 작업.",introText:"창의 분야와 주요 프로젝트를 살펴보세요.",search:"프로젝트 제목, 설명 또는 카테고리 검색…",featuredFirst:"추천 작업 먼저",newest:"최신순",title:"제목순",view:"프로젝트 보기",featured:"추천",empty:"새로운 작업을 준비 중입니다. 곧 다시 방문해 주세요.",noMatch:"검색 결과가 없습니다.",count:(a,b)=>b+"개 중 "+a+"개"},
    ar:{all:"كل الأعمال",introTitle:"أعمال مختارة صُممت بهدف ودقة.",introText:"اكتشف مجالاتنا الإبداعية ومشاريعنا المختارة.",search:"ابحث في عناوين المشاريع أو أوصافها أو تصنيفاتها…",featuredFirst:"المميزة أولاً",newest:"الأحدث أولاً",title:"الاسم أ–ي",view:"عرض المشروع",featured:"مميز",empty:"هذا القسم جاهز لأعمال جديدة. عد قريباً.",noMatch:"لا توجد نتائج تطابق بحثك.",count:(a,b)=>a+" من "+b+" مشروع"},
    hi:{all:"सभी काम",introTitle:"उद्देश्य के साथ तैयार किए गए चुनिंदा काम।",introText:"हमारे रचनात्मक क्षेत्रों और चुनी हुई परियोजनाओं को देखें।",search:"प्रोजेक्ट शीर्षक, विवरण या श्रेणी खोजें…",featuredFirst:"फ़ीचर्ड पहले",newest:"नवीनतम पहले",title:"शीर्षक क्रम",view:"प्रोजेक्ट देखें",featured:"विशेष",empty:"यह क्षेत्र नए काम के लिए तैयार है। जल्द वापस आएँ।",noMatch:"आपकी खोज से कोई परिणाम नहीं मिला।",count:(a,b)=>b+" में से "+a+" प्रोजेक्ट"},
    es:{all:"Todos los trabajos",introTitle:"Trabajos seleccionados, creados con propósito.",introText:"Explora nuestras disciplinas creativas y proyectos destacados.",search:"Buscar títulos, descripciones o categorías…",featuredFirst:"Destacados primero",newest:"Más recientes",title:"Título A–Z",view:"VER PROYECTO",featured:"DESTACADO",empty:"Este espacio está listo para nuevos trabajos. Vuelve pronto.",noMatch:"Ningún proyecto coincide con tu búsqueda.",count:(a,b)=>a+" de "+b+" proyectos"},
    fr:{all:"Tous les projets",introTitle:"Des créations choisies, réalisées avec intention.",introText:"Découvrez nos disciplines créatives et nos projets sélectionnés.",search:"Rechercher titres, descriptions ou catégories…",featuredFirst:"À la une d’abord",newest:"Plus récents",title:"Titre A–Z",view:"VOIR LE PROJET",featured:"À LA UNE",empty:"Cet espace accueillera bientôt de nouveaux projets.",noMatch:"Aucun projet ne correspond à votre recherche.",count:(a,b)=>a+" sur "+b+" projets"},
    ru:{all:"Все работы",introTitle:"Избранные работы, созданные с целью.",introText:"Изучите наши творческие направления и проекты.",search:"Поиск по названиям, описаниям и категориям…",featuredFirst:"Сначала избранное",newest:"Сначала новые",title:"По названию",view:"СМОТРЕТЬ ПРОЕКТ",featured:"ИЗБРАННОЕ",empty:"Здесь скоро появятся новые работы.",noMatch:"По вашему запросу ничего не найдено.",count:(a,b)=>a+" из "+b+" проектов"},
    sv:{all:"Alla arbeten",introTitle:"Utvalda arbeten skapade med ett syfte.",introText:"Utforska våra kreativa områden och utvalda projekt.",search:"Sök projekttitlar, beskrivningar eller kategorier…",featuredFirst:"Utvalda först",newest:"Senaste först",title:"Titel A–Ö",view:"VISA PROJEKT",featured:"UTVALD",empty:"Det här området är redo för nya arbeten. Titta in snart igen.",noMatch:"Inga projekt matchar din sökning.",count:(a,b)=>a+" av "+b+" projekt"},
    zh:{all:"全部作品",introTitle:"以目标与匠心打造的精选作品。",introText:"探索我们的创意领域与精选项目。",search:"搜索项目标题、描述或类别…",featuredFirst:"精选优先",newest:"最新优先",title:"按标题排序",view:"查看项目",featured:"精选",empty:"此区域已准备好展示新作品，敬请期待。",noMatch:"没有符合搜索条件的项目。",count:(a,b)=>b+"个项目中的"+a+"个"},
    de:{all:"Alle Arbeiten",introTitle:"Ausgewählte Arbeiten mit klarer Absicht.",introText:"Entdecken Sie unsere kreativen Bereiche und ausgewählten Projekte.",search:"Projekttitel, Beschreibungen oder Kategorien suchen…",featuredFirst:"Empfohlene zuerst",newest:"Neueste zuerst",title:"Titel A–Z",view:"PROJEKT ANSEHEN",featured:"HIGHLIGHT",empty:"Dieser Bereich ist bereit für neue Arbeiten. Schauen Sie bald wieder vorbei.",noMatch:"Keine Projekte entsprechen Ihrer Suche.",count:(a,b)=>a+" von "+b+" Projekten"},
    he:{all:"כל העבודות",introTitle:"עבודות נבחרות שנוצרו מתוך מטרה.",introText:"גלו את תחומי היצירה והפרויקטים הנבחרים שלנו.",search:"חיפוש כותרות, תיאורים או קטגוריות של פרויקטים…",featuredFirst:"מומלצים תחילה",newest:"החדשים תחילה",title:"כותרת א–ת",view:"צפייה בפרויקט",featured:"מומלץ",empty:"האזור הזה מוכן לעבודות חדשות. כדאי לחזור בקרוב.",noMatch:"לא נמצאו פרויקטים התואמים לחיפוש.",count:(a,b)=>a+" מתוך "+b+" פרויקטים"}
  };
  const portfolioCategoryDefaults={
    "graphic-design":{enabled:true,title:{en:"Graphic Design",fa:"طراحی گرافیک",ja:"グラフィックデザイン",ko:"그래픽 디자인",ar:"التصميم الجرافيكي",hi:"ग्राफ़िक डिज़ाइन",es:"Diseño gráfico",fr:"Design graphique",ru:"Графический дизайн",sv:"Grafisk design",zh:"平面设计",de:"Grafikdesign",he:"עיצוב גרפי"},description:{en:"Brand identities, logos, campaigns, packaging and visual systems.",fa:"هویت بصری، لوگو، کمپین، بسته‌بندی و سیستم‌های گرافیکی.",ja:"ブランドアイデンティティ、ロゴ、キャンペーン、パッケージ、ビジュアルシステム。",ko:"브랜드 아이덴티티, 로고, 캠페인, 패키지 및 시각 시스템.",ar:"هويات العلامات التجارية والشعارات والحملات والتغليف والأنظمة البصرية.",hi:"ब्रांड पहचान, लोगो, अभियान, पैकेजिंग और विज़ुअल सिस्टम।",es:"Identidades de marca, logotipos, campañas, packaging y sistemas visuales.",fr:"Identités de marque, logos, campagnes, packaging et systèmes visuels.",ru:"Айдентика, логотипы, кампании, упаковка и визуальные системы.",sv:"Varumärkesidentiteter, logotyper, kampanjer, förpackningar och visuella system.",zh:"品牌识别、标志、宣传活动、包装和视觉系统。",de:"Markenidentitäten, Logos, Kampagnen, Verpackungen und visuelle Systeme.",he:"זהויות מותג, לוגואים, קמפיינים, אריזות ומערכות חזותיות."}},
    "websites":{enabled:true,title:{en:"Websites & Digital Experiences",fa:"وب‌سایت و تجربه‌های دیجیتال",ja:"ウェブサイトとデジタル体験",ko:"웹사이트 및 디지털 경험",ar:"المواقع والتجارب الرقمية",hi:"वेबसाइट और डिजिटल अनुभव",es:"Sitios web y experiencias digitales",fr:"Sites web et expériences numériques",ru:"Сайты и цифровые решения",sv:"Webbplatser och digitala upplevelser",zh:"网站与数字体验",de:"Websites und digitale Erlebnisse",he:"אתרים וחוויות דיגיטליות"},description:{en:"Responsive websites, landing pages, UI/UX and digital products.",fa:"وب‌سایت واکنش‌گرا، صفحات فرود، رابط و تجربه کاربری و محصولات دیجیتال.",ja:"レスポンシブサイト、ランディングページ、UI/UX、デジタル製品。",ko:"반응형 웹사이트, 랜딩 페이지, UI/UX 및 디지털 제품.",ar:"مواقع متجاوبة وصفحات هبوط وتجربة وواجهات المستخدم والمنتجات الرقمية.",hi:"रेस्पॉन्सिव वेबसाइट, लैंडिंग पेज, UI/UX और डिजिटल उत्पाद।",es:"Webs adaptables, páginas de destino, UI/UX y productos digitales.",fr:"Sites adaptatifs, pages d’atterrissage, UI/UX et produits numériques.",ru:"Адаптивные сайты, лендинги, UI/UX и цифровые продукты.",sv:"Responsiva webbplatser, landningssidor, UI/UX och digitala produkter.",zh:"响应式网站、落地页、UI/UX和数字产品。",de:"Responsive Websites, Landingpages, UI/UX und digitale Produkte.",he:"אתרים רספונסיביים, דפי נחיתה, UI/UX ומוצרים דיגיטליים."}},
    "specialty-3":{enabled:true,title:{en:"Specialty 03",fa:"حوزه تخصصی سوم",ja:"専門分野 03",ko:"전문 분야 03",ar:"التخصص 03",hi:"विशेषज्ञता 03",es:"Especialidad 03",fr:"Spécialité 03",ru:"Специализация 03",sv:"Specialitet 03",zh:"专业领域 03",de:"Spezialgebiet 03",he:"תחום התמחות 03"},description:{en:"A flexible space for a future KATANA service. Rename and introduce it from the admin panel.",fa:"فضایی آماده برای خدمت آینده KATANA؛ نام و توضیحات آن را از پنل مدیریت تغییر دهید.",ja:"KATANAの新しいサービス向けの領域です。管理画面から名称と説明を変更できます。",ko:"향후 KATANA 서비스를 위한 공간입니다. 관리자 패널에서 이름과 설명을 변경하세요.",ar:"مساحة لخدمة مستقبلية من KATANA. يمكنك تغيير الاسم والوصف من لوحة الإدارة.",hi:"KATANA की भविष्य की सेवा के लिए स्थान। नाम और विवरण व्यवस्थापक पैनल से बदलें।",es:"Espacio flexible para un futuro servicio de KATANA. Edita el nombre y la descripción en administración.",fr:"Espace flexible pour un futur service KATANA. Modifiez le nom et la description dans l’administration.",ru:"Раздел для будущей услуги KATANA. Название и описание можно изменить в панели управления.",sv:"En flexibel plats för en framtida KATANA-tjänst. Ändra namn och beskrivning i adminpanelen.",zh:"为 KATANA 未来服务预留的区域，可在管理面板中修改名称和介绍。",de:"Flexibler Bereich für einen künftigen KATANA-Service. Name und Beschreibung im Adminbereich ändern.",he:"אזור גמיש לשירות עתידי של KATANA. ניתן לשנות שם ותיאור בלוח הניהול."}},
    "specialty-4":{enabled:true,title:{en:"Specialty 04",fa:"حوزه تخصصی چهارم",ja:"専門分野 04",ko:"전문 분야 04",ar:"التخصص 04",hi:"विशेषज्ञता 04",es:"Especialidad 04",fr:"Spécialité 04",ru:"Специализация 04",sv:"Specialitet 04",zh:"专业领域 04",de:"Spezialgebiet 04",he:"תחום התמחות 04"},description:{en:"Reserved for another future discipline. Configure its name and introduction whenever you are ready.",fa:"برای یک تخصص آینده دیگر؛ هر زمان آماده بودید نام و معرفی آن را تنظیم کنید.",ja:"将来の別の専門分野用です。準備ができたら名称と紹介文を設定できます。",ko:"또 다른 미래 전문 분야를 위한 공간입니다. 준비되면 이름과 소개를 설정하세요.",ar:"مخصص لمجال مستقبلي آخر. قم بإعداد الاسم والوصف عندما تكون جاهزًا.",hi:"एक अन्य भविष्य की विशेषज्ञता के लिए आरक्षित। तैयार होने पर नाम और परिचय सेट करें।",es:"Reservado para otra disciplina futura. Configura su nombre y presentación cuando quieras.",fr:"Réservé à une autre discipline future. Configurez son nom et sa présentation lorsque vous serez prêt.",ru:"Для ещё одного будущего направления. Настройте название и описание, когда будете готовы.",sv:"Reserverat för ytterligare ett framtida område. Ställ in namn och presentation när du är redo.",zh:"为另一项未来专业领域预留，准备好后可设置名称和介绍。",de:"Für ein weiteres zukünftiges Fachgebiet reserviert. Name und Einführung bei Bedarf konfigurieren.",he:"שמור לתחום עתידי נוסף. ניתן להגדיר שם ותיאור כשתהיו מוכנים."}}
  };
  const normalizePortfolioCategories=raw=>Object.fromEntries(categories.map(id=>[id,{...portfolioCategoryDefaults[id],...(raw?.[id]||{}),title:{...portfolioCategoryDefaults[id].title,...(raw?.[id]?.title||{})},description:{...portfolioCategoryDefaults[id].description,...(raw?.[id]?.description||{})},enabled:raw?.[id]?.enabled!==false}]));
  const grid=$("portfolio-grid"),list=$("admin-project-list"),modal=$("portfolio-modal"),form=$("portfolio-form");
  const authPanel=$("admin-auth"),workspace=$("admin-workspace"),login=$("admin-login");
  let client=null,projects=[],productRows=[],contentRows=[],editingImageUrl="";
  let existingProductImages=[],selectedProductImageFiles=[],productPreviewObjectUrls=[];
  const labels={en:{all:"All projects",empty:"No projects in this category yet.",about:"About",services:"Services",work:"Work",contact:"Contact",manage:"MANAGE PORTFOLIO"},fa:{all:"همه پروژه‌ها",empty:"هنوز پروژه‌ای در این دسته ثبت نشده است.",about:"درباره ما",services:"خدمات",work:"نمونه‌کارها",contact:"تماس",manage:"مدیریت نمونه‌کارها"},ja:{all:"すべての作品",empty:"このカテゴリーにはまだ作品がありません。",about:"概要",services:"サービス",work:"実績",contact:"お問い合わせ",manage:"ポートフォリオ管理"}};
  const pageText={
    en:{
      pageTitle:"KATANA Studio | Brand Identity & Web Design",metaDescription:"KATANA Studio — premium brand identity, graphic design and responsive web experiences.",
      navAbout:"About",navServices:"Services",navWork:"Work",navLocation:"Location",navContact:"Contact",eyebrow:"INDEPENDENT CREATIVE STUDIO",heroLine1:"DESIGN",heroLine2:"THAT",heroLine3:"ENDURES",heroDescription:"From distinctive brand identities to refined digital experiences—crafted for businesses ready to stand apart.",startProject:"START A PROJECT ↗",
      aboutLabel:"01 / WHO WE ARE",aboutTitle:"Beyond ordinary.",aboutText:"KATANA is an independent creative studio focused on digital design and modern brand experiences. We believe great design is not just about appearance. It is about clarity, purpose, and impact.",
      servicesLabel:"02 / WHAT WE DO",servicesTitle:"Our expertise.",serviceWebTitle:"Web Design",serviceWebText:"Modern, responsive and memorable websites designed to elevate brands.",serviceUiTitle:"UI / UX Design",serviceUiText:"Intuitive digital interfaces built around user experience and clarity.",serviceBrandTitle:"Brand Identity",serviceBrandText:"Distinctive visual identities that communicate personality and value.",
      workLabel:"03 / SELECTED WORK",workTitle:"Our portfolio.",managePortfolio:"MANAGE PORTFOLIO",filterPortfolio:"Filter portfolio",filterAll:"All projects",categoryLogo:"Logo",categoryBrand:"Brand Identity",categoryWeb:"Web Design",categoryBanner:"Banner",categoryPackaging:"Packaging",categoryOther:"Other",portfolioEmpty:"No projects in this category yet.",projectCount:n=>n+" project"+(n===1?"":"s"),
      locationLabel:"04 / OUR LOCATION",locationTitle:"Manhattan Beach, California.",locationText:"KATANA Studio — Manhattan Beach, California, United States.",locationMapLink:"VIEW AREA ON MAP ↗",contactLabel:"05 / GET IN TOUCH",contactTitle1:"Let's create",contactTitle2:"something great.",contactText:"Have a project in mind? Let's make it happen.",contactCta:"CONTACT THE STUDIO ↗",footerBrand:"KATANA CREATIVE STUDIO",footerTagline:"CRAFTED WITH PRECISION ©",
      emailLabel:"Email",passwordLabel:"Password",signIn:"SIGN IN ↗",createOwner:"CREATE OWNER ACCOUNT",projectTitleLabel:"Project title (English) *",projectTitleFaLabel:"Project title (Persian, optional)",projectTitleJaLabel:"Project title (Japanese, optional)",projectCategoryLabel:"Category *",projectDescriptionLabel:"Description (English)",projectDescriptionFaLabel:"Description (Persian, optional)",projectDescriptionJaLabel:"Description (Japanese, optional)",imageUrlLabel:"Image URL",uploadLabel:"Choose an image from your phone (max 5 MB)",saveProject:"SAVE PROJECT ↗",cancel:"CANCEL"
    },
    fa:{
      pageTitle:"استودیو KATANA | هویت برند و طراحی وب",metaDescription:"استودیو KATANA؛ طراحی هویت بصری، گرافیک و تجربه‌های وب واکنش‌گرا.",
      navAbout:"درباره ما",navServices:"خدمات",navWork:"نمونه‌کارها",navLocation:"موقعیت مکانی",navContact:"تماس",eyebrow:"استودیوی خلاق مستقل",heroLine1:"هویت",heroLine2:"ماندگار",heroLine3:"برند شما",heroDescription:"هویت بصری و تجربه‌های دیجیتال متمایز؛ برای برندی که می‌خواهد حرفه‌ای دیده شود و در ذهن‌ها بماند.",startProject:"شروع یک پروژه ↗",
      aboutLabel:"۰۱ / درباره ما",aboutTitle:"فراتر از معمول.",aboutText:"KATANA یک استودیوی خلاق مستقل در زمینه طراحی دیجیتال و تجربه‌های نوین برند است. باور داریم طراحی خوب فقط ظاهر زیبا نیست؛ بلکه شفافیت، هدف و اثرگذاری است.",
      servicesLabel:"۰۲ / خدمات ما",servicesTitle:"حوزه تخصص ما.",serviceWebTitle:"طراحی وب‌سایت",serviceWebText:"وب‌سایت‌های مدرن، واکنش‌گرا و ماندگار برای ارتقای برندها.",serviceUiTitle:"طراحی UI / UX",serviceUiText:"رابط‌های دیجیتال ساده و کاربردی با تمرکز بر تجربه کاربری و وضوح.",serviceBrandTitle:"هویت بصری برند",serviceBrandText:"هویت‌های بصری متمایز برای انتقال شخصیت و ارزش برند.",
      workLabel:"۰۳ / آثار منتخب",workTitle:"نمونه‌کارهای ما.",managePortfolio:"مدیریت نمونه‌کارها",filterPortfolio:"فیلتر نمونه‌کارها",filterAll:"همه پروژه‌ها",categoryLogo:"لوگو",categoryBrand:"هویت بصری",categoryWeb:"طراحی وب",categoryBanner:"بنر",categoryPackaging:"بسته‌بندی",categoryOther:"سایر",portfolioEmpty:"در این دسته هنوز نمونه‌کاری ثبت نشده است.",projectCount:n=>n+" پروژه",
      locationLabel:"۰۴ / موقعیت مکانی",locationTitle:"منهتن بیچ، کالیفرنیا.",locationText:"استودیو KATANA — منهتن بیچ، کالیفرنیا، ایالات متحده.",locationMapLink:"مشاهده محدوده روی نقشه ↗",contactLabel:"۰۵ / ارتباط با ما",contactTitle1:"بیایید خلق کنیم",contactTitle2:"چیزی متفاوت.",contactText:"پروژه‌ای در ذهن دارید؟ بیایید آن را عملی کنیم.",contactCta:"ارتباط با استودیو ↗",footerBrand:"استودیوی خلاق KATANA",footerTagline:"ساخته‌شده با دقت ©",
      emailLabel:"ایمیل",passwordLabel:"رمز عبور",signIn:"ورود ↗",createOwner:"ایجاد حساب مالک",projectTitleLabel:"عنوان پروژه (انگلیسی) *",projectTitleFaLabel:"عنوان فارسی (اختیاری)",projectTitleJaLabel:"عنوان ژاپنی (اختیاری)",projectCategoryLabel:"دسته‌بندی *",projectDescriptionLabel:"توضیحات (انگلیسی)",projectDescriptionFaLabel:"توضیحات فارسی (اختیاری)",projectDescriptionJaLabel:"توضیحات ژاپنی (اختیاری)",imageUrlLabel:"نشانی تصویر",uploadLabel:"انتخاب تصویر از گوشی (حداکثر ۵ مگابایت)",saveProject:"ذخیره پروژه ↗",cancel:"انصراف"
    },
    ja:{
      pageTitle:"KATANA Studio | ブランドデザイン・ウェブデザイン",metaDescription:"KATANA Studio — ブランドアイデンティティ、グラフィックデザイン、レスポンシブなウェブ体験。",
      navAbout:"スタジオについて",navServices:"サービス",navWork:"実績",navLocation:"所在地",navContact:"お問い合わせ",eyebrow:"独立系クリエイティブスタジオ",heroLine1:"記憶に残る",heroLine2:"ブランドを",heroLine3:"デザイン",heroDescription:"ブランドの個性を際立たせるビジュアルアイデンティティと、洗練されたデジタル体験を創ります。",startProject:"プロジェクトを始める ↗",
      aboutLabel:"01 / 私たちについて",aboutTitle:"常識を超えて。",aboutText:"KATANAは、デジタルデザインと現代的なブランド体験に取り組む独立系クリエイティブスタジオです。優れたデザインは見た目だけでなく、明確さ、目的、そして影響力を生み出すと考えています。",
      servicesLabel:"02 / サービス",servicesTitle:"私たちの専門分野。",serviceWebTitle:"ウェブデザイン",serviceWebText:"ブランド価値を高める、モダンでレスポンシブなウェブサイト。",serviceUiTitle:"UI / UX デザイン",serviceUiText:"使いやすさと明快さを重視した直感的なデジタルインターフェース。",serviceBrandTitle:"ブランドアイデンティティ",serviceBrandText:"ブランドの個性と価値を伝える独自のビジュアルアイデンティティ。",
      workLabel:"03 / 制作実績",workTitle:"ポートフォリオ。",managePortfolio:"作品を管理",filterPortfolio:"作品を絞り込む",filterAll:"すべての作品",categoryLogo:"ロゴ",categoryBrand:"ブランド",categoryWeb:"ウェブデザイン",categoryBanner:"バナー",categoryPackaging:"パッケージ",categoryOther:"その他",portfolioEmpty:"このカテゴリーにはまだ作品がありません。",projectCount:n=>n+" 件の作品",
      locationLabel:"04 / 所在地",locationTitle:"カリフォルニア州マンハッタンビーチ。",locationText:"KATANA Studio — アメリカ合衆国、カリフォルニア州マンハッタンビーチ。",locationMapLink:"地図で周辺を見る ↗",contactLabel:"05 / お問い合わせ",contactTitle1:"一緒に創りましょう",contactTitle2:"新しい価値を。",contactText:"プロジェクトのアイデアがありますか？実現しましょう。",contactCta:"スタジオに問い合わせる ↗",footerBrand:"KATANA クリエイティブスタジオ",footerTagline:"精密さを追求して ©",
      emailLabel:"メールアドレス",passwordLabel:"パスワード",signIn:"ログイン ↗",createOwner:"オーナーアカウントを作成",projectTitleLabel:"プロジェクト名（英語）*",projectTitleFaLabel:"ペルシャ語のタイトル（任意）",projectTitleJaLabel:"日本語のタイトル（任意）",projectCategoryLabel:"カテゴリー *",projectDescriptionLabel:"説明（英語）",projectDescriptionFaLabel:"ペルシャ語の説明（任意）",projectDescriptionJaLabel:"日本語の説明（任意）",imageUrlLabel:"画像URL",uploadLabel:"端末から画像を選択（最大5MB）",saveProject:"作品を保存 ↗",cancel:"キャンセル"
    },
    ko:{
      pageTitle:"KATANA Studio | 브랜드 아이덴티티 & 웹 디자인",metaDescription:"KATANA Studio — 프리미엄 브랜드 아이덴티티, 그래픽 디자인 및 반응형 웹 경험.",
      navAbout:"소개",navServices:"서비스",navWork:"작업물",navLocation:"위치",navContact:"문의",eyebrow:"독립 크리에이티브 스튜디오",heroLine1:"오래도록",heroLine2:"기억되는",heroLine3:"디자인",heroDescription:"브랜드의 개성을 드러내는 아이덴티티와 세련된 디지털 경험을 만듭니다.",startProject:"프로젝트 시작 ↗",
      aboutLabel:"01 / 스튜디오 소개",aboutTitle:"평범함을 넘어.",aboutText:"KATANA는 디지털 디자인과 현대적인 브랜드 경험을 만드는 독립 크리에이티브 스튜디오입니다.",
      servicesLabel:"02 / 서비스",servicesTitle:"전문 분야.",serviceWebTitle:"웹 디자인",serviceWebText:"브랜드 가치를 높이는 현대적이고 반응형인 웹사이트.",serviceUiTitle:"UI / UX 디자인",serviceUiText:"사용자 경험과 명확성을 중심으로 설계한 직관적인 인터페이스.",serviceBrandTitle:"브랜드 아이덴티티",serviceBrandText:"브랜드의 개성과 가치를 전달하는 독창적인 시각 아이덴티티.",
      workLabel:"03 / 주요 작업",workTitle:"포트폴리오.",filterAll:"전체 프로젝트",categoryLogo:"로고",categoryBrand:"브랜드 아이덴티티",categoryWeb:"웹 디자인",categoryBanner:"배너",categoryPackaging:"패키지",categoryOther:"기타",portfolioEmpty:"이 카테고리에는 아직 작품이 없습니다.",
      locationLabel:"04 / 위치",locationTitle:"캘리포니아 맨해튼 비치.",locationText:"KATANA Studio — 미국 캘리포니아주 맨해튼 비치.",locationMapLink:"지도에서 보기 ↗",
      contactLabel:"05 / 문의하기",contactTitle1:"함께 만들어",contactTitle2:"보세요.",contactText:"구상 중인 프로젝트가 있나요? 함께 현실로 만들어 봅시다.",contactCta:"스튜디오에 문의 ↗",footerBrand:"KATANA 크리에이티브 스튜디오",footerTagline:"정밀함으로 완성 ©"
    },
    ar:{
      pageTitle:"KATANA Studio | هوية العلامة التجارية وتصميم الويب",metaDescription:"KATANA Studio — هوية علامات تجارية متميزة وتصميم جرافيك وتجارب ويب متجاوبة.",
      navAbout:"من نحن",navServices:"الخدمات",navWork:"الأعمال",navLocation:"الموقع",navContact:"اتصل بنا",eyebrow:"استوديو إبداعي مستقل",heroLine1:"تصميم",heroLine2:"يبقى",heroLine3:"في الذاكرة",heroDescription:"نصنع هويات مميزة للعلامات التجارية وتجارب رقمية راقية تساعدك على التميز.",startProject:"ابدأ مشروعاً ↗",
      aboutLabel:"01 / من نحن",aboutTitle:"ما وراء المألوف.",aboutText:"KATANA استوديو إبداعي مستقل متخصص في التصميم الرقمي وتجارب العلامات التجارية الحديثة.",
      servicesLabel:"02 / خدماتنا",servicesTitle:"خبراتنا.",serviceWebTitle:"تصميم المواقع",serviceWebText:"مواقع حديثة ومتجاوبة تعزز قيمة العلامة التجارية.",serviceUiTitle:"تصميم UI / UX",serviceUiText:"واجهات رقمية واضحة وسهلة الاستخدام تركز على تجربة المستخدم.",serviceBrandTitle:"هوية العلامة التجارية",serviceBrandText:"هويات بصرية مميزة تعبر عن شخصية العلامة وقيمتها.",
      workLabel:"03 / أعمال مختارة",workTitle:"معرض الأعمال.",filterAll:"كل المشاريع",categoryLogo:"شعار",categoryBrand:"هوية بصرية",categoryWeb:"تصميم ويب",categoryBanner:"لافتة",categoryPackaging:"تغليف",categoryOther:"أخرى",portfolioEmpty:"لا توجد أعمال في هذا التصنيف بعد.",
      locationLabel:"04 / الموقع",locationTitle:"مانهاتن بيتش، كاليفورنيا.",locationText:"KATANA Studio — مانهاتن بيتش، كاليفورنيا، الولايات المتحدة.",locationMapLink:"عرض المنطقة على الخريطة ↗",
      contactLabel:"05 / تواصل معنا",contactTitle1:"لنصنع",contactTitle2:"شيئاً رائعاً.",contactText:"هل لديك فكرة لمشروع؟ لنجعلها حقيقة.",contactCta:"تواصل مع الاستوديو ↗",footerBrand:"استوديو KATANA الإبداعي",footerTagline:"صُنع بدقة ©"
    },
    hi:{
      pageTitle:"KATANA Studio | ब्रांड पहचान और वेब डिज़ाइन",metaDescription:"KATANA Studio — प्रीमियम ब्रांड पहचान, ग्राफ़िक डिज़ाइन और रिस्पॉन्सिव वेब अनुभव।",
      navAbout:"परिचय",navServices:"सेवाएँ",navWork:"काम",navLocation:"स्थान",navContact:"संपर्क",eyebrow:"स्वतंत्र क्रिएटिव स्टूडियो",heroLine1:"ऐसा डिज़ाइन",heroLine2:"जो",heroLine3:"टिके रहे",heroDescription:"अलग पहचान वाले ब्रांड और परिष्कृत डिजिटल अनुभव—उन व्यवसायों के लिए जो अलग दिखना चाहते हैं।",startProject:"प्रोजेक्ट शुरू करें ↗",
      aboutLabel:"01 / हम कौन हैं",aboutTitle:"सामान्य से आगे।",aboutText:"KATANA डिजिटल डिज़ाइन और आधुनिक ब्रांड अनुभवों पर केंद्रित एक स्वतंत्र क्रिएटिव स्टूडियो है।",
      servicesLabel:"02 / हमारी सेवाएँ",servicesTitle:"हमारी विशेषज्ञता।",serviceWebTitle:"वेब डिज़ाइन",serviceWebText:"ब्रांड को बेहतर बनाने वाली आधुनिक और रिस्पॉन्सिव वेबसाइटें।",serviceUiTitle:"UI / UX डिज़ाइन",serviceUiText:"उपयोगकर्ता अनुभव और स्पष्टता पर आधारित सहज डिजिटल इंटरफ़ेस।",serviceBrandTitle:"ब्रांड पहचान",serviceBrandText:"ब्रांड के व्यक्तित्व और मूल्य बताने वाली विशिष्ट दृश्य पहचान।",
      workLabel:"03 / चुनिंदा काम",workTitle:"हमारा पोर्टफ़ोलियो।",filterAll:"सभी प्रोजेक्ट",categoryLogo:"लोगो",categoryBrand:"ब्रांड पहचान",categoryWeb:"वेब डिज़ाइन",categoryBanner:"बैनर",categoryPackaging:"पैकेजिंग",categoryOther:"अन्य",portfolioEmpty:"इस श्रेणी में अभी कोई काम नहीं है।",
      locationLabel:"04 / हमारा स्थान",locationTitle:"मैनहैटन बीच, कैलिफ़ोर्निया।",locationText:"KATANA Studio — मैनहैटन बीच, कैलिफ़ोर्निया, संयुक्त राज्य।",locationMapLink:"मानचित्र पर क्षेत्र देखें ↗",
      contactLabel:"05 / संपर्क करें",contactTitle1:"आइए कुछ",contactTitle2:"शानदार बनाएँ।",contactText:"क्या आपके पास कोई प्रोजेक्ट है? आइए उसे साकार करें।",contactCta:"स्टूडियो से संपर्क करें ↗",footerBrand:"KATANA क्रिएटिव स्टूडियो",footerTagline:"सटीकता से निर्मित ©"
    },
    es:{
      pageTitle:"KATANA Studio | Identidad de marca y diseño web",metaDescription:"KATANA Studio — identidad de marca premium, diseño gráfico y experiencias web adaptables.",
      navAbout:"Estudio",navServices:"Servicios",navWork:"Proyectos",navLocation:"Ubicación",navContact:"Contacto",eyebrow:"ESTUDIO CREATIVO INDEPENDIENTE",heroLine1:"DISEÑO",heroLine2:"QUE",heroLine3:"PERDURA",heroDescription:"Identidades de marca distintivas y experiencias digitales refinadas para negocios que quieren destacar.",startProject:"INICIAR UN PROYECTO ↗",
      aboutLabel:"01 / QUIÉNES SOMOS",aboutTitle:"Más allá de lo común.",aboutText:"KATANA es un estudio creativo independiente centrado en el diseño digital y las experiencias de marca contemporáneas.",
      servicesLabel:"02 / QUÉ HACEMOS",servicesTitle:"Nuestra especialidad.",serviceWebTitle:"Diseño web",serviceWebText:"Sitios web modernos, adaptables y memorables que impulsan las marcas.",serviceUiTitle:"Diseño UI / UX",serviceUiText:"Interfaces digitales intuitivas centradas en la experiencia de usuario y la claridad.",serviceBrandTitle:"Identidad de marca",serviceBrandText:"Identidades visuales distintivas que comunican personalidad y valor.",
      workLabel:"03 / TRABAJOS DESTACADOS",workTitle:"Nuestro portafolio.",filterAll:"Todos los proyectos",categoryLogo:"Logotipo",categoryBrand:"Identidad de marca",categoryWeb:"Diseño web",categoryBanner:"Banner",categoryPackaging:"Empaque",categoryOther:"Otros",portfolioEmpty:"Todavía no hay proyectos en esta categoría.",
      locationLabel:"04 / UBICACIÓN",locationTitle:"Manhattan Beach, California.",locationText:"KATANA Studio — Manhattan Beach, California, Estados Unidos.",locationMapLink:"VER LA ZONA EN EL MAPA ↗",
      contactLabel:"05 / HABLEMOS",contactTitle1:"Creemos",contactTitle2:"algo extraordinario.",contactText:"¿Tienes un proyecto en mente? Hagámoslo realidad.",contactCta:"CONTACTAR CON EL ESTUDIO ↗",footerBrand:"ESTUDIO CREATIVO KATANA",footerTagline:"CREADO CON PRECISIÓN ©"
    },
    fr:{
      pageTitle:"KATANA Studio | Identité de marque et design web",metaDescription:"KATANA Studio — identité de marque haut de gamme, design graphique et expériences web adaptatives.",
      navAbout:"Studio",navServices:"Services",navWork:"Réalisations",navLocation:"Localisation",navContact:"Contact",eyebrow:"STUDIO CRÉATIF INDÉPENDANT",heroLine1:"UN DESIGN",heroLine2:"QUI",heroLine3:"DURE",heroDescription:"Des identités de marque singulières et des expériences numériques raffinées pour les entreprises qui veulent se distinguer.",startProject:"DÉMARRER UN PROJET ↗",
      aboutLabel:"01 / QUI SOMMES-NOUS",aboutTitle:"Au-delà de l'ordinaire.",aboutText:"KATANA est un studio créatif indépendant spécialisé dans le design numérique et les expériences de marque contemporaines.",
      servicesLabel:"02 / NOS SERVICES",servicesTitle:"Notre expertise.",serviceWebTitle:"Design web",serviceWebText:"Des sites modernes, adaptatifs et mémorables qui valorisent les marques.",serviceUiTitle:"Design UI / UX",serviceUiText:"Des interfaces intuitives conçues autour de l'expérience utilisateur et de la clarté.",serviceBrandTitle:"Identité de marque",serviceBrandText:"Des identités visuelles distinctives qui expriment la personnalité et la valeur.",
      workLabel:"03 / PROJETS CHOISIS",workTitle:"Notre portfolio.",filterAll:"Tous les projets",categoryLogo:"Logo",categoryBrand:"Identité de marque",categoryWeb:"Design web",categoryBanner:"Bannière",categoryPackaging:"Packaging",categoryOther:"Autre",portfolioEmpty:"Aucun projet dans cette catégorie pour le moment.",
      locationLabel:"04 / LOCALISATION",locationTitle:"Manhattan Beach, Californie.",locationText:"KATANA Studio — Manhattan Beach, Californie, États-Unis.",locationMapLink:"VOIR LA ZONE SUR LA CARTE ↗",
      contactLabel:"05 / CONTACT",contactTitle1:"Créons",contactTitle2:"quelque chose d'unique.",contactText:"Vous avez un projet en tête ? Donnons-lui vie.",contactCta:"CONTACTER LE STUDIO ↗",footerBrand:"STUDIO CRÉATIF KATANA",footerTagline:"CONÇU AVEC PRÉCISION ©"
    },
    ru:{
      pageTitle:"KATANA Studio | Фирменный стиль и веб-дизайн",metaDescription:"KATANA Studio — премиальная айдентика, графический дизайн и адаптивные веб-проекты.",
      navAbout:"О студии",navServices:"Услуги",navWork:"Работы",navLocation:"Местоположение",navContact:"Контакты",eyebrow:"НЕЗАВИСИМАЯ КРЕАТИВНАЯ СТУДИЯ",heroLine1:"ДИЗАЙН,",heroLine2:"КОТОРЫЙ",heroLine3:"ОСТАЁТСЯ",heroDescription:"Выразительная айдентика и продуманный цифровой опыт для брендов, которые хотят выделяться.",startProject:"НАЧАТЬ ПРОЕКТ ↗",
      aboutLabel:"01 / О СТУДИИ",aboutTitle:"За пределами обычного.",aboutText:"KATANA — независимая креативная студия, специализирующаяся на цифровом дизайне и современных брендах.",
      servicesLabel:"02 / ЧТО МЫ ДЕЛАЕМ",servicesTitle:"Наша экспертиза.",serviceWebTitle:"Веб-дизайн",serviceWebText:"Современные адаптивные сайты, усиливающие ценность бренда.",serviceUiTitle:"UI / UX дизайн",serviceUiText:"Понятные цифровые интерфейсы с фокусом на пользовательский опыт.",serviceBrandTitle:"Фирменный стиль",serviceBrandText:"Уникальная визуальная идентичность, передающая характер и ценность бренда.",
      workLabel:"03 / ИЗБРАННЫЕ РАБОТЫ",workTitle:"Наше портфолио.",filterAll:"Все проекты",categoryLogo:"Логотип",categoryBrand:"Айдентика",categoryWeb:"Веб-дизайн",categoryBanner:"Баннер",categoryPackaging:"Упаковка",categoryOther:"Другое",portfolioEmpty:"В этой категории пока нет работ.",
      locationLabel:"04 / МЕСТОПОЛОЖЕНИЕ",locationTitle:"Манхэттен-Бич, Калифорния.",locationText:"KATANA Studio — Манхэттен-Бич, Калифорния, США.",locationMapLink:"ПОСМОТРЕТЬ НА КАРТЕ ↗",
      contactLabel:"05 / СВЯЗАТЬСЯ",contactTitle1:"Давайте создадим",contactTitle2:"нечто особенное.",contactText:"Есть идея проекта? Давайте воплотим её в жизнь.",contactCta:"СВЯЗАТЬСЯ СО СТУДИЕЙ ↗",footerBrand:"КРЕАТИВНАЯ СТУДИЯ KATANA",footerTagline:"СОЗДАНО С ТОЧНОСТЬЮ ©"
    },
    sv:{
      pageTitle:"KATANA Studio | Varumärkesidentitet och webbdesign",metaDescription:"KATANA Studio — exklusiv varumärkesidentitet, grafisk design och responsiva webbupplevelser.",
      navAbout:"Om oss",navServices:"Tjänster",navWork:"Arbeten",navLocation:"Plats",navContact:"Kontakt",eyebrow:"OBEROENDE KREATIV STUDIO",heroLine1:"DESIGN",heroLine2:"SOM",heroLine3:"BESTÅR",heroDescription:"Särpräglade varumärkesidentiteter och genomarbetade digitala upplevelser för företag som vill sticka ut.",startProject:"STARTA ETT PROJEKT ↗",
      aboutLabel:"01 / VILKA VI ÄR",aboutTitle:"Bortom det vanliga.",aboutText:"KATANA är en oberoende kreativ studio med fokus på digital design och moderna varumärkesupplevelser.",
      servicesLabel:"02 / VAD VI GÖR",servicesTitle:"Vår expertis.",serviceWebTitle:"Webbdesign",serviceWebText:"Moderna, responsiva och minnesvärda webbplatser som lyfter varumärken.",serviceUiTitle:"UI / UX-design",serviceUiText:"Intuitiva digitala gränssnitt med fokus på användarupplevelse och tydlighet.",serviceBrandTitle:"Varumärkesidentitet",serviceBrandText:"Särpräglade visuella identiteter som förmedlar personlighet och värde.",
      workLabel:"03 / UTVALDA ARBETEN",workTitle:"Vår portfolio.",filterAll:"Alla projekt",categoryLogo:"Logotyp",categoryBrand:"Varumärkesidentitet",categoryWeb:"Webbdesign",categoryBanner:"Banner",categoryPackaging:"Förpackning",categoryOther:"Övrigt",portfolioEmpty:"Det finns inga arbeten i den här kategorin ännu.",
      locationLabel:"04 / PLATS",locationTitle:"Manhattan Beach, Kalifornien.",locationText:"KATANA Studio — Manhattan Beach, Kalifornien, USA.",locationMapLink:"VISA OMRÅDET PÅ KARTAN ↗",
      contactLabel:"05 / KONTAKT",contactTitle1:"Låt oss skapa",contactTitle2:"något fantastiskt.",contactText:"Har du ett projekt i åtanke? Låt oss förverkliga det.",contactCta:"KONTAKTA STUDION ↗",footerBrand:"KATANA KREATIVA STUDIO",footerTagline:"SKAPAT MED PRECISION ©"
    },
    zh:{
      pageTitle:"KATANA Studio | 品牌形象与网页设计",metaDescription:"KATANA Studio — 高端品牌形象、平面设计与响应式网页体验。",
      navAbout:"关于我们",navServices:"服务",navWork:"作品",navLocation:"位置",navContact:"联系",eyebrow:"独立创意工作室",heroLine1:"经得起",heroLine2:"时间考验的",heroLine3:"设计",heroDescription:"为追求与众不同的企业打造鲜明品牌形象与精致数字体验。",startProject:"开始项目 ↗",
      aboutLabel:"01 / 关于我们",aboutTitle:"超越平凡。",aboutText:"KATANA 是一家专注于数字设计与现代品牌体验的独立创意工作室。",
      servicesLabel:"02 / 我们的服务",servicesTitle:"专业领域。",serviceWebTitle:"网页设计",serviceWebText:"现代、响应式且令人印象深刻的网站，提升品牌价值。",serviceUiTitle:"UI / UX 设计",serviceUiText:"以用户体验和清晰易用为核心的直观数字界面。",serviceBrandTitle:"品牌形象",serviceBrandText:"传达品牌个性与价值的独特视觉形象。",
      workLabel:"03 / 精选作品",workTitle:"作品集。",filterAll:"全部项目",categoryLogo:"标志",categoryBrand:"品牌形象",categoryWeb:"网页设计",categoryBanner:"横幅",categoryPackaging:"包装",categoryOther:"其他",portfolioEmpty:"此类别暂时没有作品。",
      locationLabel:"04 / 工作地点",locationTitle:"加利福尼亚州曼哈顿海滩。",locationText:"KATANA Studio — 美国加利福尼亚州曼哈顿海滩。",locationMapLink:"在地图上查看 ↗",
      contactLabel:"05 / 联系我们",contactTitle1:"一起创造",contactTitle2:"非凡作品。",contactText:"有项目想法吗？让我们把它变成现实。",contactCta:"联系工作室 ↗",footerBrand:"KATANA 创意工作室",footerTagline:"以精准匠心打造 ©"
    },
    de:{
      pageTitle:"KATANA Studio | Markenidentität und Webdesign",metaDescription:"KATANA Studio — hochwertige Markenidentität, Grafikdesign und responsive Web-Erlebnisse.",
      navAbout:"Über uns",navServices:"Leistungen",navWork:"Arbeiten",navLocation:"Standort",navContact:"Kontakt",eyebrow:"UNABHÄNGIGES KREATIVSTUDIO",heroLine1:"DESIGN,",heroLine2:"DAS",heroLine3:"BESTEHT",heroDescription:"Markante Markenidentitäten und anspruchsvolle digitale Erlebnisse für Unternehmen, die herausstechen möchten.",startProject:"PROJEKT STARTEN ↗",
      aboutLabel:"01 / WER WIR SIND",aboutTitle:"Mehr als gewöhnlich.",aboutText:"KATANA ist ein unabhängiges Kreativstudio mit Schwerpunkt auf digitalem Design und modernen Markenerlebnissen.",
      servicesLabel:"02 / WAS WIR TUN",servicesTitle:"Unsere Expertise.",serviceWebTitle:"Webdesign",serviceWebText:"Moderne, responsive und einprägsame Websites, die Marken stärken.",serviceUiTitle:"UI / UX Design",serviceUiText:"Intuitive digitale Oberflächen mit Fokus auf Nutzererlebnis und Klarheit.",serviceBrandTitle:"Markenidentität",serviceBrandText:"Eigenständige visuelle Identitäten, die Persönlichkeit und Wert vermitteln.",
      workLabel:"03 / AUSGEWÄHLTE ARBEITEN",workTitle:"Unser Portfolio.",filterAll:"Alle Projekte",categoryLogo:"Logo",categoryBrand:"Markenidentität",categoryWeb:"Webdesign",categoryBanner:"Banner",categoryPackaging:"Verpackung",categoryOther:"Sonstiges",portfolioEmpty:"In dieser Kategorie gibt es noch keine Arbeiten.",
      locationLabel:"04 / STANDORT",locationTitle:"Manhattan Beach, Kalifornien.",locationText:"KATANA Studio — Manhattan Beach, Kalifornien, Vereinigte Staaten.",locationMapLink:"GEBIET AUF DER KARTE ANSEHEN ↗",
      contactLabel:"05 / KONTAKT",contactTitle1:"Lassen Sie uns",contactTitle2:"etwas Großartiges schaffen.",contactText:"Haben Sie ein Projekt im Sinn? Machen wir es möglich.",contactCta:"STUDIO KONTAKTIEREN ↗",footerBrand:"KATANA KREATIVSTUDIO",footerTagline:"MIT PRÄZISION GESTALTET ©"
    },
    he:{
      pageTitle:"KATANA Studio | זהות מותג ועיצוב אתרים",metaDescription:"KATANA Studio — זהות מותג יוקרתית, עיצוב גרפי וחוויות אינטרנט רספונסיביות.",
      navAbout:"אודות",navServices:"שירותים",navWork:"עבודות",navLocation:"מיקום",navContact:"יצירת קשר",eyebrow:"סטודיו יצירתי עצמאי",heroLine1:"עיצוב",heroLine2:"שנשאר",heroLine3:"לזמן רב",heroDescription:"זהויות מותג ייחודיות וחוויות דיגיטליות מוקפדות לעסקים שרוצים לבלוט.",startProject:"התחלת פרויקט ↗",
      aboutLabel:"01 / מי אנחנו",aboutTitle:"מעבר למקובל.",aboutText:"KATANA הוא סטודיו יצירתי עצמאי המתמקד בעיצוב דיגיטלי ובחוויות מותג מודרניות.",
      servicesLabel:"02 / מה אנחנו עושים",servicesTitle:"תחומי המומחיות שלנו.",serviceWebTitle:"עיצוב אתרים",serviceWebText:"אתרים מודרניים, רספונסיביים וזכירים שמקדמים מותגים.",serviceUiTitle:"עיצוב UI / UX",serviceUiText:"ממשקים דיגיטליים אינטואיטיביים המתמקדים בחוויית משתמש ובבהירות.",serviceBrandTitle:"זהות מותג",serviceBrandText:"זהויות חזותיות ייחודיות שמבטאות אישיות וערך.",
      workLabel:"03 / עבודות נבחרות",workTitle:"תיק העבודות שלנו.",filterAll:"כל הפרויקטים",categoryLogo:"לוגו",categoryBrand:"זהות מותג",categoryWeb:"עיצוב אתרים",categoryBanner:"באנר",categoryPackaging:"אריזה",categoryOther:"אחר",portfolioEmpty:"אין עדיין עבודות בקטגוריה זו.",
      locationLabel:"04 / מיקום",locationTitle:"מנהטן ביץ׳, קליפורניה.",locationText:"KATANA Studio — מנהטן ביץ׳, קליפורניה, ארצות הברית.",locationMapLink:"הצגת האזור במפה ↗",
      contactLabel:"05 / יצירת קשר",contactTitle1:"בואו ניצור",contactTitle2:"משהו יוצא דופן.",contactText:"יש לכם רעיון לפרויקט? בואו נהפוך אותו למציאות.",contactCta:"יצירת קשר עם הסטודיו ↗",footerBrand:"סטודיו KATANA ליצירה",footerTagline:"נוצר בדיוק ©"
    }
  };
  let language=localStorage.getItem("katana_language")||"en";
  function localized(v){return v&&typeof v==="object"?(v[language]||v.en||v.fa||Object.values(v)[0]||""):(v||"");}
  function safe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function slugify(v){return String(v).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70)||("project-"+Date.now());}
  function setStatus(v){$("form-status").textContent=v||"";}
  const localizedBrand={fa:"کاتانا",en:"KATANA",ja:"カタナ",ko:"카타나",ar:"كاتانا",hi:"कटाना",es:"KATANA",fr:"KATANA",ru:"КАТАНА",sv:"KATANA",zh:"KATANA",de:"KATANA",he:"קטאנה"};
  function setLanguage(lang){
    const supported=Object.prototype.hasOwnProperty.call(localizedBrand,lang);
    language=supported?lang:"en";
    const page={...pageText.en,...(pageText[language]||{})};
    const rtl=["fa","ar","he"].includes(language);
    localStorage.setItem("katana_language",language);
    document.documentElement.lang=language;document.documentElement.dir=rtl?"rtl":"ltr";
    document.body.lang=language;document.body.dir=rtl?"rtl":"ltr";
    if(typeof translateSettings==="function")translateSettings();
    const localizedLogo=$("localized-brand");if(localizedLogo){localizedLogo.textContent=localizedBrand[language]||"KATANA";localizedLogo.lang=language;localizedLogo.dir=rtl?"rtl":"ltr";}
    document.title=page.pageTitle;
    const setMeta=(selector,value)=>{const el=document.querySelector(selector);if(el&&typeof value==="string")el.setAttribute("content",value);};
    setMeta('meta[name="description"]',page.metaDescription);
    setMeta('meta[property="og:title"]',page.pageTitle);setMeta('meta[property="og:description"]',page.metaDescription);
    setMeta('meta[name="twitter:title"]',page.pageTitle);setMeta('meta[name="twitter:description"]',page.metaDescription);
    document.querySelectorAll("[data-page-i18n]").forEach(el=>{const value=page[el.dataset.pageI18n];if(typeof value==="string")el.textContent=value;});
    document.querySelectorAll("[data-page-i18n-placeholder]").forEach(el=>{const value=page[el.dataset.pageI18nPlaceholder];if(typeof value==="string")el.setAttribute("placeholder",value);});
    document.querySelectorAll("[data-page-i18n-aria-label]").forEach(el=>{const value=page[el.dataset.pageI18nAriaLabel];if(typeof value==="string")el.setAttribute("aria-label",value);});
    document.querySelectorAll("[data-page-i18n-title]").forEach(el=>{const value=page[el.dataset.pageI18nTitle];if(typeof value==="string")el.setAttribute("title",value);});
    const nav=document.querySelector("nav");if(nav)nav.setAttribute("aria-label",({fa:"ناوبری اصلی",ja:"メインナビゲーション",ko:"기본 탐색",ar:"التنقل الرئيسي",hi:"मुख्य नेविगेशन",es:"Navegación principal",fr:"Navigation principale",ru:"Основная навигация",sv:"Huvudnavigation",zh:"主导航",de:"Hauptnavigation",he:"ניווט ראשי"})[language]||"Main navigation");
    const languageSelect=$("site-language");if(languageSelect)languageSelect.value=language;
    if(settingsTrigger)settingsTrigger.setAttribute("aria-label",({fa:"باز کردن تنظیمات سایت",ja:"サイト設定を開く",ko:"사이트 설정 열기",ar:"فتح إعدادات الموقع",hi:"साइट सेटिंग खोलें",es:"Abrir ajustes del sitio",fr:"Ouvrir les paramètres du site",ru:"Открыть настройки сайта",sv:"Öppna webbplatsinställningar",zh:"打开网站设置",de:"Website-Einstellungen öffnen",he:"פתיחת הגדרות האתר"})[language]||"Open site settings");
    const closeLabels={fa:"بستن جزئیات پروژه",en:"Close project details",ja:"プロジェクト詳細を閉じる",ko:"프로젝트 세부정보 닫기",ar:"إغلاق تفاصيل المشروع",hi:"प्रोजेक्ट विवरण बंद करें",es:"Cerrar detalles del proyecto",fr:"Fermer les détails du projet",ru:"Закрыть сведения о проекте",sv:"Stäng projektdetaljer",zh:"关闭项目详情",de:"Projektdetails schließen",he:"סגירת פרטי הפרויקט"};
    const projectClose=$("project-detail-close");if(projectClose)projectClose.setAttribute("aria-label",closeLabels[language]||closeLabels.en);
    const mapFrame=$("location-map-frame");if(mapFrame)mapFrame.title=({fa:"نقشه موقعیت استودیو KATANA",ja:"KATANA Studio の地図",ar:"خريطة موقع استوديو KATANA",de:"Karte des KATANA Studios",fr:"Carte du studio KATANA",es:"Mapa del estudio KATANA",zh:"KATANA Studio 地图"})[language]||"KATANA Studio map";
    if(typeof renderProductCategoryOptions==="function")renderProductCategoryOptions();
    render();if(typeof applySiteSettings==="function")applySiteSettings();
  }

  const settingText={
    en:{settingsTitle:"Settings",settingsIntro:"Control your browsing experience and reach every site section.",quickAccess:"Quick access",aboutLink:"About the studio ↗",servicesLink:"Services ↗",portfolioLink:"Portfolio ↗",locationLink:"Location ↗",contactLink:"Contact ↗",adminLink:"Portfolio manager ↗",adminLoginLink:"Administrator sign-in / create account ↗",languageSettings:"Language",appearance:"Appearance",accentColor:"Accent color",textSize:"Text size",highContrast:"Higher contrast",reduceMotion:"Reduce motion",privacyDevice:"Device preferences",deviceNote:"Your display preferences are saved on this device only.",resetSettings:"Reset preferences",saved:"Preferences saved on this device.",resetDone:"Preferences reset."},
    fa:{settingsTitle:"تنظیمات",settingsIntro:"تجربه نمایش سایت را تنظیم کنید و به همه بخش‌ها دسترسی داشته باشید.",quickAccess:"دسترسی سریع",aboutLink:"درباره استودیو ↗",servicesLink:"خدمات ↗",portfolioLink:"نمونه‌کارها ↗",locationLink:"موقعیت مکانی ↗",contactLink:"تماس ↗",adminLink:"مدیریت نمونه‌کارها ↗",adminLoginLink:"ورود مدیر / ساخت حساب ↗",languageSettings:"زبان",appearance:"ظاهر سایت",accentColor:"رنگ تأکیدی",textSize:"اندازه نوشته",highContrast:"کنتراست بیشتر",reduceMotion:"کاهش حرکت و انیمیشن",privacyDevice:"تنظیمات این دستگاه",deviceNote:"تنظیمات ظاهری فقط روی همین دستگاه ذخیره می‌شوند.",resetSettings:"بازنشانی تنظیمات",saved:"تنظیمات روی این دستگاه ذخیره شد.",resetDone:"تنظیمات بازنشانی شد."},
    ja:{settingsTitle:"設定",settingsIntro:"表示方法を調整し、サイト内の各セクションへ移動できます。",quickAccess:"クイックアクセス",aboutLink:"スタジオについて ↗",servicesLink:"サービス ↗",portfolioLink:"ポートフォリオ ↗",locationLink:"所在地 ↗",contactLink:"お問い合わせ ↗",adminLink:"作品管理 ↗",adminLoginLink:"管理者ログイン・アカウント作成 ↗",languageSettings:"言語",appearance:"外観",accentColor:"アクセントカラー",textSize:"文字サイズ",highContrast:"コントラストを高める",reduceMotion:"アニメーションを減らす",privacyDevice:"この端末の設定",deviceNote:"表示設定はこの端末にのみ保存されます。",resetSettings:"設定をリセット",saved:"この端末に設定を保存しました。",resetDone:"設定をリセットしました。"}
  };

  const extraPageText={
    hi:{profileLabel:"01 / रचनात्मक प्रोफ़ाइल",navProfile:"प्रोफ़ाइल",navAbout:"हमारे बारे में",navServices:"सेवाएँ",navWork:"कार्य",navLocation:"स्थान",navContact:"संपर्क",eyebrow:"स्वतंत्र रचनात्मक स्टूडियो",heroLine1:"डिज़ाइन",heroLine2:"के साथ",heroLine3:"सटीकता",heroDescription:"रणनीतिक सोच और परिष्कृत सौंदर्य के साथ प्रभावशाली डिजिटल अनुभव बनाते हैं।",startProject:"प्रोजेक्ट शुरू करें ↗",aboutTitle:"सामान्य से आगे।",aboutText:"KATANA डिजिटल डिज़ाइन और आधुनिक ब्रांड अनुभवों पर केंद्रित स्वतंत्र स्टूडियो है।",servicesTitle:"हमारी विशेषज्ञता।",serviceWebTitle:"वेब डिज़ाइन",serviceUiTitle:"UI / UX डिज़ाइन",serviceBrandTitle:"ब्रांड पहचान",workTitle:"हमारा पोर्टफोलियो।",managePortfolio:"पोर्टफोलियो प्रबंधित करें",filterAll:"सभी प्रोजेक्ट",categoryLogo:"लोगो",categoryBrand:"ब्रांड पहचान",categoryWeb:"वेब डिज़ाइन",categoryBanner:"बैनर",categoryPackaging:"पैकेजिंग",categoryOther:"अन्य",portfolioEmpty:"इस श्रेणी में अभी कोई प्रोजेक्ट नहीं है।",locationTitle:"मैनहट्टन बीच, कैलिफ़ोर्निया।",locationText:"KATANA Studio — मैनहट्टन बीच, कैलिफ़ोर्निया, संयुक्त राज्य।",locationMapLink:"मानचित्र पर क्षेत्र देखें ↗",contactTitle1:"आइए कुछ",contactTitle2:"बेहतरीन बनाएँ।",contactText:"क्या आपके पास कोई प्रोजेक्ट है? इसे साकार करें।",contactCta:"स्टूडियो से संपर्क करें ↗",footerTagline:"सटीकता के साथ निर्मित ©"},
    es:{profileLabel:"01 / PERFIL CREATIVO",navProfile:"Perfil",navAbout:"Nosotros",navServices:"Servicios",navWork:"Trabajos",navLocation:"Ubicación",navContact:"Contacto",eyebrow:"ESTUDIO CREATIVO INDEPENDIENTE",heroLine1:"DISEÑO",heroLine2:"CON",heroLine3:"PRECISIÓN",heroDescription:"Creamos experiencias digitales con pensamiento estratégico, estética refinada y atención al detalle.",startProject:"INICIAR UN PROYECTO ↗",aboutTitle:"Más allá de lo común.",aboutText:"KATANA es un estudio creativo independiente enfocado en diseño digital y experiencias de marca.",servicesTitle:"Nuestra experiencia.",serviceWebTitle:"Diseño web",serviceUiTitle:"Diseño UI / UX",serviceBrandTitle:"Identidad de marca",workTitle:"Nuestro portafolio.",managePortfolio:"GESTIONAR PORTAFOLIO",filterAll:"Todos los proyectos",categoryLogo:"Logotipo",categoryBrand:"Identidad de marca",categoryWeb:"Diseño web",categoryBanner:"Banner",categoryPackaging:"Packaging",categoryOther:"Otros",portfolioEmpty:"Aún no hay proyectos en esta categoría.",locationTitle:"Manhattan Beach, California.",locationText:"KATANA Studio — Manhattan Beach, California, Estados Unidos.",locationMapLink:"VER ZONA EN EL MAPA ↗",contactTitle1:"Creemos",contactTitle2:"algo extraordinario.",contactText:"¿Tienes un proyecto en mente? Hagámoslo realidad.",contactCta:"CONTACTAR CON EL ESTUDIO ↗",footerTagline:"CREADO CON PRECISIÓN ©"},
    ar:{profileLabel:"٠١ / الملف الإبداعي",navProfile:"الملف الشخصي",navAbout:"من نحن",navServices:"الخدمات",navWork:"الأعمال",navLocation:"الموقع",navContact:"اتصل بنا",eyebrow:"استوديو إبداعي مستقل",heroLine1:"تصميم",heroLine2:"بدقة",heroLine3:"متناهية",heroDescription:"نصنع تجارب رقمية مميزة بفكر استراتيجي وجمال متقن واهتمام بالتفاصيل.",startProject:"ابدأ مشروعاً ↗",aboutTitle:"ما وراء المألوف.",aboutText:"KATANA استوديو إبداعي مستقل يركز على التصميم الرقمي وتجارب العلامات التجارية.",servicesTitle:"خبراتنا.",serviceWebTitle:"تصميم المواقع",serviceUiTitle:"تصميم UI / UX",serviceBrandTitle:"هوية العلامة التجارية",workTitle:"أعمالنا المختارة.",managePortfolio:"إدارة الأعمال",filterAll:"كل المشاريع",categoryLogo:"شعار",categoryBrand:"هوية العلامة",categoryWeb:"تصميم ويب",categoryBanner:"لافتة",categoryPackaging:"تغليف",categoryOther:"أخرى",portfolioEmpty:"لا توجد مشاريع في هذا التصنيف بعد.",locationTitle:"منهتن بیچ، کالیفرنیا.",locationText:"KATANA Studio — منهتن بیچ، کالیفرنیا، الولايات المتحدة.",locationMapLink:"عرض المنطقة على الخريطة ↗",contactTitle1:"لنصنع",contactTitle2:"شيئاً رائعاً.",contactText:"هل لديك مشروع؟ لنجعله حقيقة.",contactCta:"تواصل مع الاستوديو ↗",footerTagline:"صُنع بدقة ©"},
    fr:{profileLabel:"01 / PROFIL CRÉATIF",navProfile:"Profil",navAbout:"À propos",navServices:"Services",navWork:"Réalisations",navLocation:"Localisation",navContact:"Contact",eyebrow:"STUDIO CRÉATIF INDÉPENDANT",heroLine1:"CRÉER",heroLine2:"AVEC",heroLine3:"PRÉCISION",heroDescription:"Nous créons des expériences numériques grâce à une stratégie claire, une esthétique raffinée et le souci du détail.",startProject:"DÉMARRER UN PROJET ↗",aboutTitle:"Au-delà de l’ordinaire.",aboutText:"KATANA est un studio créatif indépendant spécialisé dans le design numérique et l’expérience de marque.",servicesTitle:"Notre expertise.",serviceWebTitle:"Design web",serviceUiTitle:"Design UI / UX",serviceBrandTitle:"Identité de marque",workTitle:"Nos réalisations.",managePortfolio:"GÉRER LE PORTFOLIO",filterAll:"Tous les projets",categoryLogo:"Logo",categoryBrand:"Identité de marque",categoryWeb:"Design web",categoryBanner:"Bannière",categoryPackaging:"Emballage",categoryOther:"Autre",portfolioEmpty:"Aucun projet dans cette catégorie pour le moment.",locationTitle:"Manhattan Beach, Californie.",locationText:"KATANA Studio — Manhattan Beach, Californie, États-Unis.",locationMapLink:"VOIR LA ZONE SUR LA CARTE ↗",contactTitle1:"Créons",contactTitle2:"quelque chose d’unique.",contactText:"Un projet en tête ? Réalisons-le.",contactCta:"CONTACTER LE STUDIO ↗",footerTagline:"CRÉÉ AVEC PRÉCISION ©"},
    ko:{profileLabel:"01 / 크리에이티브 프로필",navProfile:"프로필",navAbout:"소개",navServices:"서비스",navWork:"작업",navLocation:"위치",navContact:"문의",eyebrow:"독립 크리에이티브 스튜디오",heroLine1:"정교한",heroLine2:"감각의",heroLine3:"디자인",heroDescription:"전략적 사고와 세련된 미학, 디테일에 대한 집념으로 강력한 디지털 경험을 만듭니다.",startProject:"프로젝트 시작 ↗",aboutLabel:"01 / 스튜디오 소개",aboutTitle:"평범함을 넘어.",aboutText:"KATANA는 디지털 디자인과 현대적인 브랜드 경험을 만드는 독립 크리에이티브 스튜디오입니다.",servicesLabel:"02 / 제공 서비스",servicesTitle:"전문 분야.",serviceWebTitle:"웹 디자인",serviceWebText:"브랜드의 가치를 높이는 현대적이고 반응형인 웹사이트.",serviceUiTitle:"UI / UX 디자인",serviceUiText:"사용자 경험과 명확성을 중심으로 설계한 직관적인 인터페이스.",serviceBrandTitle:"브랜드 아이덴티티",serviceBrandText:"브랜드의 개성과 가치를 전달하는 독창적인 시각 아이덴티티.",workLabel:"03 / 주요 작업",workTitle:"포트폴리오.",managePortfolio:"포트폴리오 관리",filterPortfolio:"포트폴리오 필터",filterAll:"전체 프로젝트",categoryLogo:"로고",categoryBrand:"브랜드 아이덴티티",categoryWeb:"웹 디자인",categoryBanner:"배너",categoryPackaging:"패키지",categoryOther:"기타",portfolioEmpty:"이 카테고리에는 아직 프로젝트가 없습니다.",locationLabel:"04 / 위치",locationTitle:"캘리포니아주 맨해튼비치.",locationText:"KATANA Studio — 미국 캘리포니아주 맨해튼비치.",locationMapLink:"지도에서 주변 보기 ↗",contactLabel:"05 / 문의하기",contactTitle1:"함께 만들어",contactTitle2:"보겠습니다.",contactText:"프로젝트 아이디어가 있으신가요? 현실로 만들어 보세요.",contactCta:"스튜디오에 문의 ↗",footerTagline:"정밀함으로 완성 ©"},
    ru:{profileLabel:"01 / ТВОРЧЕСКИЙ ПРОФИЛЬ",navProfile:"Профиль",navAbout:"О студии",navServices:"Услуги",navWork:"Работы",navLocation:"Местоположение",navContact:"Контакты",eyebrow:"НЕЗАВИСИМАЯ КРЕАТИВНАЯ СТУДИЯ",heroLine1:"ДИЗАЙН",heroLine2:"С",heroLine3:"ТОЧНОСТЬЮ",heroDescription:"Создаём сильные цифровые решения, сочетая стратегическое мышление, утончённую эстетику и внимание к деталям.",startProject:"НАЧАТЬ ПРОЕКТ ↗",aboutLabel:"01 / О СТУДИИ",aboutTitle:"За пределами обычного.",aboutText:"KATANA — независимая креативная студия, специализирующаяся на цифровом дизайне и современном брендинге.",servicesLabel:"02 / НАШИ УСЛУГИ",servicesTitle:"Наша экспертиза.",serviceWebTitle:"Веб-дизайн",serviceWebText:"Современные адаптивные сайты, которые усиливают бренд.",serviceUiTitle:"UI / UX-дизайн",serviceUiText:"Интуитивные интерфейсы с акцентом на удобство и ясность.",serviceBrandTitle:"Айдентика бренда",serviceBrandText:"Уникальный визуальный стиль, передающий характер и ценность бренда.",workLabel:"03 / ИЗБРАННЫЕ РАБОТЫ",workTitle:"Портфолио.",managePortfolio:"УПРАВЛЕНИЕ ПОРТФОЛИО",filterPortfolio:"Фильтр портфолио",filterAll:"Все проекты",categoryLogo:"Логотип",categoryBrand:"Айдентика",categoryWeb:"Веб-дизайн",categoryBanner:"Баннер",categoryPackaging:"Упаковка",categoryOther:"Другое",portfolioEmpty:"В этой категории пока нет проектов.",locationLabel:"04 / МЕСТОПОЛОЖЕНИЕ",locationTitle:"Беверли-Хиллз, Калифорния.",locationText:"KATANA Studio — Беверли-Хиллз, Калифорния, США.",locationMapLink:"ПОСМОТРЕТЬ НА КАРТЕ ↗",contactLabel:"05 / СВЯЗАТЬСЯ",contactTitle1:"Давайте создадим",contactTitle2:"что-то выдающееся.",contactText:"Есть идея проекта? Воплотим её в жизнь.",contactCta:"СВЯЗАТЬСЯ СО СТУДИЕЙ ↗",footerTagline:"СОЗДАНО С ТОЧНОСТЬЮ ©"},
    zh:{profileLabel:"01 / 创意简介",navProfile:"简介",navAbout:"关于",navServices:"服务",navWork:"作品",navLocation:"位置",navContact:"联系",eyebrow:"独立创意工作室",heroLine1:"以设计",heroLine2:"塑造",heroLine3:"持久价值",heroDescription:"以策略思维、精致美学和对细节的专注，打造鲜明的品牌形象与数字体验。",startProject:"开始项目 ↗",aboutLabel:"01 / 关于我们",aboutTitle:"超越平凡。",aboutText:"KATANA 是一家专注于数字设计与现代品牌体验的独立创意工作室。优秀的设计不仅关乎外观，更关乎清晰、目标与影响力。",servicesLabel:"02 / 我们的服务",servicesTitle:"专业领域。",serviceWebTitle:"网页设计",serviceWebText:"提升品牌形象的现代化响应式网站。",serviceUiTitle:"UI / UX 设计",serviceUiText:"以用户体验和清晰易用为核心的数字界面。",serviceBrandTitle:"品牌识别",serviceBrandText:"传达品牌个性与价值的独特视觉形象。",workLabel:"03 / 精选作品",workTitle:"作品集。",managePortfolio:"管理作品集",filterPortfolio:"筛选作品",filterAll:"所有项目",categoryLogo:"标志设计",categoryBrand:"品牌识别",categoryWeb:"网页设计",categoryBanner:"横幅",categoryPackaging:"包装",categoryOther:"其他",portfolioEmpty:"此类别暂无项目。",locationLabel:"04 / 工作室位置",locationTitle:"工作室位置",locationText:"请在管理面板中添加工作室地址以显示准确位置。",locationMapLink:"在地图上查看 ↗",contactLabel:"05 / 联系我们",contactTitle1:"一起创造",contactTitle2:"出色的作品。",contactText:"有项目想法吗？让我们一起实现。",contactCta:"联系工作室 ↗",footerTagline:"以精准匠心打造 ©"},
    de:{profileLabel:"01 / KREATIVES PROFIL",navProfile:"Profil",navAbout:"Über uns",navServices:"Leistungen",navWork:"Projekte",navLocation:"Standort",navContact:"Kontakt",eyebrow:"UNABHÄNGIGES KREATIVSTUDIO",heroLine1:"DESIGN",heroLine2:"MIT",heroLine3:"PRÄZISION",heroDescription:"Wir gestalten unverwechselbare Markenidentitäten und anspruchsvolle digitale Erlebnisse – strategisch, klar und detailbewusst.",startProject:"PROJEKT STARTEN ↗",aboutLabel:"01 / ÜBER UNS",aboutTitle:"Mehr als gewöhnlich.",aboutText:"KATANA ist ein unabhängiges Kreativstudio für digitales Design und moderne Markenerlebnisse. Gutes Design bedeutet nicht nur Ästhetik, sondern auch Klarheit, Ziel und Wirkung.",servicesLabel:"02 / UNSERE LEISTUNGEN",servicesTitle:"Unsere Expertise.",serviceWebTitle:"Webdesign",serviceWebText:"Moderne, responsive Websites, die Marken stärken.",serviceUiTitle:"UI / UX Design",serviceUiText:"Intuitive digitale Oberflächen mit Fokus auf Nutzererlebnis und Klarheit.",serviceBrandTitle:"Markenidentität",serviceBrandText:"Eigenständige visuelle Identitäten, die Persönlichkeit und Werte vermitteln.",workLabel:"03 / AUSGEWÄHLTE ARBEITEN",workTitle:"Unser Portfolio.",managePortfolio:"PORTFOLIO VERWALTEN",filterPortfolio:"Portfolio filtern",filterAll:"Alle Projekte",categoryLogo:"Logo",categoryBrand:"Markenidentität",categoryWeb:"Webdesign",categoryBanner:"Banner",categoryPackaging:"Verpackung",categoryOther:"Sonstiges",portfolioEmpty:"In dieser Kategorie gibt es noch keine Projekte.",locationLabel:"04 / STANDORT",locationTitle:"Studio-Standort",locationText:"Bitte hinterlegen Sie die genaue Adresse im Administrationsbereich.",locationMapLink:"AUF DER KARTE ANSEHEN ↗",contactLabel:"05 / KONTAKT",contactTitle1:"Lassen Sie uns",contactTitle2:"etwas Besonderes schaffen.",contactText:"Sie haben ein Projekt im Kopf? Lassen Sie es uns verwirklichen.",contactCta:"STUDIO KONTAKTIEREN ↗",footerTagline:"Mit Präzision gestaltet ©"},
    he:{profileLabel:"01 / פרופיל יצירתי",navProfile:"פרופיל",navAbout:"אודות",navServices:"שירותים",navWork:"עבודות",navLocation:"מיקום",navContact:"יצירת קשר",eyebrow:"סטודיו יצירתי עצמאי",heroLine1:"עיצוב",heroLine2:"עם",heroLine3:"דיוק",heroDescription:"אנו יוצרים זהויות מותג ייחודיות וחוויות דיגיטליות מוקפדות באמצעות חשיבה אסטרטגית ותשומת לב לפרטים.",startProject:"התחלת פרויקט ↗",aboutLabel:"01 / אודותינו",aboutTitle:"מעבר למקובל.",aboutText:"KATANA הוא סטודיו יצירתי עצמאי המתמקד בעיצוב דיגיטלי ובחוויות מותג מודרניות. עיצוב מצוין משלב אסתטיקה, בהירות, מטרה והשפעה.",servicesLabel:"02 / השירותים שלנו",servicesTitle:"תחומי המומחיות שלנו.",serviceWebTitle:"עיצוב אתרים",serviceWebText:"אתרים מודרניים ורספונסיביים שמעצימים מותגים.",serviceUiTitle:"עיצוב UI / UX",serviceUiText:"ממשקים דיגיטליים אינטואיטיביים המתמקדים בחוויית המשתמש ובבהירות.",serviceBrandTitle:"זהות מותג",serviceBrandText:"שפה חזותית ייחודית המבטאת אישיות וערך.",workLabel:"03 / עבודות נבחרות",workTitle:"הפורטפוליו שלנו.",managePortfolio:"ניהול תיק עבודות",filterPortfolio:"סינון עבודות",filterAll:"כל הפרויקטים",categoryLogo:"לוגו",categoryBrand:"זהות מותג",categoryWeb:"עיצוב אתרים",categoryBanner:"באנר",categoryPackaging:"אריזה",categoryOther:"אחר",portfolioEmpty:"אין עדיין פרויקטים בקטגוריה זו.",locationLabel:"04 / מיקום הסטודיו",locationTitle:"מיקום הסטודיו",locationText:"יש להוסיף את כתובת הסטודיו בלוח הניהול כדי להציג מיקום מדויק.",locationMapLink:"צפייה במפה ↗",contactLabel:"05 / דברו איתנו",contactTitle1:"בואו ניצור",contactTitle2:"משהו יוצא דופן.",contactText:"יש לכם רעיון לפרויקט? בואו נהפוך אותו למציאות.",contactCta:"יצירת קשר עם הסטודיו ↗",footerTagline:"נוצר בדיוק ©"},
    sv:{profileLabel:"01 / KREATIV PROFIL",navProfile:"Profil",navAbout:"Om oss",navServices:"Tjänster",navWork:"Arbeten",navLocation:"Plats",navContact:"Kontakt",eyebrow:"OBEROENDE KREATIV STUDIO",heroLine1:"DESIGN",heroLine2:"MED",heroLine3:"PRECISION.",heroDescription:"Vi skapar starka digitala upplevelser med strategiskt tänkande, förfinad estetik och känsla för detaljer.",startProject:"STARTA ETT PROJEKT ↗",aboutLabel:"01 / OM OSS",aboutTitle:"Bortom det vanliga.",aboutText:"KATANA är en oberoende kreativ studio med fokus på digital design och moderna varumärkesupplevelser.",servicesLabel:"02 / VÅRA TJÄNSTER",servicesTitle:"Vår expertis.",serviceWebTitle:"Webbdesign",serviceWebText:"Moderna, responsiva webbplatser som lyfter varumärken.",serviceUiTitle:"UI / UX-design",serviceUiText:"Intuitiva digitala gränssnitt med fokus på användarupplevelse och tydlighet.",serviceBrandTitle:"Varumärkesidentitet",serviceBrandText:"Särpräglade visuella identiteter som förmedlar personlighet och värde.",workLabel:"03 / UTVALDA ARBETEN",workTitle:"Vår portfolio.",managePortfolio:"HANTERA PORTFÖLJ",filterPortfolio:"Filtrera portfolio",filterAll:"Alla projekt",categoryLogo:"Logotyp",categoryBrand:"Varumärkesidentitet",categoryWeb:"Webbdesign",categoryBanner:"Banner",categoryPackaging:"Förpackning",categoryOther:"Övrigt",portfolioEmpty:"Det finns ännu inga projekt i den här kategorin.",locationLabel:"04 / PLATS",locationTitle:"Manhattan Beach, Kalifornien.",locationText:"KATANA Studio — Manhattan Beach, Kalifornien, USA.",locationMapLink:"VISA OMRÅDET PÅ KARTAN ↗",contactLabel:"05 / KONTAKT",contactTitle1:"Låt oss skapa",contactTitle2:"något riktigt bra.",contactText:"Har du ett projekt i åtanke? Låt oss förverkliga det.",contactCta:"KONTAKTA STUDION ↗",footerTagline:"SKAPAT MED PRECISION ©"}
  };
  Object.entries(extraPageText).forEach(([code,dict])=>{pageText[code]={...pageText.en,...dict};labels[code]={...labels.en,all:dict.filterAll||labels.en.all,empty:dict.portfolioEmpty||labels.en.empty,about:dict.navAbout||labels.en.about,services:dict.navServices||labels.en.services,work:dict.navWork||labels.en.work,contact:dict.navContact||labels.en.contact,manage:dict.managePortfolio||labels.en.manage};});

  Object.keys(extraPageText).forEach(code=>{const names={hi:"भाषा",es:"Idioma",ar:"اللغة",fr:"Langue",ko:"언어",ru:"Язык",sv:"Språk",zh:"语言",de:"Sprache",he:"שפה"};settingText[code]={...settingText.en,languageSettings:names[code]||"Language"};});
  const localizedSupplement={
    hi:{navProfile:"प्रोफ़ाइल",navAbout:"हमारे बारे में",navServices:"सेवाएँ",navWork:"कार्य",navLocation:"स्थान",navContact:"संपर्क",serviceWebText:"ब्रांड को बेहतर बनाने वाली आधुनिक और उत्तरदायी वेबसाइटें।",serviceUiText:"उपयोगकर्ता अनुभव और स्पष्टता पर केंद्रित सहज डिजिटल इंटरफ़ेस।",serviceBrandText:"ब्रांड के व्यक्तित्व और मूल्यों को व्यक्त करने वाली विशिष्ट दृश्य पहचान।",contactLabel:"05 / संपर्क",locationLabel:"04 / स्थान"},
    es:{navProfile:"Perfil",serviceWebText:"Sitios web modernos y adaptables que impulsan las marcas.",serviceUiText:"Interfaces digitales intuitivas centradas en la experiencia de usuario y la claridad.",serviceBrandText:"Identidades visuales distintivas que comunican personalidad y valor.",contactLabel:"05 / CONTACTO"},
    ar:{navProfile:"الملف الشخصي",serviceWebText:"مواقع حديثة ومتجاوبة تعزز حضور العلامات التجارية.",serviceUiText:"واجهات رقمية سهلة تركز على تجربة المستخدم والوضوح.",serviceBrandText:"هويات بصرية مميزة تعبر عن شخصية العلامة وقيمتها.",locationTitle:"مانهاتن بيتش، كاليفورنيا.",locationText:"KATANA Studio — مانهاتن بيتش، كاليفورنيا، الولايات المتحدة.",contactLabel:"٠٥ / تواصل معنا"},
    fr:{navProfile:"Profil",serviceWebText:"Des sites modernes et adaptatifs qui valorisent les marques.",serviceUiText:"Des interfaces intuitives centrées sur l’expérience utilisateur et la clarté.",serviceBrandText:"Des identités visuelles distinctives qui expriment personnalité et valeurs.",contactLabel:"05 / CONTACT"},
    ko:{serviceWebText:"브랜드 가치를 높이는 현대적이고 반응형인 웹사이트.",serviceUiText:"사용자 경험과 명확성을 중심으로 설계한 직관적인 디지털 인터페이스.",serviceBrandText:"브랜드의 개성과 가치를 전달하는 독창적인 시각 아이덴티티.",locationTitle:"캘리포니아주 맨해튼비치.",locationText:"KATANA Studio — 미국 캘리포니아주 맨해튼비치."},
    ru:{navProfile:"Профиль",locationTitle:"Манхэттен-Бич, Калифорния.",locationText:"KATANA Studio — Манхэттен-Бич, Калифорния, США."},
    sv:{navProfile:"Profil",serviceWebText:"Moderna, responsiva webbplatser som stärker varumärken.",serviceUiText:"Intuitiva digitala gränssnitt med fokus på användarupplevelse och tydlighet.",serviceBrandText:"Särpräglade visuella identiteter som förmedlar personlighet och värde."},
    zh:{navProfile:"简介",serviceWebText:"提升品牌形象的现代化响应式网站。",serviceUiText:"以用户体验和清晰易用为核心的直观数字界面。",serviceBrandText:"传达品牌个性与价值的独特视觉形象。"},
    de:{navProfile:"Profil",serviceWebText:"Moderne, responsive Websites, die Marken stärken.",serviceUiText:"Intuitive digitale Oberflächen mit Fokus auf Nutzererlebnis und Klarheit.",serviceBrandText:"Eigenständige visuelle Identitäten, die Persönlichkeit und Werte vermitteln."},
    he:{navProfile:"פרופיל",serviceWebText:"אתרים מודרניים ורספונסיביים שמחזקים מותגים.",serviceUiText:"ממשקים דיגיטליים אינטואיטיביים המתמקדים בחוויית המשתמש ובבהירות.",serviceBrandText:"זהויות חזותיות ייחודיות המבטאות אישיות וערך."}
  };
  Object.entries(localizedSupplement).forEach(([code,dict])=>Object.assign(pageText[code],dict));
  const basePageText=Object.fromEntries(Object.entries(pageText).map(([code,dict])=>[code,{...dict}]));
  const settingsPanel=$("site-settings"),settingsTrigger=$("settings-trigger"),settingsBackdrop=$("settings-backdrop");
  const defaultPrefs={accent:"#c62828",density:"1",contrast:false,motion:false};
  let prefs={...defaultPrefs};
  try{prefs={...defaultPrefs,...JSON.parse(localStorage.getItem("katana_preferences")||"{}")};}catch(_){}
  function applyPrefs(){
    document.documentElement.style.setProperty("--red",prefs.accent);
    document.documentElement.style.fontSize=(Number(prefs.density)||1)*100+"%";
    document.body.classList.toggle("high-contrast",!!prefs.contrast);
    document.documentElement.classList.toggle("reduce-motion",!!prefs.motion);
    $("setting-accent").value=prefs.accent;$("setting-density").value=prefs.density;
    $("setting-contrast").checked=!!prefs.contrast;$("setting-motion").checked=!!prefs.motion;
  }
  function savePrefs(message){
    localStorage.setItem("katana_preferences",JSON.stringify(prefs));applyPrefs();
    $("settings-saved").textContent=message||settingText[language].saved;
  }
  function openSettings(){
    settingsBackdrop.hidden=false;settingsPanel.classList.add("open");settingsPanel.setAttribute("aria-hidden","false");
    settingsTrigger.setAttribute("aria-expanded","true");document.body.classList.add("modal-open");
    $("settings-close").focus();
  }
  function closeSettings(){
    settingsPanel.classList.remove("open");settingsPanel.setAttribute("aria-hidden","true");
    settingsTrigger.setAttribute("aria-expanded","false");settingsBackdrop.hidden=true;
    if(modal.hidden)document.body.classList.remove("modal-open");settingsTrigger.focus();
  }
  function translateSettings(){
    document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(settingText[language][key])el.textContent=settingText[language][key];});
    document.querySelectorAll("[data-language]").forEach(btn=>btn.classList.toggle("active",btn.dataset.language===language));
  }
  settingsTrigger.addEventListener("click",openSettings);
  $("settings-close").addEventListener("click",closeSettings);
  settingsBackdrop.addEventListener("click",closeSettings);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&settingsPanel.classList.contains("open"))closeSettings();});
  settingsPanel.querySelectorAll("[data-language]").forEach(btn=>btn.addEventListener("click",()=>{setLanguage(btn.dataset.language);translateSettings();renderProductCategoryOptions();}));
  $("setting-accent").addEventListener("change",e=>{prefs.accent=e.target.value;savePrefs();});
  $("setting-density").addEventListener("change",e=>{prefs.density=e.target.value;savePrefs();});
  $("setting-contrast").addEventListener("change",e=>{prefs.contrast=e.target.checked;savePrefs();});
  $("setting-motion").addEventListener("change",e=>{prefs.motion=e.target.checked;savePrefs();});
  $("settings-reset").addEventListener("click",()=>{prefs={...defaultPrefs};savePrefs(settingText[language].resetDone);});
  $("settings-admin").addEventListener("click",()=>{closeSettings();openModal();});
  $("settings-admin-login").addEventListener("click",()=>{closeSettings();openModal();showLogin();$("admin-email").focus();});
  settingsPanel.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>closeSettings()));
  applyPrefs();translateSettings();

  function portfolioCategoryConfig(){return normalizePortfolioCategories(siteSettings.portfolioCategories||{});}
  function normalizePortfolioGroup(value){
    const raw=value&&typeof value==="object"?(value.en||Object.values(value)[0]):value;
    if(categories.includes(raw))return raw;
    if(["Logo","Brand Identity","Banner","Packaging","Other","Graphic Design","Design"].includes(raw))return "graphic-design";
    if(["Web Design","Website","Websites","UI/UX Design"].includes(raw))return "websites";
    return "graphic-design";
  }
  function projectFromRow(r){
    const categoryKey=normalizePortfolioGroup(r.category),config=portfolioCategoryConfig();
    return {id:r.id,title:localized(r.title),titleData:r.title,category:localized(config[categoryKey].title),categoryKey,description:localized(r.description),descriptionData:r.description,image:r.cover_image||"",images:Array.isArray(r.images)?r.images:[],sourceCoverPath:r.original_cover_path||"",sourceImagesPaths:Array.isArray(r.original_images_paths)?r.original_images_paths:[],watermarkVersion:Number(r.watermark_version)||0,contactLink:r.contact_link||"",featured:!!r.is_featured,showIn3d:!!r.show_in_3d,sortOrder:Number(r.sort_order)||0,createdAt:r.created_at||"",slug:r.slug};
  }
  let activePortfolioCategory="all";
  function renderPortfolioTabs(config,ui){
    const tabs=$("portfolio-tabs"),filter=$("portfolio-filter");if(!tabs||!filter)return;
    const enabled=categories.filter(id=>config[id]?.enabled!==false);
    filter.innerHTML='<option value="all">'+safe(ui.all)+'</option>'+enabled.map(id=>'<option value="'+id+'">'+safe(localized(config[id].title))+'</option>').join("");
    if(activePortfolioCategory!=="all"&&!enabled.includes(activePortfolioCategory))activePortfolioCategory="all";
    filter.value=activePortfolioCategory;
    tabs.innerHTML='<button type="button" aria-pressed="'+(activePortfolioCategory==="all")+'" class="portfolio-tab '+(activePortfolioCategory==="all"?"active":"")+'" data-portfolio-category="all">'+safe(ui.all)+' <span>'+projects.length+'</span></button>'+enabled.map(id=>{const count=projects.filter(p=>p.categoryKey===id).length;return '<button type="button" aria-pressed="'+(activePortfolioCategory===id)+'" class="portfolio-tab '+(activePortfolioCategory===id?"active":"")+'" data-portfolio-category="'+id+'">'+safe(localized(config[id].title))+' <span>'+count+'</span></button>';}).join("");
    const projectSelect=$("project-category");if(projectSelect){const selected=projectSelect.value;projectSelect.innerHTML=categories.map(id=>'<option value="'+id+'">'+safe(localized(config[id].title))+'</option>').join("");if(enabled.includes(selected))projectSelect.value=selected;}
    const configSelect=$("portfolio-category-config-select");if(configSelect){const selected=configSelect.value;configSelect.innerHTML=categories.map(id=>'<option value="'+id+'">'+safe(localized(config[id].title))+'</option>').join("");if(categories.includes(selected))configSelect.value=selected;}
  }
  function portfolioContactHref(value){const raw=String(value||"").trim();if(!raw)return "";if(/^https?:\/\//i.test(raw))return raw;if(/^mailto:/i.test(raw)||/^tel:/i.test(raw))return raw;if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw))return "mailto:"+raw;if(/^\+?[\d\s().-]{7,}$/.test(raw))return "tel:"+raw.replace(/[^\d+]/g,"");if(/^(www\.)?[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(raw))return "https://"+raw;return "";}
  function openProjectDetail(project){
    const modal=$("project-detail-modal"),content=$("project-detail-content");if(!modal||!content)return;
    const group=portfolioCategoryConfig()[project.categoryKey],images=[project.image,...project.images].filter((url,index,all)=>url&&all.indexOf(url)===index);
    const contactHref=portfolioContactHref(project.contactLink);
    const moreLabel=language==="fa"?"سایر نمونه‌کارها":language==="ja"?"その他の作品":language==="ar"?"أعمال أخرى":language==="de"?"Weitere Arbeiten":language==="fr"?"Autres projets":language==="es"?"Otros trabajos":language==="zh"?"更多作品":"MORE SELECTED WORK";
    const related=[...projects,...productRows.filter(item=>item.status==="published").map(productAsPortfolioItem)].filter(item=>item.id!==project.id);
    const relatedHtml=related.length?'<section class="project-detail-related"><h3>'+safe(moreLabel)+'</h3><div class="project-detail-related-grid">'+related.map(item=>{const thumb=item.image||(item.images||[])[0]||"";return '<button type="button" class="project-detail-related-item" data-related-showcase="'+safe(item.id)+'">'+(thumb?'<img src="'+safe(thumb)+'" alt="" loading="lazy">':'<span class="project-detail-related-art">刀</span>')+'<span>'+safe(item.title)+'</span></button>';}).join("")+'</div></section>':"";
    content.innerHTML='<div class="project-detail-kicker">KATANA STUDIO / '+safe(localized(group.title))+'</div><h2 id="project-detail-title">'+safe(project.title)+'</h2><p class="project-detail-description">'+safe(project.description)+'</p>'+(contactHref?'<a class="project-contact-link" href="'+safe(contactHref)+'" target="_blank" rel="noopener noreferrer">'+safe(project.contactLink)+' ↗</a>':'')+(images.length?'<div class="project-detail-gallery">'+images.map((url,i)=>'<img src="'+safe(url)+'" alt="'+safe(project.title)+' — '+(i+1)+'" loading="lazy">').join("")+'</div>':'<div class="project-detail-art">刀</div>')+relatedHtml;
    if(!content.dataset.relatedBound){content.addEventListener("click",event=>{const button=event.target.closest("[data-related-showcase]");if(!button)return;const next=heroShowcaseItems.find(item=>item.id===button.dataset.relatedShowcase);if(next)openProjectDetail(next);});content.dataset.relatedBound="1";}
    modal.hidden=false;document.body.classList.add("modal-open");$("project-detail-close").focus();
  }
  function closeProjectDetail(){const modal=$("project-detail-modal");if(modal){modal.hidden=true;document.body.classList.remove("modal-open");}}
  const showcaseText={
    en:{title:"KATANA / SELECTED WORK",mode:"3D PORTFOLIO LOOP",hint:"TAP A PROJECT TO EXPLORE",cards:{business:"BUSINESS CARD",interior:"INTERIOR DESIGN",banner:"PROMOTIONAL BANNER",signage:"SHOP SIGNAGE"}},
    fa:{title:"KATANA / آثار منتخب",mode:"نمایش سه‌بعدی نمونه‌کارها",hint:"برای مشاهده، یک پروژه را لمس کنید",cards:{business:"کارت ویزیت",interior:"طراحی داخلی",banner:"بنر تبلیغاتی",signage:"تابلو و سردر"}},
    ja:{title:"KATANA / 作品",mode:"3D ポートフォリオ",hint:"作品をタップして詳細を見る",cards:{business:"名刺デザイン",interior:"インテリア",banner:"プロモーションバナー",signage:"店舗サイン"}},
    ko:{title:"KATANA / 주요 작업",mode:"3D 포트폴리오",hint:"프로젝트를 눌러 자세히 보기",cards:{business:"명함 디자인",interior:"인테리어",banner:"프로모션 배너",signage:"매장 간판"}},
    ar:{title:"KATANA / أعمال مختارة",mode:"معرض أعمال ثلاثي الأبعاد",hint:"اضغط على مشروع لاستكشافه",cards:{business:"بطاقة عمل",interior:"تصميم داخلي",banner:"لافتة ترويجية",signage:"لافتة متجر"}},
    hi:{title:"KATANA / चुनिंदा काम",mode:"3D पोर्टफ़ोलियो",hint:"देखने के लिए किसी प्रोजेक्ट पर टैप करें",cards:{business:"बिज़नेस कार्ड",interior:"इंटीरियर डिज़ाइन",banner:"प्रमोशनल बैनर",signage:"दुकान का साइन"}},
    es:{title:"KATANA / Proyectos destacados",mode:"Portafolio 3D",hint:"Toca un proyecto para explorarlo",cards:{business:"Tarjeta de visita",interior:"Diseño interior",banner:"Banner promocional",signage:"Rótulo de tienda"}},
    fr:{title:"KATANA / Projets sélectionnés",mode:"Portfolio 3D",hint:"Touchez un projet pour le découvrir",cards:{business:"Carte de visite",interior:"Design intérieur",banner:"Bannière promotionnelle",signage:"Enseigne de boutique"}},
    ru:{title:"KATANA / Избранные работы",mode:"3D-портфолио",hint:"Нажмите на проект, чтобы посмотреть",cards:{business:"Визитная карточка",interior:"Дизайн интерьера",banner:"Рекламный баннер",signage:"Вывеска"}},
    sv:{title:"KATANA / Utvalda arbeten",mode:"3D-portfölj",hint:"Tryck på ett projekt för att utforska",cards:{business:"Visitkort",interior:"Inredningsdesign",banner:"Reklambanner",signage:"Butiksskylt"}},
    zh:{title:"KATANA / 精选作品",mode:"3D 作品集",hint:"点击项目查看详情",cards:{business:"名片设计",interior:"室内设计",banner:"宣传横幅",signage:"店铺招牌"}},
    de:{title:"KATANA / Ausgewählte Arbeiten",mode:"3D-Portfolio",hint:"Projekt antippen, um es zu entdecken",cards:{business:"Visitenkarte",interior:"Innendesign",banner:"Werbebanner",signage:"Ladenschild"}},
    he:{title:"KATANA / עבודות נבחרות",mode:"תיק עבודות בתלת־ממד",hint:"לחצו על פרויקט כדי לצפות בו",cards:{business:"כרטיס ביקור",interior:"עיצוב פנים",banner:"באנר פרסומי",signage:"שלט חנות"}}
  };
  const fallbackShowcase=[
    {id:"alice-business-card",title:"ALICE BARBERS",showcaseKey:"business",categoryKey:"graphic-design",description:"",image:"assets/portfolio/alice-barbers/business-card.svg",images:["assets/portfolio/alice-barbers/business-card.svg"]},
    {id:"alice-interior",title:"ALICE BARBERS",showcaseKey:"interior",categoryKey:"graphic-design",description:"",image:"assets/portfolio/alice-barbers/interior-design.svg",images:["assets/portfolio/alice-barbers/interior-design.svg"]},
    {id:"alice-campaign",title:"ALICE BARBERS",showcaseKey:"banner",categoryKey:"graphic-design",description:"",image:"assets/portfolio/alice-barbers/promotional-banner.svg",images:["assets/portfolio/alice-barbers/promotional-banner.svg"]},
    {id:"alice-signage",title:"ALICE BARBERS",showcaseKey:"signage",categoryKey:"graphic-design",description:"",image:"assets/portfolio/alice-barbers/shop-signage.svg",images:["assets/portfolio/alice-barbers/shop-signage.svg"]}
  ];
  let heroShowcaseItems=[];
  function productAsPortfolioItem(p){
    const categoryKey=normalizePortfolioGroup(p.category),config=portfolioCategoryConfig();
    const images=Array.isArray(p.images)?p.images:[];
    return {id:"product:"+p.id,showIn3d:!!p.show_in_3d,title:localized(p.title)||"KATANA STUDIO",category:localized(config[categoryKey].title),categoryKey,description:localized(p.description),image:images[0]||"",images:images.slice(1),contactLink:"",featured:true,sortOrder:Number(p.sort_order)||0,createdAt:p.created_at||"",slug:p.slug};
  }
  function homepagePortfolioItems(){
    return [...projects,...productRows.filter(p=>p.status==="published"&&p.is_featured).map(productAsPortfolioItem)];
  }
  function renderHeroShowcase(){
    const ring=$("katana-3d-ring");if(!ring)return;
    const words=showcaseText[language]||showcaseText.en;
    const shell=$("katana-hero-showcase");
    if(shell){
      const title=shell.querySelector("[data-showcase-title]"),mode=shell.querySelector("[data-showcase-mode]"),hint=shell.querySelector("[data-showcase-hint]");
      if(title)title.textContent=words.title;if(mode)mode.textContent=words.mode;if(hint)hint.textContent=words.hint;
    }
    const selectedProducts=productRows.filter(p=>p.status==="published"&&p.show_in_3d).map(productAsPortfolioItem);
    const selectedProjects=projects.filter(p=>p.showIn3d);
    const source=[...selectedProjects,...selectedProducts].slice(0,10);
    // Keep the 3D hero showcase visibly populated on first launch, even when the
    // public portfolio database has no projects explicitly selected for the ring.
    // These local Alice Barbers concept assets are display-only and never written to Supabase.
    const showcaseSource=source;
    heroShowcaseItems=showcaseSource.map((p,index)=>({...p,image:p.image||(p.images||[])[0]||"",category:p.category||p.categoryKey||"KATANA / SELECTED WORK",images:p.images||[]}));
    const count=heroShowcaseItems.length;
    if(shell)shell.hidden=count===0;
    ring.style.setProperty("--katana-card-count",Math.max(1,count));
    if(!count){ring.innerHTML='<div class="katana-showcase-card-art" aria-hidden="true"><span>刀</span></div>';return;}
    ring.innerHTML=heroShowcaseItems.map((p,index)=>{
      const angle=(360/count)*index;
      const title=safe(p.title||"KATANA STUDIO");
      const label=safe(p.showcaseKey?words.cards[p.showcaseKey]:(p.category||"SELECTED WORK").toString().replace(/-/g," ").toUpperCase());
      const media=p.image?'<img src="'+safe(p.image)+'" alt="'+title+'" '+(index===0?'fetchpriority="high"':'loading="lazy"')+' draggable="false">':'<div class="katana-showcase-card-art" aria-hidden="true"><span>刀</span></div>';
      return '<button class="katana-showcase-card" type="button" data-showcase-index="'+index+'" aria-label="Explore '+title+'" style="transform:translate(-50%,-50%) rotateY('+angle+'deg) translateZ(var(--katana-ring-depth))">'+media+'<span class="katana-showcase-card-copy"><span>'+label+'</span><strong>'+title+'</strong></span></button>';
    }).join("");
    if(!ring.dataset.bound){
      ring.addEventListener("click",event=>{
        const card=event.target.closest("[data-showcase-index]");if(!card)return;
        const item=heroShowcaseItems[Number(card.dataset.showcaseIndex)];if(item)openProjectDetail(item);
      });
      ring.dataset.bound="1";
    }
  }
  function render(){
    const config=portfolioCategoryConfig(),ui=portfolioUiText[language]||portfolioUiText.en;renderPortfolioTabs(config,ui);
    const sortSelect=$("portfolio-sort"),selectedSort=sortSelect.value||"featured";$("portfolio-search").placeholder=ui.search;$("portfolio-search").setAttribute("aria-label",ui.search);sortSelect.setAttribute("aria-label",ui.title);sortSelect.innerHTML='<option value="featured">'+safe(ui.featuredFirst)+'</option><option value="newest">'+safe(ui.newest)+'</option><option value="title">'+safe(ui.title)+'</option>';sortSelect.value=selectedSort;
    const filter=activePortfolioCategory,query=($("portfolio-search")?.value||"").trim().toLocaleLowerCase(),sort=sortSelect.value;
    const allItems=homepagePortfolioItems();
    const categoryProjects=allItems.filter(p=>filter==="all"||p.categoryKey===filter);
    const visible=categoryProjects.filter(p=>!query||(p.title+" "+p.description+" "+p.category).toLocaleLowerCase().includes(query));
    if(sort==="title")visible.sort((a,b)=>a.title.localeCompare(b.title));else if(sort==="newest")visible.sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));else visible.sort((a,b)=>Number(b.featured)-Number(a.featured)||a.sortOrder-b.sortOrder);
    const current=filter==="all"?null:config[filter],intro=$("portfolio-category-intro");
    if(intro){intro.innerHTML='<span class="portfolio-kicker">KATANA / '+(filter==="all"?"SELECTED WORK":safe(localized(current.title)).toUpperCase())+'</span><h3>'+safe(filter==="all"?ui.introTitle:localized(current.title))+'</h3><p>'+safe(filter==="all"?ui.introText:localized(current.description))+'</p>';}
    grid.innerHTML=visible.map(p=>'<article class="project portfolio-card"><button type="button" class="project-open" data-open-project="'+safe(p.id)+'" aria-label="'+safe(ui.view)+" "+safe(p.title)+'">'+(p.image?'<img class="project-image" src="'+safe(p.image)+'" alt="'+safe(p.title)+'" loading="lazy">':'<div class="project-art" aria-hidden="true">刀</div>')+'<div class="project-copy"><span>'+safe(p.category)+(p.featured?' · '+safe(ui.featured):'')+'</span><h3>'+safe(p.title)+'</h3><p>'+safe(p.description)+'</p><span class="project-open-link">'+safe(ui.view)+' ↗</span></div></button></article>').join("");
    $("portfolio-count").textContent=ui.count(visible.length,categoryProjects.length);$("portfolio-empty").hidden=visible.length!==0;
    if($("portfolio-empty"))$("portfolio-empty").textContent=categoryProjects.length?ui.noMatch:ui.empty;
    renderHeroShowcase();
    if(list)list.innerHTML=categories.map(id=>{const items=projects.filter(p=>p.categoryKey===id),catLabel=localized(config[id].title);return '<section class="admin-category"><div class="admin-category-heading"><h4>'+safe(catLabel)+' <small>('+items.length+')</small></h4><button type="button" class="category-add" data-add-category="'+id+'">＋ ADD PROJECT</button></div><div class="admin-category-items">'+(items.length?items.map(p=>'<div class="admin-row"><div><strong>'+safe(p.title)+'</strong><small>'+safe(p.description)+'</small>'+(p.contactLink?'<small>↗ '+safe(p.contactLink)+'</small>':'')+'</div><div class="row-actions"><button type="button" data-edit="'+safe(p.id)+'">EDIT</button><button type="button" data-portfolio-3d="'+safe(p.id)+'">'+(p.showIn3d?"★ REMOVE FROM 3D":"☆ SHOW IN 3D")+'</button><button type="button" data-delete="'+safe(p.id)+'">DELETE</button></div></div>').join(""):'<p class="category-empty">No projects added yet.</p>')+'</div></section>';}).join("");
  }
  async function loadProjects(){const q=await client.from("portfolio").select("id,slug,title,description,category,cover_image,images,original_cover_path,original_images_paths,watermark_version,contact_link,is_featured,show_in_3d,status,sort_order,created_at").eq("status","published").order("sort_order").order("created_at",{ascending:false});if(q.error)throw q.error;projects=(q.data||[]).map(projectFromRow);render();}

  const fontLocaleMeta=[
    ["fa","فارسی","Vazirmatn","Vazirmatn,Estedad,Shabnam,Sahel,Samim,Parastoo,Tanha,Gandom,Lalezar,system-ui"],
    ["en","English","Manrope","Manrope,Cormorant Garamond,Arial,Georgia,system-ui"],["ja","日本語","Noto Sans JP","Noto Sans JP,system-ui,Arial"],["ko","한국어","Noto Sans KR","Noto Sans KR,system-ui,Arial"],
    ["ar","العربية","Noto Sans Arabic","Noto Sans Arabic,system-ui,Arial"],["hi","हिन्दी","Noto Sans Devanagari","Noto Sans Devanagari,system-ui,Arial"],["es","Español","Manrope","Manrope,Cormorant Garamond,Arial,Georgia,system-ui"],
    ["fr","Français","Manrope","Manrope,Cormorant Garamond,Arial,Georgia,system-ui"],["ru","Русский","Manrope","Manrope,Cormorant Garamond,Arial,Georgia,system-ui"],["sv","Svenska","Manrope","Manrope,Cormorant Garamond,Arial,Georgia,system-ui"],
    ["zh","中文","Noto Sans SC","Noto Sans SC,system-ui,Arial"],["de","Deutsch","Manrope","Manrope,Cormorant Garamond,Arial,Georgia,system-ui"],["he","עברית","Noto Sans Hebrew","Noto Sans Hebrew,system-ui,Arial"]
  ];
  const fontOptions=list=>list.split(",").map(x=>x.trim()).filter(Boolean);
  let activeFontLocale="fa";
  function renderFontLocaleEditor(fonts){
    const select=$("font-language-select"),wrap=$("site-font-library");if(!select||!wrap)return;
    const meta=fontLocaleMeta.find(x=>x[0]===activeFontLocale)||fontLocaleMeta[0], [code,label,defaultFamily,options]=meta,current=fonts[code]||{},selected=current.family||defaultFamily;
    select.value=code;
    wrap.innerHTML='<div class="font-language-card"><strong>'+safe(label)+' <small>('+code+')</small></strong><label for="font-family-'+code+'">Font family</label><select id="font-family-'+code+'" data-font-locale="'+code+'">'+fontOptions(options).map(f=>'<option value="'+safe(f)+'"'+(f===selected?' selected':'')+'>'+safe(f)+'</option>').join("")+'</select><label class="font-upload-label">Upload custom font<input type="file" accept=".woff2,.woff,.otf,.ttf,font/woff2,font/woff,font/otf,font/ttf" data-font-upload="'+code+'"></label><small>'+(current.url?'Custom font uploaded':'Use library font or upload your own')+'</small></div>';
  }
  function initializeFontLanguagePicker(fonts){
    const select=$("font-language-select");if(!select)return;
    select.innerHTML=fontLocaleMeta.map(([code,label])=>'<option value="'+code+'">'+safe(label)+' ('+code+')</option>').join("");
    if(!select.dataset.ready){select.addEventListener("change",()=>{activeFontLocale=select.value;renderFontLocaleEditor((siteSettings.appearance||{}).fonts||{});});select.dataset.ready="1";}
    select.value=activeFontLocale;renderFontLocaleEditor(fonts);
  }
  const defaultSiteSettings={profile:{name:"KATANA Studio",role:"Independent Creative Studio",bio:"Brand identity, graphic design and digital experiences crafted with precision.",avatar:"",email:"",telegram:"",instagram:"",phone1:"",phone2:"",phone3:"",address:"",mapLocation:"Manhattan Beach, California, USA",mapLatitude:33.8847,mapLongitude:-118.4109,eitaa:"",whatsapp:"",rubika:"",twitter:"",facebook:"",youtube:""},appearance:{template:"katana",accent:"#c62828",backgroundColor:"#101010",backgroundImage:"",fonts:{}},portfolioCategories:portfolioCategoryDefaults};
  let siteSettings=JSON.parse(JSON.stringify(defaultSiteSettings));
  const localizedProfileCopy={
    en:{role:"Independent Creative Studio",bio:"Brand identity, graphic design and digital experiences crafted with precision."},
    fa:{role:"استودیوی خلاق مستقل",bio:"طراحی هویت برند، گرافیک و تجربه‌های دیجیتال با دقت و ظرافت."},
    ja:{role:"独立系クリエイティブスタジオ",bio:"精密さを大切に、ブランドアイデンティティ、グラフィック、デジタル体験をデザインします。"},
    ko:{role:"독립 크리에이티브 스튜디오",bio:"정교함을 바탕으로 브랜드 아이덴티티, 그래픽 디자인 및 디지털 경험을 만듭니다."},
    ar:{role:"استوديو إبداعي مستقل",bio:"نصمم هويات العلامات التجارية والتصميمات المرئية والتجارب الرقمية بدقة واحتراف."},
    hi:{role:"स्वतंत्र रचनात्मक स्टूडियो",bio:"हम सटीकता के साथ ब्रांड पहचान, ग्राफ़िक डिज़ाइन और डिजिटल अनुभव तैयार करते हैं।"},
    es:{role:"Estudio creativo independiente",bio:"Creamos identidades de marca, diseño gráfico y experiencias digitales con precisión."},
    fr:{role:"Studio créatif indépendant",bio:"Identités de marque, design graphique et expériences numériques conçus avec précision."},
    ru:{role:"Независимая креативная студия",bio:"Создаём айдентику брендов, графический дизайн и цифровые решения с точностью к деталям."},
    sv:{role:"Oberoende kreativ studio",bio:"Vi skapar varumärkesidentiteter, grafisk design och digitala upplevelser med precision."},
    zh:{role:"独立创意工作室",bio:"以精准工艺打造品牌形象、平面设计与数字体验。"},
    de:{role:"Unabhängiges Kreativstudio",bio:"Markenidentitäten, Grafikdesign und digitale Erlebnisse – präzise und durchdacht gestaltet."},
    he:{role:"סטודיו יצירתי עצמאי",bio:"אנו יוצרים זהויות מותג, עיצוב גרפי וחוויות דיגיטליות תוך הקפדה על דיוק."}
  };
  function applySiteSettings(){
    const p={...defaultSiteSettings.profile,...(siteSettings.profile||{})},v={...defaultSiteSettings.appearance,...(siteSettings.appearance||{})};
    const fonts=v.fonts||{},fontFaceRules=[];
    fontLocaleMeta.forEach(([code,label,defaultFamily])=>{
      const entry=fonts[code]||{},family=String(entry.family||((code==="fa"&&v.fontFamily)||defaultFamily)).replace(/[^a-zA-Z0-9 _-]/g,"")||"system-ui";
      const url=String(entry.url||((code==="fa"&&v.fontUrl)||"")).trim(),safeUrl=/^https:\/\//i.test(url)?url:"";
      const activeFamily=safeUrl?"KATANAFont_"+code:family;
      if(safeUrl){const ext=safeUrl.split("?")[0].toLowerCase(),format=ext.endsWith(".woff2")?"woff2":ext.endsWith(".woff")?"woff":ext.endsWith(".otf")?"opentype":"truetype";fontFaceRules.push("@font-face{font-family:'"+activeFamily+"';src:url('"+safeUrl.replace(/['()\\]/g,"")+"') format('"+format+"');font-style:normal;font-weight:100 900;font-display:swap;}");}
      document.documentElement.style.setProperty("--katana-font-"+code,"'"+activeFamily+"'");
    });
    let fontStyle=document.getElementById("katana-custom-font-style");if(!fontStyle){fontStyle=document.createElement("style");fontStyle.id="katana-custom-font-style";document.head.appendChild(fontStyle);}fontStyle.textContent=fontFaceRules.join("\n");
    let localeFontStyle=document.getElementById("katana-locale-font-application");if(!localeFontStyle){localeFontStyle=document.createElement("style");localeFontStyle.id="katana-locale-font-application";document.head.appendChild(localeFontStyle);}localeFontStyle.textContent=fontLocaleMeta.map(([code])=>"html[lang='"+code+"'] body,html[lang='"+code+"'] body :not(svg):not(path):not(.icon):not(.contact-mark){font-family:var(--katana-font-"+code+"),sans-serif!important;}").join("\n");
    const typography=v.typography||{};if(typography.fontSize&&Number(typography.fontSize)>=10&&Number(typography.fontSize)<=40)document.body.style.fontSize=Number(typography.fontSize)+"px";if(typography.lineHeight&&Number(typography.lineHeight)>=1&&Number(typography.lineHeight)<=3)document.body.style.lineHeight=String(typography.lineHeight);
    const profileCopy=localizedProfileCopy[language]||localizedProfileCopy.en;const defaultRole=p.role==="Independent Creative Studio";const defaultBio=p.bio==="Brand identity, graphic design and digital experiences crafted with precision."; $("footer-profile-name").textContent=p.name;$("footer-profile-role").textContent=defaultRole?profileCopy.role:p.role;$("footer-profile-bio").textContent=defaultBio?profileCopy.bio:p.bio;
    const avatar=$("footer-profile-avatar");if(p.avatar){avatar.src=p.avatar;avatar.hidden=false;}else{avatar.hidden=true;avatar.removeAttribute("src");}
    const entries=[];
    const addLink=(label,mark,url)=>{if(url){const safeUrl=safe(url);entries.push('<a class="contact-chip" href="'+safeUrl+'" target="_blank" rel="noopener noreferrer"><span class="contact-mark">'+mark+'</span><span>'+label+'</span></a>');}};
    const addPhone=(number)=>{if(number){const tel=String(number).replace(/[^+\d]/g,"");entries.push('<a class="contact-chip" href="tel:'+safe(tel)+'"><span class="contact-mark">☎</span><span>'+safe(number)+'</span></a>');}};
    addPhone(p.phone1);addPhone(p.phone2);addPhone(p.phone3);
    if(p.email)entries.push('<a class="contact-chip" href="mailto:'+safe(p.email)+'"><span class="contact-mark">✉</span><span>EMAIL</span></a>');
    addLink("TELEGRAM","➤",p.telegram);addLink("INSTAGRAM","◎",p.instagram);addLink("EITAA","E",p.eitaa);addLink("WHATSAPP","◉",p.whatsapp);addLink("RUBIKA","R",p.rubika);addLink("X / TWITTER","𝕏",p.twitter);addLink("FACEBOOK","f",p.facebook);addLink("YOUTUBE","▶",p.youtube);
    const writtenAddress=localized(p.address);if(writtenAddress)entries.push('<span class="contact-chip contact-address"><span class="contact-mark">⌖</span><span>'+safe(writtenAddress)+'</span></span>');
    const linksHtml=entries.join("");
    $("footer-contact-links").innerHTML=linksHtml;
    $("footer-contact-links").hidden=!entries.length;
    const locationSection=document.querySelector(".location");
    if(locationSection){
      locationSection.hidden=false;
      const mapLat=Number(p.mapLatitude),mapLng=Number(p.mapLongitude),hasMapCoordinates=p.mapLatitude!==null&&p.mapLatitude!==undefined&&String(p.mapLatitude).trim()!==""&&p.mapLongitude!==null&&p.mapLongitude!==undefined&&String(p.mapLongitude).trim()!==""&&Number.isFinite(mapLat)&&Number.isFinite(mapLng)&&Math.abs(mapLat)<=90&&Math.abs(mapLng)<=180;const mapQuery=hasMapCoordinates?mapLat+","+mapLng:String(p.mapLocation||"").trim();
      const locationTitle=document.querySelector("[data-page-i18n='locationTitle']");
      const locationText=document.querySelector("[data-page-i18n='locationText']");
      const mapFrame=$("location-map-frame"),mapLink=$("location-map-link"),encoded=encodeURIComponent(mapQuery);
      const writtenAddress=localized(p.address);
      if(locationTitle){locationTitle.textContent=pageText[language]?.locationTitle||pageText.en.locationTitle;locationTitle.hidden=false;}
      if(locationText){locationText.textContent="";locationText.hidden=true;}
      if(mapFrame){if(mapQuery){const lat=hasMapCoordinates?mapLat:0,lng=hasMapCoordinates?mapLng:0,delta=0.012,bbox=hasMapCoordinates?[lng-delta,lat-delta,lng+delta,lat+delta].join("%2C"):"";mapFrame.src=hasMapCoordinates?"https://www.openstreetmap.org/export/embed.html?bbox="+bbox+"&layer=mapnik&marker="+encodeURIComponent(mapLat+","+mapLng):"https://maps.google.com/maps?q="+encoded+"&t=&z=13&ie=UTF8&iwloc=&output=embed";mapFrame.hidden=false;mapFrame.title="Map: "+mapQuery;}else{mapFrame.removeAttribute("src");mapFrame.hidden=true;}}
      if(mapLink){mapLink.href=hasMapCoordinates?"https://www.openstreetmap.org/?mlat="+encodeURIComponent(mapLat)+"&mlon="+encodeURIComponent(mapLng)+"#map=15/"+encodeURIComponent(mapLat)+"/"+encodeURIComponent(mapLng):"https://www.google.com/maps/search/?api=1&query="+encoded;mapLink.hidden=!mapQuery;}
    }
    document.body.classList.remove("template-minimal","template-teal","template-gold");if(v.template!=="katana")document.body.classList.add("template-"+v.template);
    document.documentElement.style.setProperty("--red",v.accent||"#c62828");document.documentElement.style.setProperty("--black",v.backgroundColor||"#101010");
    document.body.style.backgroundColor=v.backgroundColor||"#101010";
    const hero=document.querySelector(".hero");if(hero&&v.backgroundImage)hero.style.backgroundImage='linear-gradient(90deg,rgba(16,16,16,.16),rgba(16,16,16,.04)),url("'+String(v.backgroundImage).replace(/["\\]/g,"")+'")';
    // Apply saved visual-editor changes for every visitor, not administrators only.
    const ve=siteSettings.visualEditor||{};
    const veMain=document.querySelector("main");
    const veKeyOf=el=>{
      if(!el)return "main";
      if(el.id)return "#"+el.id;
      if(el.dataset.katanaProId)return '[data-katana-pro-id="'+el.dataset.katanaProId+'"]';
      if(el.dataset.kvcUniversalKey)return '[data-kvc-universal-key="'+el.dataset.kvcUniversalKey+'"]';
      if(el.dataset.pageI18n)return '[data-page-i18n="'+el.dataset.pageI18n.replace(/"/g,'\\"')+'"]';
      const parts=[];let node=el;
      while(node&&node!==document.body&&parts.length<8){
        let part=node.tagName.toLowerCase();
        if(node.parentElement){const siblings=[...node.parentElement.children].filter(x=>x.tagName===node.tagName);if(siblings.length>1)part+=":nth-of-type("+(siblings.indexOf(node)+1)+")";}
        parts.unshift(part);node=node.parentElement;
      }
      el.dataset.kvcUniversalKey="kpro-"+parts.join("-").replace(/[^a-zA-Z0-9_-]/g,"-");
      return '[data-kvc-universal-key="'+el.dataset.kvcUniversalKey+'"]';
    };
    const veQuery=key=>{try{return document.querySelector(key);}catch(_){return null;}};
    if(veMain){
      veMain.querySelectorAll("*").forEach(veKeyOf);
      (ve.deletedKeys||[]).forEach(key=>{const el=veQuery(key);if(el&&el!==veMain&&!el.matches("header,footer"))el.remove();});
      (ve.proElements||[]).forEach(item=>{
        if(veQuery('[data-katana-pro-id="'+item.id+'"]'))return;
        const parent=veQuery(item.parentKey)||veMain;if(!parent)return;
        const el=document.createElement(item.tag);el.dataset.katanaProId=item.id;
        if(item.tag==="img"){el.src=item.src||"";el.alt=item.text||"KATANA image";}
        else{el.textContent=item.text||"";if(item.tag==="a")el.href=item.href||"#";if(item.tag==="button")el.type="button";}
        Object.entries(item.styles||{}).forEach(([key,value])=>{el.style[key]=value;});
        parent.appendChild(el);
      });
      Object.entries(ve.elements||{}).forEach(([key,item])=>{
        const el=veQuery(key);if(!el)return;
        Object.entries(item.styles||{}).forEach(([prop,value])=>{el.style[prop]=value;});
        if(typeof item.text==="string"&&!el.children.length)el.textContent=item.text;
        if(item.src&&el.tagName==="IMG")el.src=item.src;
        if(item.href&&el.matches("a"))el.href=item.href;
        if("hidden" in item)el.hidden=!!item.hidden;
      });
      Object.entries(ve.orders||{}).forEach(([key,order])=>{
        const parent=veQuery(key);if(parent&&Array.isArray(order))order.forEach(childKey=>{const child=veQuery(childKey);if(child&&child.parentElement===parent)parent.appendChild(child);});
      });
    }
  }
  async function loadSiteSettings(){
    const q=await client.from("site_settings").select("settings").eq("id",true).maybeSingle();if(q.error)throw q.error;
    if(q.data&&q.data.settings){
      const raw=q.data.settings,oldContact=raw.contact||raw.contacts||{},oldTheme=raw.theme||{},oldBackground=raw.background||{},oldProfile=raw.profile||{},oldAppearance=raw.appearance||{};
      siteSettings={
        ...defaultSiteSettings,...raw,
        profile:{
          ...defaultSiteSettings.profile,...oldProfile,
          name:oldProfile.name||raw.site_name||defaultSiteSettings.profile.name,
          email:oldProfile.email||oldContact.email||raw.email||"",
          telegram:oldProfile.telegram||oldContact.telegram||oldContact.socials?.telegram||raw.telegram||"",
          instagram:oldProfile.instagram||oldContact.instagram||oldContact.socials?.instagram||raw.instagram||"", 
          phone1:oldProfile.phone1||oldContact.phone1||(Array.isArray(oldContact.phones)?oldContact.phones[0]:"")||raw.phone1||"",
          phone2:oldProfile.phone2||oldContact.phone2||(Array.isArray(oldContact.phones)?oldContact.phones[1]:"")||raw.phone2||"",
          phone3:oldProfile.phone3||oldContact.phone3||(Array.isArray(oldContact.phones)?oldContact.phones[2]:"")||raw.phone3||"", 
          address:oldProfile.address??oldContact.address??raw.address??"",
          mapLocation:oldProfile.mapLocation||oldContact.mapLocation||"",mapLatitude:oldProfile.mapLatitude??oldContact.mapLatitude??null,mapLongitude:oldProfile.mapLongitude??oldContact.mapLongitude??null,
          eitaa:oldProfile.eitaa||oldContact.eitaa||raw.eitaa||"",
          whatsapp:oldProfile.whatsapp||oldContact.whatsapp||oldContact.socials?.whatsapp||raw.whatsapp||"",
          rubika:oldProfile.rubika||oldContact.rubika||oldContact.socials?.rubika||raw.rubika||"", 
          twitter:oldProfile.twitter||oldContact.twitter||oldContact.socials?.x||raw.twitter||"",
          facebook:oldProfile.facebook||oldContact.facebook||oldContact.socials?.facebook||raw.facebook||"",
          youtube:oldProfile.youtube||oldContact.youtube||oldContact.socials?.youtube||raw.youtube||""
        },
        appearance:{
          ...defaultSiteSettings.appearance,...oldAppearance,
          accent:oldAppearance.accent||oldTheme.accent||defaultSiteSettings.appearance.accent,
          backgroundColor:oldAppearance.backgroundColor||(oldBackground.type==="color"?oldBackground.value:"")||oldTheme.background||defaultSiteSettings.appearance.backgroundColor,
          backgroundImage:oldAppearance.backgroundImage||(oldBackground.type==="image"?oldBackground.value:"")||"",
          fonts:oldAppearance.fonts||{}
        },
        portfolioCategories:normalizePortfolioCategories(raw.portfolioCategories)
      };
    }
    applySiteSettings();
  }
  let siteMapPicker=null,siteMapMarker=null,siteMapCoords={lat:33.8847,lng:-118.4109};
  function updateMapCoordinates(){const out=$("site-map-coordinates");if(out)out.textContent="Selected coordinates: "+siteMapCoords.lat.toFixed(6)+", "+siteMapCoords.lng.toFixed(6);}
  async function reverseMapLocation(lat,lng){try{const r=await fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat="+encodeURIComponent(lat)+"&lon="+encodeURIComponent(lng));if(!r.ok)throw new Error();const d=await r.json();if(d.display_name)$("site-map-location").value=d.display_name;}catch(e){$("site-map-location").value=lat.toFixed(6)+", "+lng.toFixed(6);}}
  function setSiteMapPoint(lat,lng,reverse=true){siteMapCoords={lat:Number(lat),lng:Number(lng)};if(siteMapMarker)siteMapMarker.setLatLng([siteMapCoords.lat,siteMapCoords.lng]);if(siteMapPicker)siteMapPicker.setView([siteMapCoords.lat,siteMapCoords.lng],Math.max(siteMapPicker.getZoom(),13));updateMapCoordinates();if(reverse)reverseMapLocation(siteMapCoords.lat,siteMapCoords.lng);}
  async function searchSiteMapPlace(){const query=$("site-map-search").value.trim()||$("site-map-location").value.trim();if(!query)return;const btn=$("site-map-search-btn");btn.disabled=true;btn.textContent="Searching…";try{const r=await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q="+encodeURIComponent(query));if(!r.ok)throw new Error("Map search is unavailable. Try again.");const rows=await r.json();if(!rows.length)throw new Error("No matching place found.");const place=rows[0];$("site-map-location").value=place.display_name;setSiteMapPoint(Number(place.lat),Number(place.lon),false);}catch(e){$("site-map-coordinates").textContent=e.message||"Could not search this place.";}finally{btn.disabled=false;btn.textContent="Search map";}}
  function initializeSiteMapPicker(){const el=$("site-map-picker");if(!el||!window.L)return;if(!siteMapPicker){siteMapPicker=L.map(el).setView([siteMapCoords.lat,siteMapCoords.lng],13);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(siteMapPicker);siteMapMarker=L.marker([siteMapCoords.lat,siteMapCoords.lng],{draggable:true}).addTo(siteMapPicker);siteMapPicker.on("click",e=>setSiteMapPoint(e.latlng.lat,e.latlng.lng,true));siteMapMarker.on("dragend",e=>{const p=e.target.getLatLng();setSiteMapPoint(p.lat,p.lng,true);});$("site-map-search-btn").addEventListener("click",searchSiteMapPlace);$("site-map-search").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();searchSiteMapPlace();}});$("site-map-reset-btn").addEventListener("click",()=>{$("site-map-location").value="Manhattan Beach, California, USA";$("site-map-search").value="";setSiteMapPoint(33.8847,-118.4109,false);});}if(siteMapMarker){siteMapMarker.setLatLng([siteMapCoords.lat,siteMapCoords.lng]);siteMapPicker.setView([siteMapCoords.lat,siteMapCoords.lng],13);}const raw=$("site-map-location").value.trim();if(raw&&raw!=="Manhattan Beach, California, USA"&&!el.dataset.loadedLocation){el.dataset.loadedLocation=raw;fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q="+encodeURIComponent(raw)).then(x=>x.json()).then(rows=>{if(rows&&rows[0])setSiteMapPoint(Number(rows[0].lat),Number(rows[0].lon),false);}).catch(()=>{});}setTimeout(()=>siteMapPicker.invalidateSize(),150);updateMapCoordinates();}
  function initializeSiteSubsections(){
    const grid=document.querySelector("#site-settings-form > .admin-settings-grid"),select=$("site-subsection-select");if(!grid||!select||grid.dataset.grouped)return;
    const groups={profile:[],appearance:[],address:[],map:[],contact:[],fonts:[]};
    [...grid.children].forEach(node=>{
      const has=id=>!!node.querySelector("#"+id)||node.id===id;
      let key="profile";
      if(has("site-address-translations"))key="address";
      else if(has("site-map-picker")||has("site-map-location"))key="map";
      else if(has("site-font-library"))key="fonts";
      else if(has("site-background-url")||has("site-background-upload")||has("site-template")||has("site-accent-color")||has("site-background-color"))key="appearance";
      else if(["site-contact-email","site-phone-1","site-phone-2","site-phone-3","site-telegram-url","site-instagram-url","site-eitaa-url","site-whatsapp-url","site-rubika-url","site-twitter-url","site-facebook-url","site-youtube-url"].some(has))key="contact";
      groups[key].push(node);
    });
    const labels={profile:"Profile & identity",appearance:"Images & visual style",address:"Written address",map:"Map location",contact:"Contact & social links",fonts:"Fonts & typography"};
    Object.entries(groups).forEach(([key,nodes])=>{if(!nodes.length)return;const panel=document.createElement("div");panel.className="admin-subsection-panel";panel.dataset.adminSubsection=key;panel.setAttribute("aria-label",labels[key]);nodes.forEach(node=>panel.appendChild(node));grid.appendChild(panel);});
    const panels=[...grid.querySelectorAll("[data-admin-subsection]")];
    const show=key=>panels.forEach(panel=>{panel.hidden=panel.dataset.adminSubsection!==key;});
    select.addEventListener("change",()=>show(select.value));grid.dataset.grouped="1";show(select.value||"profile");
  }
  function fillSiteSettingsForm(){
    initializeSiteSubsections();
    const p=siteSettings.profile,v=siteSettings.appearance;
    $("site-profile-name").value=p.name||"";$("site-profile-role").value=p.role||"";$("site-profile-bio").value=p.bio||"";
    $("site-avatar-url").value=p.avatar||"";$("site-background-url").value=v.backgroundImage||"";$("site-avatar-upload").value="";$("site-background-upload").value="";
    $("site-contact-email").value=p.email||"";$("site-telegram-url").value=p.telegram||"";$("site-instagram-url").value=p.instagram||"";
    const addressWrap=$("site-address-translations");if(addressWrap){if(!addressWrap.dataset.ready){const options=languageMeta.map(([code,label])=>'<option value="'+code+'">'+safe(label)+' ( '+code+' )</option>').join("");addressWrap.innerHTML='<div class="translation-toolbar"><label>Choose language<select id="site-address-language-select">'+options+'</select></label></div>'+languageMeta.map(([code,label])=>'<label data-language-panel="'+code+'" '+(code==="en"?'':'hidden')+' >'+safe(label)+'<input id="site-address-'+code+'" type="text" maxlength="500" dir="'+(["fa","ar","he"].includes(code)?"rtl":"ltr")+'"></label>').join("");$("site-address-language-select").addEventListener("change",e=>addressWrap.querySelectorAll("[data-language-panel]").forEach(panel=>{panel.hidden=panel.dataset.languagePanel!==e.target.value;}));addressWrap.dataset.ready="1";}languageMeta.forEach(([code])=>{const input=$("site-address-"+code);if(input)input.value=typeof p.address==="string"?(code==="en"?p.address:""):((p.address&&p.address[code])||"");});}$("site-map-location").value=p.mapLocation||"Manhattan Beach, California, USA";siteMapCoords={lat:Number(p.mapLatitude)||33.8847,lng:Number(p.mapLongitude)||-118.4109};$("site-phone-1").value=p.phone1||"";$("site-phone-2").value=p.phone2||"";$("site-phone-3").value=p.phone3||"";
    $("site-eitaa-url").value=p.eitaa||"";$("site-whatsapp-url").value=p.whatsapp||"";$("site-rubika-url").value=p.rubika||"";
    $("site-twitter-url").value=p.twitter||"";$("site-facebook-url").value=p.facebook||"";$("site-youtube-url").value=p.youtube||"";
    $("site-template").value=v.template||"katana";
    $("site-accent-color").value=v.accent||"#c62828";$("site-background-color").value=v.backgroundColor||"#101010";
    const fonts=v.fonts||{};initializeFontLanguagePicker(fonts);
    $("site-font-current").textContent="13 language font settings are managed centrally. Save once, then refresh the site.";
    initializeSiteMapPicker();
  }
  async function saveSiteSettings(e){
    e.preventDefault();const b=document.querySelector('#site-settings-form [type="submit"]');b.disabled=true;$("site-settings-status").textContent="Saving design settings…";
    try{
      const uploadAdminImage=async(file,prefix)=>{
        if(!file)return "";
        if(!/^image\/(jpeg|png|webp)$/.test(file.type))throw new Error("Use JPG, PNG or WEBP images.");
        if(file.size>5*1024*1024)throw new Error("Each image must be 5 MB or smaller.");
        const ext=file.type.split("/")[1].replace("jpeg","jpg"),path="site/"+prefix+"-"+crypto.randomUUID()+"."+ext;
        const up=await client.storage.from("katana-portfolio").upload(path,file,{upsert:false,contentType:file.type});
        if(up.error)throw up.error;
        return client.storage.from("katana-portfolio").getPublicUrl(path).data.publicUrl;
      };
      const avatarUpload=await uploadAdminImage($("site-avatar-upload").files[0],"profile");
      const backgroundUpload=await uploadAdminImage($("site-background-upload").files[0],"background");
      const previousFonts={...((siteSettings.appearance||{}).fonts||{})},fontSettings={...previousFonts};
      for(const [code,label,defaultFamily] of fontLocaleMeta){
        const selector=$("font-family-"+code),upload=$("site-font-library")?.querySelector('[data-font-upload="'+code+'"]'),file=upload?.files?.[0];
        let url=previousFonts[code]?.url||"";
        if(file){
          if(!/\.(woff2?|otf|ttf)$/i.test(file.name))throw new Error("Unsupported font file: "+file.name);
          if(file.size>5*1024*1024)throw new Error("Font files must be 5 MB or smaller.");
          const ext=file.name.split(".").pop().toLowerCase(),path="fonts/"+code+"-"+crypto.randomUUID()+"."+ext,mime=({woff2:"font/woff2",woff:"font/woff",otf:"font/otf",ttf:"font/ttf"})[ext];
          const up=await client.storage.from("katana-fonts").upload(path,file,{upsert:false,contentType:mime});
          if(up.error)throw up.error;
          url=client.storage.from("katana-fonts").getPublicUrl(path).data.publicUrl;
        }
        fontSettings[code]=code===activeFontLocale?{family:selector?.value||previousFonts[code]?.family||defaultFamily,url}:{...(previousFonts[code]||{}),family:previousFonts[code]?.family||defaultFamily};
      }
      const nextSettings={...siteSettings,profile:{...(siteSettings.profile||{}),name:$("site-profile-name").value.trim(),role:$("site-profile-role").value.trim(),bio:$("site-profile-bio").value.trim(),avatar:avatarUpload||$("site-avatar-url").value.trim(),email:$("site-contact-email").value.trim(),telegram:$("site-telegram-url").value.trim(),instagram:$("site-instagram-url").value.trim(),phone1:$("site-phone-1").value.trim(),phone2:$("site-phone-2").value.trim(),phone3:$("site-phone-3").value.trim(),eitaa:$("site-eitaa-url").value.trim(),whatsapp:$("site-whatsapp-url").value.trim(),rubika:$("site-rubika-url").value.trim(),twitter:$("site-twitter-url").value.trim(),facebook:$("site-facebook-url").value.trim(),youtube:$("site-youtube-url").value.trim()},appearance:{...(siteSettings.appearance||{}),template:$("site-template").value,accent:$("site-accent-color").value,backgroundColor:$("site-background-color").value,backgroundImage:backgroundUpload||$("site-background-url").value.trim(),fonts:fontSettings}};
      const saved=await client.from("site_settings").update({settings:nextSettings,updated_at:new Date().toISOString()}).eq("id",true).select("id,settings,updated_at").maybeSingle();
      if(saved.error)throw saved.error;
      if(!saved.data)throw new Error("ذخیره انجام نشد: ردیف تنظیمات سایت به‌روزرسانی نشد. دسترسی مدیر یا سیاست‌های دیتابیس را بررسی کنید.");
      siteSettings={...defaultSiteSettings,...saved.data.settings,profile:{...defaultSiteSettings.profile,...(saved.data.settings.profile||{})},appearance:{...defaultSiteSettings.appearance,...(saved.data.settings.appearance||{})}};
      await loadSiteSettings();
      $("site-settings-status").textContent="ذخیره و بازخوانی از پایگاه داده با موفقیت انجام شد.";
    }catch(err){$("site-settings-status").textContent=err.message||"Could not save settings.";}finally{b.disabled=false;}
  }
  async function saveProfileSection(patch,statusId,buttonId){
    const button=$(buttonId),status=$(statusId);if(button)button.disabled=true;if(status)status.textContent="Saving…";
    try{
      const latest=await client.from("site_settings").select("settings").eq("id",true).maybeSingle();
      if(latest.error)throw latest.error;if(!latest.data)throw new Error("Site settings row was not found.");
      const current=latest.data.settings||{},profile={...(current.profile||{}),...patch};
      const saved=await client.from("site_settings").update({settings:{...current,profile},updated_at:new Date().toISOString()}).eq("id",true).select("id,settings").maybeSingle();
      if(saved.error)throw saved.error;if(!saved.data)throw new Error("No settings row was updated.");
      siteSettings={...siteSettings,...saved.data.settings,profile:{...defaultSiteSettings.profile,...(saved.data.settings.profile||{})}};
      await loadSiteSettings();fillSiteSettingsForm();if(status)status.textContent="Saved. The other section was not changed.";
    }catch(err){if(status)status.textContent=err.message||"Save failed.";}
    finally{if(button)button.disabled=false;}
  }
  $("save-written-address").addEventListener("click",()=>{
    const address=Object.fromEntries(languageMeta.map(([code])=>[code,$("site-address-"+code)?.value.trim()||""]));
    saveProfileSection({address},"written-address-status","save-written-address");
  });
  $("save-map-location").addEventListener("click",()=>{
    const requested=$("site-map-location").value.trim();if(!requested){$("map-location-status").textContent="Enter a map location first.";return;}
    const previous=(siteSettings.profile?.mapLocation||"Manhattan Beach, California, USA").trim();
    if(requested!==previous&&!confirm("Confirm changing the map location to:\\n\\n"+requested+"\\n\\nOnly map data will be saved."))return;
    saveProfileSection({mapLocation:requested,mapLatitude:siteMapCoords.lat,mapLongitude:siteMapCoords.lng},"map-location-status","save-map-location");
  });
  $("site-settings-form").addEventListener("submit",saveSiteSettings);
  $("site-settings-reset").addEventListener("click",()=>{if(!confirm("Reset profile and appearance settings to the KATANA defaults? Written address translations and map data will be preserved."))return;const currentProfile=siteSettings.profile||{};siteSettings={...siteSettings,profile:{...defaultSiteSettings.profile,address:currentProfile.address??"",mapLocation:currentProfile.mapLocation||"Manhattan Beach, California, USA",mapLatitude:currentProfile.mapLatitude??33.8847,mapLongitude:currentProfile.mapLongitude??-118.4109},appearance:{...defaultSiteSettings.appearance}};fillSiteSettingsForm();$("site-settings-form").requestSubmit();});

  const productCategoryOptions=[
    ["logo-branding",{en:"Logo & Brand Identity",fa:"لوگو و هویت برند",ja:"ロゴ・ブランドアイデンティティ",ko:"로고 및 브랜드 아이덴티티",ar:"الشعار وهوية العلامة التجارية",hi:"लोगो और ब्रांड पहचान",es:"Logotipo e identidad de marca",fr:"Logo et identité de marque",ru:"Логотип и фирменный стиль",sv:"Logotyp och varumärkesidentitet",zh:"标志与品牌形象",de:"Logo & Markenidentität",he:"לוגו וזהות מותג"}],
    ["graphic-design",{en:"Graphic Design",fa:"طراحی گرافیک",ja:"グラフィックデザイン",ko:"그래픽 디자인",ar:"التصميم الجرافيكي",hi:"ग्राफ़िक डिज़ाइन",es:"Diseño gráfico",fr:"Design graphique",ru:"Графический дизайн",sv:"Grafisk design",zh:"平面设计",de:"Grafikdesign",he:"עיצוב גרפי"}],
    ["web-design",{en:"Web Design",fa:"طراحی وب",ja:"ウェブデザイン",ko:"웹 디자인",ar:"تصميم الويب",hi:"वेब डिज़ाइन",es:"Diseño web",fr:"Design web",ru:"Веб-дизайн",sv:"Webbdesign",zh:"网页设计",de:"Webdesign",he:"עיצוב אתרים"}],
    ["ui-ux",{en:"UI / UX Design",fa:"طراحی رابط و تجربه کاربری",ja:"UI / UXデザイン",ko:"UI / UX 디자인",ar:"تصميم واجهة وتجربة المستخدم",hi:"यूआई / यूएक्स डिज़ाइन",es:"Diseño UI / UX",fr:"Design UI / UX",ru:"Дизайн UI / UX",sv:"UI / UX-design",zh:"UI / UX 设计",de:"UI / UX Design",he:"עיצוב UI / UX"}],
    ["social-media",{en:"Social Media & Banners",fa:"شبکه‌های اجتماعی و بنر",ja:"SNS・バナー",ko:"소셜 미디어 및 배너",ar:"وسائل التواصل واللافتات",hi:"सोशल मीडिया और बैनर",es:"Redes sociales y banners",fr:"Réseaux sociaux et bannières",ru:"Соцсети и баннеры",sv:"Sociala medier och banners",zh:"社交媒体与横幅",de:"Social Media & Banner",he:"רשתות חברתיות ובאנרים"}],
    ["packaging",{en:"Packaging",fa:"بسته‌بندی",ja:"パッケージ",ko:"패키지 디자인",ar:"التغليف",hi:"पैकेजिंग",es:"Packaging",fr:"Packaging",ru:"Упаковка",sv:"Förpackning",zh:"包装设计",de:"Verpackungsdesign",he:"אריזות"}],
    ["other",{en:"Other",fa:"سایر",ja:"その他",ko:"기타",ar:"أخرى",hi:"अन्य",es:"Otro",fr:"Autre",ru:"Другое",sv:"Övrigt",zh:"其他",de:"Sonstiges",he:"אחר"}]
  ];
  async function loadProducts(){
    const target=$("admin-product-list");if(target)target.innerHTML='<p class="form-note">Loading saved products…</p>';
    const q=await client.from("products").select("id,slug,title,description,category,price,currency,payment_methods,images,is_featured,show_in_3d,status,sort_order,created_at").order("created_at",{ascending:false});
    if(q.error){if(target)target.innerHTML='<p class="form-note">Could not load products: '+safe(q.error.message)+'</p>';throw q.error;}
    productRows=q.data||[];
    render();
    if(!target)return;
    target.innerHTML=productRows.length?productRows.map(p=>{
      const name=p.title?.[language]||p.title?.en||"Untitled product",category=p.category?.[language]||p.category?.en||"";
      const image=Array.isArray(p.images)&&p.images[0]?'<img class="admin-product-image" src="'+safe(p.images[0])+'" alt="" loading="lazy">':'<div class="admin-product-image admin-product-no-image">K</div>';
      const price=p.price===null||p.price===undefined?"":'<small>'+safe(String(p.price))+' '+safe(p.currency||"")+'</small>';
      return '<article class="admin-product-row">'+image+'<div class="admin-product-info"><strong>'+safe(name)+'</strong><small>'+safe(category)+' · '+safe(p.status||"draft")+'</small>'+price+'<small>'+((p.images||[]).length)+' image(s)</small></div><div class="admin-product-actions"><button type="button" class="cancel-button" data-product-edit="'+safe(p.id)+'">EDIT</button><button type="button" class="cancel-button" data-product-featured="'+safe(p.id)+'">'+(p.is_featured?"★ HOME GALLERY":"☆ SHOW IN HOME GALLERY")+'</button><button type="button" class="cancel-button" data-product-3d="'+safe(p.id)+'">'+(p.show_in_3d?"★ REMOVE FROM 3D":"☆ SHOW IN 3D") +'</button><button type="button" class="cancel-button" data-product-delete="'+safe(p.id)+'">DELETE</button></div></article>';
    }).join(""):'<p class="form-note">No products saved yet.</p>';
  }
  function renderProductCategoryOptions(){
    const select=$("product-category");if(!select)return;
    const selected=select.value;
    select.innerHTML='<option value="">'+(language==="fa"?"دسته‌بندی را انتخاب کنید":language==="ja"?"カテゴリーを選択":"Choose a category")+'</option>'+productCategoryOptions.map(([key,labels])=>'<option value="'+key+'">'+safe(labels[language]||labels.en)+'</option>').join("");
    if(productCategoryOptions.some(([key])=>key===selected))select.value=selected;
  }
  renderProductCategoryOptions();
  renderProductImagePreview();
  function renderProductImagePreview(){
    const target=$("product-image-preview");if(!target)return;
    productPreviewObjectUrls.forEach(url=>URL.revokeObjectURL(url));productPreviewObjectUrls=[];
    const existing=existingProductImages.map((url,i)=>'<div class="product-image-thumb"><img src="'+safe(url)+'" alt="Saved product image '+(i+1)+'"><span>Saved image '+(i+1)+(i===0?' · PRIMARY':'')+'</span><div class="product-image-thumb-actions"><button type="button" data-product-image-primary="'+i+'" '+(i===0?'disabled':'')+'>Set primary</button><button type="button" data-product-image-remove="'+i+'">Remove</button></div></div>').join("");
    const pending=selectedProductImageFiles.map((file,i)=>{const url=URL.createObjectURL(file);productPreviewObjectUrls.push(url);return '<div class="product-image-thumb"><img src="'+url+'" alt="'+safe(file.name)+'"><span>'+safe(file.name)+'</span><div class="product-image-thumb-actions"><button type="button" data-product-pending-remove="'+i+'">Remove</button></div></div>';}).join("");
    target.innerHTML=existing+pending||'<p class="form-note">No images selected.</p>';
  }
  function resetProductForm(){
    $("product-form").reset();$("product-id").value="";$("product-status-message").textContent="";if($("product-featured"))$("product-featured").checked=false;
    existingProductImages=[];selectedProductImageFiles=[];$("product-image-gallery").value="";$("product-image-camera").value="";renderProductImagePreview();renderProductCategoryOptions();
  }
  function addProductImageFiles(fileList){
    const files=[...(fileList||[])];if(!files.length)return;
    const next=[...selectedProductImageFiles,...files];
    if(existingProductImages.length+next.length>10){$("product-status-message").textContent="A product can contain no more than 10 images.";return;}
    const invalid=files.find(file=>!/^image\/(jpeg|png|webp|gif)$/i.test(file.type)||file.size>25*1024*1024);
    if(invalid){$("product-status-message").textContent="Use JPG, PNG, WEBP or GIF images up to 25 MB each.";return;}
    selectedProductImageFiles=next;$("product-status-message").textContent="Selected "+selectedProductImageFiles.length+" new image(s).";renderProductImagePreview();
  }
  $("product-image-preview").addEventListener("click",e=>{
    const remove=e.target.closest("[data-product-image-remove]"),primary=e.target.closest("[data-product-image-primary]"),pending=e.target.closest("[data-product-pending-remove]");
    if(remove){existingProductImages.splice(Number(remove.dataset.productImageRemove),1);renderProductImagePreview();}
    if(primary){const index=Number(primary.dataset.productImagePrimary);if(index>0&&index<existingProductImages.length){const [url]=existingProductImages.splice(index,1);existingProductImages.unshift(url);renderProductImagePreview();}}
    if(pending){selectedProductImageFiles.splice(Number(pending.dataset.productPendingRemove),1);renderProductImagePreview();}
  });
  $("product-gallery-button").addEventListener("click",()=>$("product-image-gallery").click());
  $("product-camera-button").addEventListener("click",()=>$("product-image-camera").click());
  $("product-image-gallery").addEventListener("change",e=>{addProductImageFiles(e.target.files);e.target.value="";});
  $("product-image-camera").addEventListener("change",e=>{addProductImageFiles(e.target.files);e.target.value="";});
  async function optimizeProductImage(file){
    if(file.type==="image/gif")return file;
    const maxSide=1800;
    let bitmap=null,source=null,width=0,height=0;
    if(typeof createImageBitmap==="function"){
      try{bitmap=await createImageBitmap(file);source=bitmap;width=bitmap.width;height=bitmap.height;}catch(_){}
    }
    if(!source){
      const url=URL.createObjectURL(file);
      try{
        const img=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error("Could not read image: "+file.name));image.src=url;});
        source=img;width=img.naturalWidth;height=img.naturalHeight;
      }finally{URL.revokeObjectURL(url);}
    }
    const scale=Math.min(1,maxSide/Math.max(width,height));
    const canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
    const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Image optimization is unavailable on this browser.");
    ctx.drawImage(source,0,0,canvas.width,canvas.height);if(bitmap)bitmap.close();
    let blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",0.82));
    if(!blob)throw new Error("Could not optimize image: "+file.name);
    if(blob.type!=="image/webp")blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.84));
    if(!blob)throw new Error("Could not encode image: "+file.name);
    const ext=blob.type==="image/webp"?"webp":blob.type==="image/jpeg"?"jpg":"png";
    const safeName=(file.name.replace(/\\.[^.]+$/,"")||"product-image")+"."+ext;
    return new File([blob],safeName,{type:blob.type||"image/png",lastModified:Date.now()});
  }
  $("product-cancel").addEventListener("click",resetProductForm);
  $("product-form").addEventListener("submit",async e=>{
    e.preventDefault();const b=document.querySelector('#product-form [type="submit"]');b.disabled=true;$("product-status-message").textContent="Saving product…";
    try{
      const categoryKey=$("product-category").value;if(!categoryKey)throw new Error("Choose a product category.");
      const categoryOption=productCategoryOptions.find(([key])=>key===categoryKey);
      const category=Object.fromEntries(languageMeta.map(([code])=>[code,categoryOption[1][code]||categoryOption[1].en]));
      const priceText=$("product-price").value.trim();let price=null;const currency=$("product-currency").value||"USD";
      if(priceText){price=Number(priceText);if(!Number.isFinite(price)||price<0)throw new Error("Enter a valid product price.");}
      const paymentMethods=[...document.querySelectorAll("[data-payment-method]:checked")].map(el=>el.value);
      const id=$("product-id").value;
      const title=readTranslations("product-title"),description=readTranslations("product-description");
      if(!title.en)throw new Error("Enter the product title in English.");
      const images=[...existingProductImages];
      for(let index=0;index<selectedProductImageFiles.length;index++){
        const file=selectedProductImageFiles[index];
        $("product-status-message").textContent="Optimizing image "+(index+1)+" of "+selectedProductImageFiles.length+"…";
        const optimized=await optimizeProductImage(file);
        const ext=optimized.type==="image/webp"?"webp":(optimized.name.split(".").pop()||"gif").toLowerCase().replace(/[^a-z0-9]/g,"");
        const path="products/"+crypto.randomUUID()+"."+ext;
        $("product-status-message").textContent="Uploading image "+(index+1)+" of "+selectedProductImageFiles.length+"…";
        const upload=await client.storage.from("katana-products").upload(path,optimized,{upsert:false,contentType:optimized.type});
        if(upload.error)throw new Error("Image "+(index+1)+" ("+file.name+"): "+upload.error.message);
        images.push(client.storage.from("katana-products").getPublicUrl(path).data.publicUrl);
      }
      $("product-status-message").textContent="Saving product details…";
      const payload={category,title,description,price,currency,payment_methods:paymentMethods,images,is_featured:$("product-featured")?.checked||false,updated_at:new Date().toISOString()};
      if(!id){
        payload.slug="product-"+crypto.randomUUID();
        payload.status="published";
      }
      const q=id?await client.from("products").update(payload).eq("id",id):await client.from("products").insert(payload);
      if(q.error)throw q.error;
      resetProductForm();await loadProducts();$("product-status-message").textContent="Product saved successfully.";
    }catch(err){$("product-status-message").textContent=err.message||"Could not save product.";}
    finally{b.disabled=false;}
  });
  $("admin-product-list").addEventListener("click",async e=>{
    const edit=e.target.closest("[data-product-edit]"),del=e.target.closest("[data-product-delete]"),feature=e.target.closest("[data-product-featured]"),threeD=e.target.closest("[data-product-3d]");
    if(threeD){const p=productRows.find(x=>x.id===threeD.dataset.product3d);if(!p)return;threeD.disabled=true;try{const q=await client.from("products").update({show_in_3d:!p.show_in_3d,updated_at:new Date().toISOString()}).eq("id",p.id);if(q.error)throw q.error;await loadProducts();$("product-status-message").textContent=p.show_in_3d?"Removed from 3D showcase.":"Selected for 3D showcase.";}catch(err){$("product-status-message").textContent=err.message||"Could not update 3D selection.";}finally{threeD.disabled=false;}return;}
    if(feature){const p=productRows.find(x=>x.id===feature.dataset.productFeatured);if(!p)return;feature.disabled=true;try{const q=await client.from("products").update({is_featured:!p.is_featured,updated_at:new Date().toISOString()}).eq("id",p.id);if(q.error)throw q.error;await loadProducts();$("product-status-message").textContent=p.is_featured?"Product selected for the homepage gallery.":"Product removed from homepage gallery.";}catch(err){$("product-status-message").textContent=err.message||"Could not update featured status.";}finally{feature.disabled=false;}}

    if(edit){
      const p=productRows.find(x=>x.id===edit.dataset.productEdit);if(!p)return;
      $("product-id").value=p.id;
      const categoryValue=p.category?.en||"";
      const match=productCategoryOptions.find(([key,labels])=>key===categoryValue||Object.values(labels).some(label=>String(label).toLowerCase()===String(categoryValue).toLowerCase()));
      $("product-category").value=match?.[0]||"other";
      fillTranslations("product-title",p.title||{});
      fillTranslations("product-description",p.description||{});
      $("product-price").value=p.price!==null&&p.price!==undefined?String(p.price):"";$("product-currency").value=p.currency||"USD";if($("product-featured"))$("product-featured").checked=!!p.is_featured;const savedPaymentMethods=Array.isArray(p.payment_methods)?p.payment_methods:[];document.querySelectorAll("[data-payment-method]").forEach(el=>{el.checked=savedPaymentMethods.includes(el.value);});
      existingProductImages=Array.isArray(p.images)?[...p.images]:[];selectedProductImageFiles=[];
      $("product-image-gallery").value="";$("product-image-camera").value="";renderProductImagePreview();
      $("product-status-message").textContent="Editing: "+(p.title?.[language]||p.title?.en||"product");
    }
    if(del){
      const p=productRows.find(x=>x.id===del.dataset.productDelete);if(!p||!confirm('Delete "'+(p.title?.en||"product")+'"?'))return;
      try{const q=await client.from("products").delete().eq("id",p.id);if(q.error)throw q.error;await loadProducts();$("product-status-message").textContent="Product deleted.";}catch(err){$("product-status-message").textContent=err.message||"Could not delete product.";}
    }
  });
  const languageMeta=[["en","🇬🇧 English"],["fa","🇮🇷 پارسی (Parsi)"],["ja","🇯🇵 日本語"],["ko","🇰🇷 한국어"],["ar","🇸🇦 العربية"],["hi","🇮🇳 हिन्दी"],["es","🇪🇸 Español"],["fr","🇫🇷 Français"],["ru","🇷🇺 Русский"],["sv","🇸🇪 Svenska"],["zh","🇨🇳 中文"],["de","🇩🇪 Deutsch"],["he","🇮🇱 עברית"]];
  function buildTranslationFields(prefix,kind,maxLength){
    const target=$(prefix+"-translations");if(!target)return;
    const isProduct=prefix.startsWith("product-");
    const options=languageMeta.map(([code,label])=>'<option value="'+code+'">'+safe(label)+' ( '+code+' )</option>').join("");
    const fields=languageMeta.map(([code,label])=>'<label data-language-panel="'+code+'" '+(code!=="en"?'hidden':'')+' >'+safe(label)+(code==="en"?' *':'')+(kind==="textarea"?'<textarea id="'+prefix+'-'+code+'" rows="3" maxlength="'+maxLength+'" dir="'+(["fa","ar","he"].includes(code)?"rtl":"ltr")+'" '+(code==="en"?'required':'')+'></textarea>':'<input id="'+prefix+'-'+code+'" maxlength="'+maxLength+'" dir="'+(["fa","ar","he"].includes(code)?"rtl":"ltr")+'" '+(code==="en"?'required':'')+'>')+'</label>').join("");
    target.innerHTML='<div class="translation-toolbar"><label>Choose language<select data-translation-picker="'+prefix+'">'+options+'</select></label></div>'+fields;
    const picker=target.querySelector("[data-translation-picker]");picker.addEventListener("change",()=>target.querySelectorAll("[data-language-panel]").forEach(panel=>{panel.hidden=panel.dataset.languagePanel!==picker.value;}));
  }
  function readTranslations(prefix){return Object.fromEntries(languageMeta.map(([code])=>[code,$(prefix+"-"+code)?.value.trim()||""]));}
  function fillTranslations(prefix,values){languageMeta.forEach(([code])=>{const el=$(prefix+"-"+code);if(el)el.value=values?.[code]||"";});}
  buildTranslationFields("product-title","input",80);
  buildTranslationFields("product-description","textarea",1200);
  buildTranslationFields("project-title","input",80);
  buildTranslationFields("project-description","textarea",300);

  function buildContentEditor(){
    const keySelect=$("content-key"),wrap=$("content-translations");
    const keys=Object.keys(pageText.en).filter(k=>typeof pageText.en[k]==="string");
    keySelect.innerHTML=keys.map(k=>'<option value="'+safe(k)+'">'+safe(k)+'</option>').join("");
    const options=languageMeta.map(([code,label])=>'<option value="'+code+'">'+safe(label)+' ( '+code+' )</option>').join("");
    wrap.innerHTML='<div class="translation-toolbar"><label>Choose language<select id="content-language-select">'+options+'</select></label></div>'+languageMeta.map(([code,label])=>'<label data-language-panel="'+code+'" '+(code==="en"?'':'hidden')+' >'+safe(label)+'<input type="text" data-content-language="'+code+'" maxlength="1200"></label>').join("");
    $("content-language-select").addEventListener("change",e=>wrap.querySelectorAll("[data-language-panel]").forEach(panel=>{panel.hidden=panel.dataset.languagePanel!==e.target.value;}));
  }
  function fillContentEditor(row){
    $("content-id").value=row?.id||"";$("content-key").value=row?.content_key||$("content-key").value;
    const values=row?.title||{};
    document.querySelectorAll("[data-content-language]").forEach(input=>{input.value=values[input.dataset.contentLanguage]||"";});
    $("content-status").value=row?.status||"published";
  }
  function renderContentRows(){
    const target=$("admin-content-list");if(!target)return;
    target.innerHTML=contentRows.length?contentRows.map(row=>'<div class="admin-row"><div><strong>'+safe(row.content_key)+'</strong><small>'+safe((row.status||"draft").toUpperCase())+'</small></div><div class="row-actions"><button type="button" data-content-edit="'+safe(row.id)+'">EDIT</button><button type="button" data-content-delete="'+safe(row.id)+'">DELETE</button></div></div>').join(""):'<p class="category-empty">No custom page text saved yet.</p>';
  }
  async function loadContent(){
    const q=await client.from("site_content").select("id,content_key,title,body,status,sort_order").order("sort_order").order("created_at",{ascending:false});
    if(q.error)throw q.error;contentRows=q.data||[];renderContentRows();
  }
  async function loadPublicContent(){
    Object.entries(basePageText).forEach(([code,dict])=>Object.assign(pageText[code],dict));
    try{
      const q=await client.from("site_content").select("content_key,title").eq("status","published");
      if(q.error)throw q.error;
      (q.data||[]).forEach(row=>{
        if(!Object.prototype.hasOwnProperty.call(pageText.en,row.content_key))return;
        for(const [code] of languageMeta){
          const value=row.title?.[code];
          if(typeof value==="string"&&value.trim())pageText[code][row.content_key]=value;
        }
      });
    }catch(err){console.warn("KATANA optional page content:",err.message||err);}
  }
  buildContentEditor();
  fillContentEditor(null);
  $("content-clear").addEventListener("click",()=>fillContentEditor(null));
  $("content-form").addEventListener("submit",async e=>{
    e.preventDefault();const b=document.querySelector('#content-form [type="submit"]');b.disabled=true;$("content-status-message").textContent="Saving translations…";
    try{
      const title={};document.querySelectorAll("[data-content-language]").forEach(input=>{title[input.dataset.contentLanguage]=input.value.trim();});
      const english=title.en||"";if(!english)throw new Error("Enter the English text so the field has a fallback.");
      const key=$("content-key").value,id=$("content-id").value;
      const payload={content_key:key,title,body:{},status:$("content-status").value,updated_at:new Date().toISOString()};
      const q=id?await client.from("site_content").update(payload).eq("id",id):await client.from("site_content").insert(payload);
      if(q.error)throw q.error;
      fillContentEditor(null);await loadContent();await loadPublicContent();setLanguage(language);
      $("content-status-message").textContent="Translations saved and the published page text refreshed.";
    }catch(err){$("content-status-message").textContent=err.message||"Could not save translations.";}
    finally{b.disabled=false;}
  });
  $("admin-content-list").addEventListener("click",async e=>{
    const edit=e.target.closest("[data-content-edit]"),del=e.target.closest("[data-content-delete]");
    if(edit){const row=contentRows.find(x=>x.id===edit.dataset.contentEdit);if(row)fillContentEditor(row);}
    if(del){const row=contentRows.find(x=>x.id===del.dataset.contentDelete);if(!row||!confirm('Delete custom text for "'+row.content_key+'"?'))return;
      const q=await client.from("site_content").delete().eq("id",row.id);if(q.error){$("content-status-message").textContent=q.error.message;return;}
      await loadContent();await loadPublicContent();setLanguage(language);
    }
  });
  function openModal(){modal.hidden=false;document.body.classList.add("modal-open");}
  function closeModal(){modal.hidden=true;document.body.classList.remove("modal-open");resetForm();}
  let editingProjectImages=[];
  function clearProjectImagePreviews(){editingProjectImages.forEach(item=>{if(item.previewUrl)URL.revokeObjectURL(item.previewUrl);});}
  function renderProjectImageEditor(){const target=$("project-image-editor");if(!target)return;target.innerHTML=editingProjectImages.length?editingProjectImages.map((item,index)=>'<div class="project-image-edit-card"><img src="'+safe(item.previewUrl||item.url)+'" alt="Portfolio image '+(index+1)+'"><small>'+(index===0?'MAIN IMAGE':'IMAGE '+(index+1))+(item.file?' · NEW FILE':'')+'</small><div class="project-image-edit-actions">'+(index!==0?'<button type="button" data-project-image-cover="'+index+'">Set main</button>':'<button type="button" disabled>Main image</button>')+'<label class="project-image-replace">Replace<input type="file" accept="image/jpeg,image/png,image/webp" data-project-image-replace="'+index+'"></label><button type="button" data-project-image-remove="'+index+'">Remove</button></div></div>').join(""):'<p class="form-note">No images saved yet. Add images above.</p>';}
  let activePortfolioConfigId="graphic-design",activePortfolioConfigLanguage="en";
  function fillPortfolioCategoryEditor(){
    const config=portfolioCategoryConfig(),category=config[activePortfolioConfigId],language=activePortfolioConfigLanguage;
    $("portfolio-category-config-select").value=activePortfolioConfigId;$("portfolio-category-language-select").value=language;
    $("portfolio-category-title-input").value=category.title?.[language]||category.title?.en||"";
    $("portfolio-category-description-input").value=category.description?.[language]||category.description?.en||"";
    $("portfolio-category-enabled").checked=category.enabled!==false;
  }
  function initializePortfolioCategoryManager(){
    const categorySelect=$("portfolio-category-config-select"),languageSelect=$("portfolio-category-language-select");
    if(!categorySelect||!languageSelect||categorySelect.dataset.ready)return;
    languageSelect.innerHTML=languageMeta.map(([code,label])=>'<option value="'+code+'">'+safe(label)+'</option>').join("");
    categorySelect.addEventListener("change",()=>{activePortfolioConfigId=categorySelect.value;fillPortfolioCategoryEditor();});
    languageSelect.addEventListener("change",()=>{activePortfolioConfigLanguage=languageSelect.value;fillPortfolioCategoryEditor();});
    $("save-portfolio-category").addEventListener("click",async()=>{
      const button=$("save-portfolio-category"),status=$("portfolio-category-status");button.disabled=true;status.textContent="Saving area settings…";
      try{
        const latest=await client.from("site_settings").select("settings").eq("id",true).maybeSingle();if(latest.error)throw latest.error;if(!latest.data)throw new Error("Site settings row was not found.");
        const current=latest.data.settings||{},updated=normalizePortfolioCategories(current.portfolioCategories||siteSettings.portfolioCategories||{});
        updated[activePortfolioConfigId]={...updated[activePortfolioConfigId],title:{...updated[activePortfolioConfigId].title,[activePortfolioConfigLanguage]:$("portfolio-category-title-input").value.trim()},description:{...updated[activePortfolioConfigId].description,[activePortfolioConfigLanguage]:$("portfolio-category-description-input").value.trim()},enabled:$("portfolio-category-enabled").checked};
        const saved=await client.from("site_settings").update({settings:{...current,portfolioCategories:updated},updated_at:new Date().toISOString()}).eq("id",true).select("id,settings").maybeSingle();if(saved.error)throw saved.error;if(!saved.data)throw new Error("No settings row was updated.");
        siteSettings.portfolioCategories=normalizePortfolioCategories(saved.data.settings.portfolioCategories);render();status.textContent="Area settings saved and published.";
      }catch(error){status.textContent=error.message||"Could not save area settings.";}finally{button.disabled=false;}
    });
    categorySelect.dataset.ready="1";languageSelect.value=activePortfolioConfigLanguage;fillPortfolioCategoryEditor();
  }

  async function createPortfolioWatermark(file){
    if(!/^image\/(jpeg|png|webp)$/.test(file.type))throw new Error("برای محافظت از تصویر، فقط JPG، PNG یا WEBP مجاز است.");
    const bitmap=await createImageBitmap(file),scale=Math.min(1,2200/Math.max(bitmap.width,bitmap.height)),width=Math.max(1,Math.round(bitmap.width*scale)),height=Math.max(1,Math.round(bitmap.height*scale)),canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;const ctx=canvas.getContext("2d",{alpha:false});if(!ctx)throw new Error("امکان پردازش تصویر در این مرورگر وجود ندارد.");
    ctx.drawImage(bitmap,0,0,width,height);bitmap.close?.();
    const fontSize=Math.max(20,Math.round(Math.min(width,height)/18)),tile=Math.max(190,Math.round(width/2.5));
    ctx.save();ctx.translate(width/2,height/2);ctx.rotate(-Math.PI/5);ctx.font="800 "+fontSize+"px Arial,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
    const text="KATANA STUDIO",rows=Math.ceil((width+height)/tile);
    for(let y=-rows;y<=rows;y++)for(let x=-rows;x<=rows;x++){const px=x*tile,py=y*tile;ctx.lineWidth=Math.max(1,fontSize/18);ctx.strokeStyle="rgba(0,0,0,.24)";ctx.fillStyle="rgba(255,255,255,.34)";ctx.strokeText(text,px,py);ctx.fillText(text,px,py);}
    ctx.restore();ctx.save();const band=Math.max(38,fontSize*1.65);ctx.fillStyle="rgba(0,0,0,.58)";ctx.fillRect(0,height-band,width,band);ctx.fillStyle="#fff";ctx.font="700 "+Math.max(16,Math.round(fontSize*.58))+"px Arial,sans-serif";ctx.textAlign="right";ctx.textBaseline="middle";ctx.fillText("KATANA STUDIO  •  ORIGINAL WORK",width-18,height-band/2);ctx.restore();
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",.88));if(!blob)throw new Error("ساخت نسخه واترمارک‌دار ناموفق بود.");
    return new File([blob],"katana-protected-"+crypto.randomUUID()+".webp",{type:"image/webp"});
  }
  async function uploadProtectedPortfolioImage(file){
    if(!/^image\/(jpeg|png|webp)$/.test(file.type))throw new Error("فرمت امن تصاویر: JPG، PNG یا WEBP.");
    if(file.size>25*1024*1024)throw new Error("هر تصویر باید حداکثر ۲۵ مگابایت باشد.");
    const id=crypto.randomUUID(),ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg",sourcePath="originals/"+id+"."+ext,derivativePath="portfolio/protected-"+id+".webp";
    const original=await client.storage.from("katana-originals").upload(sourcePath,file,{upsert:false,contentType:file.type});
    if(original.error)throw original.error;
    try{const derivative=await createPortfolioWatermark(file),upload=await client.storage.from("katana-portfolio").upload(derivativePath,derivative,{upsert:false,contentType:"image/webp",cacheControl:"31536000"});if(upload.error)throw upload.error;return {url:client.storage.from("katana-portfolio").getPublicUrl(derivativePath).data.publicUrl,sourcePath};}
    catch(error){await client.storage.from("katana-originals").remove([sourcePath]);throw error;}
  }
  function publicStorageObject(url){
    try{const u=new URL(url),marker="/storage/v1/object/public/";if(!u.pathname.includes(marker))return null;const rest=decodeURIComponent(u.pathname.split(marker)[1]),slash=rest.indexOf("/");if(slash<1)return null;return {bucket:rest.slice(0,slash),path:rest.slice(slash+1)};}catch(_){return null;}
  }
  async function protectExistingPortfolio(){
    const button=$("protect-existing-portfolio"),status=$("protect-existing-portfolio-status");if(!button||button.disabled)return;
    const pending=projects.filter(p=>(p.image||p.images.length)&&p.watermarkVersion<1);
    if(!pending.length){status.textContent="همه نمونه‌کارهای موجود دارای نسخه واترمارک‌دار هستند.";return;}
    if(!confirm("تصاویر نمونه‌کارهای قدیمی به نسخه واترمارک‌دار تبدیل و نسخه اصلی در مخزن خصوصی ذخیره می‌شود. ادامه می‌دهید؟"))return;
    button.disabled=true;let done=0;
    try{
      for(const project of pending){
        const urls=[project.image,...project.images].filter(Boolean),unique=[...new Set(urls)],converted=new Map(),oldObjects=[];
        for(const url of unique){const response=await fetch(url,{mode:"cors",cache:"no-store"});if(!response.ok)throw new Error("دریافت تصویر قدیمی ناموفق بود: "+response.status);const blob=await response.blob(),mime=blob.type||"image/webp";if(!["image/jpeg","image/png","image/webp"].includes(mime))throw new Error("فرمت یکی از تصاویر قدیمی پشتیبانی نمی‌شود.");const file=new File([blob],"legacy-portfolio-image."+({"image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[mime]),{type:mime}),saved=await uploadProtectedPortfolioImage(file);converted.set(url,saved);const old=publicStorageObject(url);if(old)oldObjects.push({url,...old});}
        const nextCover=project.image?converted.get(project.image):null,nextImages=project.images.map(url=>converted.get(url)?.url||url),nextPaths=project.images.map(url=>converted.get(url)?.sourcePath||"");
        const update=await client.from("portfolio").update({cover_image:nextCover?.url||null,images:nextImages,original_cover_path:nextCover?.sourcePath||null,original_images_paths:nextPaths,watermark_version:1,updated_at:new Date().toISOString()}).eq("id",project.id);if(update.error)throw update.error;
        for(const old of oldObjects){if(!["katana-portfolio","katana-products"].includes(old.bucket))continue;const [otherPortfolio,products,settings,content]=await Promise.all([client.from("portfolio").select("id,cover_image,images").neq("id",project.id),client.from("products").select("id,images"),client.from("site_settings").select("settings"),client.from("site_content").select("title,body")]);if(otherPortfolio.error||products.error||settings.error||content.error)continue;const refs=[...(otherPortfolio.data||[]),...(products.data||[]),...(settings.data||[]),...(content.data||[])];if(refs.some(row=>JSON.stringify(row).includes(old.url)||JSON.stringify(row).includes(old.path)))continue;await client.storage.from(old.bucket).remove([old.path]);}
        done++;status.textContent="محافظت شد: "+done+" از "+pending.length+" نمونه‌کار";
      }
      await loadProjects();status.textContent="محافظت نمونه‌کارهای قدیمی تکمیل شد: "+done+" مورد.";
    }catch(error){status.textContent="متوقف شد؛ موارد تکمیل‌شده حفظ شده‌اند. خطا: "+(error.message||"نامشخص");await loadProjects();}
    finally{button.disabled=false;}
  }
  $("protect-existing-portfolio")?.addEventListener("click",protectExistingPortfolio);
  function resetForm(){form.reset();$("project-id").value="";$("modal-title").textContent="Add a project";$("cancel-edit").hidden=true;editingImageUrl="";clearProjectImagePreviews();editingProjectImages=[];renderProjectImageEditor();$("project-featured").checked=false;$("project-show-in-3d").checked=false;$("project-sort-order").value="0";setStatus("");}
  function showLogin(){authPanel.hidden=false;workspace.hidden=true;form.hidden=true;}
  function initializeAdminNavigation(){
    const select=$("admin-section-select");if(!select||select.dataset.ready)return;
    const sections=[...workspace.querySelectorAll("[data-admin-section]")];
    const show=id=>sections.forEach(section=>{section.hidden=section.id!==id;});
    select.addEventListener("change",()=>show(select.value));workspace.addEventListener("click",event=>{const shortcut=event.target.closest("[data-open-admin-section]");if(!shortcut)return;select.value=shortcut.dataset.openAdminSection;select.dispatchEvent(new Event("change"));});select.dataset.ready="1";show(select.value||"admin-unified-dashboard");
  }
  function showWorkspace(user){authPanel.hidden=true;workspace.hidden=false;form.hidden=false;$("admin-identity").textContent=user.email||"Administrator";initializeAdminNavigation();initializePortfolioCategoryManager();fillSiteSettingsForm();}
  const OWNER_EMAIL="mehdi.reisee74.11.11@gmail.com";
  async function verifyAdmin(user){
    if(!user||!user.id)throw new Error("No authenticated user was returned. Please sign in again.");
    if(!user.email_confirmed_at)throw new Error("Email is not verified yet. Open the confirmation email first, then sign in again.");
    const q=await client.from("profiles").select("role").eq("id",user.id).maybeSingle();
    if(q.error)throw new Error("Could not verify administrator permissions: "+q.error.message);
    if(!q.data)throw new Error("Your account profile was not created. Contact the project owner before retrying.");
    if(q.data.role!=="admin")throw new Error("This email is not approved as the KATANA owner. Use the verified owner email address.");
    return true;
  }
  async function refreshSession(){
    const q=await client.auth.getSession();if(q.error)throw q.error;
    if(!q.data.session){showLogin();return;}
    try{await verifyAdmin(q.data.session.user);showWorkspace(q.data.session.user);await loadProjects();await loadProducts();await loadContent();}
    catch(err){showLogin();$("auth-status").textContent=err.message;if(/not approved|not created|not verified/i.test(err.message))await client.auth.signOut();}
  }
  try{
    if(!window.supabase||!CONFIG.supabaseUrl||!CONFIG.supabaseKey)throw new Error("Supabase configuration is missing.");
    client=window.supabase.createClient(CONFIG.supabaseUrl,CONFIG.supabaseKey);
    const header=document.querySelector("header"),lang=document.createElement("select");lang.id="site-language";lang.setAttribute("aria-label","Language");lang.innerHTML='<option value="fa">🇮🇷 پارسی (Parsi)</option><option value="en">🇬🇧 English</option><option value="ja">🇯🇵 日本語</option><option value="ko">🇰🇷 한국어</option><option value="ar">🇸🇦 العربية</option><option value="hi">🇮🇳 हिन्दी</option><option value="es">🇪🇸 Español</option><option value="fr">🇫🇷 Français</option><option value="ru">🇷🇺 Русский</option><option value="sv">🇸🇪 Svenska</option><option value="zh">🇨🇳 中文</option><option value="de">🇩🇪 Deutsch</option><option value="he">🇮🇱 עברית</option>';lang.value=language;lang.style.cssText="background:#111;color:#eee;border:1px solid #444;padding:8px;max-width:100px";lang.addEventListener("change",()=>setLanguage(lang.value));header.querySelector(".header-tools").appendChild(lang);
    await loadPublicContent();setLanguage(language);await loadSiteSettings();await loadProjects();await refreshSession();
  }catch(err){console.error("KATANA initialization:",err);$("portfolio-empty").hidden=false;$("portfolio-empty").textContent="Portfolio connection unavailable. Please refresh later.";}
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",function(e){const t=document.querySelector(this.getAttribute("href"));if(t){e.preventDefault();t.scrollIntoView({behavior:"smooth"});}}));
  const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.15});document.querySelectorAll(".section,.service").forEach(el=>{el.classList.add("reveal");observer.observe(el);});
  const year=document.querySelector(".current-year");if(year)year.textContent=new Date().getFullYear();
  $("open-admin").addEventListener("click",openModal);$("close-admin").addEventListener("click",closeModal);$("cancel-edit").addEventListener("click",resetForm);
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal();if(e.key==="Escape"&&!$("project-detail-modal").hidden)closeProjectDetail();});$("portfolio-filter").addEventListener("change",e=>{activePortfolioCategory=e.target.value;render();});$("portfolio-tabs").addEventListener("click",e=>{const tab=e.target.closest("[data-portfolio-category]");if(!tab)return;activePortfolioCategory=tab.dataset.portfolioCategory;$("portfolio-filter").value=activePortfolioCategory;render();});$("portfolio-search").addEventListener("input",render);$("portfolio-sort").addEventListener("change",render);grid.addEventListener("click",e=>{const open=e.target.closest("[data-open-project]");if(open){const id=open.dataset.openProject,p=projects.find(x=>x.id===id)||(id.startsWith("product:")?productRows.find(x=>x.id===id.slice(8)):null);if(p)openProjectDetail(id.startsWith("product:")?productAsPortfolioItem(p):p);}});$("project-detail-close").addEventListener("click",closeProjectDetail);$("project-detail-modal").addEventListener("click",e=>{if(e.target.id==="project-detail-modal")closeProjectDetail();});
  login.addEventListener("submit",async e=>{
    e.preventDefault();const b=login.querySelector('[type="submit"]');b.disabled=true;$("auth-status").textContent="Checking credentials…";
    try{
      const q=await client.auth.signInWithPassword({email:$("admin-email").value.trim().toLowerCase(),password:$("admin-password").value});
      if(q.error)throw q.error;
      await verifyAdmin(q.data.user);showWorkspace(q.data.user);$("auth-status").textContent="";
      await loadProjects();await loadProducts();await loadContent();
    }catch(err){
      $("auth-status").textContent=err.message||"Sign in failed. Check the email and password.";
      if(client&&(/not approved|not created|not verified/i.test(err.message||"")))await client.auth.signOut();
    }finally{b.disabled=false;}
  });
  $("create-admin").addEventListener("click",async()=>{
    const email=$("admin-email").value.trim(),password=$("admin-password").value;
    if(!email||!password){$("auth-status").textContent="Enter the project owner's email and choose a password first.";return;}
    if(email.toLowerCase()!==OWNER_EMAIL){$("auth-status").textContent="For security, owner registration is restricted to the verified project-owner email address.";return;}
    if(password.length<8){$("auth-status").textContent="Password must be at least 8 characters.";return;}
    const b=$("create-admin");b.disabled=true;$("auth-status").textContent="Creating account…";
    try{
      const q=await client.auth.signUp({email:OWNER_EMAIL,password,options:{emailRedirectTo:"https://mehdireisi.github.io/katana-studio/"}});
      if(q.error)throw q.error;
      $("auth-status").textContent=q.data.session?"Owner account created. Verifying administrator access…":"Registration request accepted. Check the project-owner inbox and confirm the email; then return here and sign in.";
      if(q.data.session)await refreshSession();
    }catch(err){$("auth-status").textContent=err.message||"Could not create the owner account. Check Supabase Auth email settings and try again.";}
    finally{b.disabled=false;}
  });
  $("project-upload").addEventListener("change",e=>{const files=[...e.target.files];if(editingProjectImages.length+files.length>10){setStatus("A project can contain no more than 10 images in total.");e.target.value="";return;}for(const file of files){if(!/^image\/(jpeg|png|webp)$/.test(file.type)){setStatus("Choose JPG, PNG or WEBP images for protected storage.");continue;}if(file.size>25*1024*1024){setStatus("Each image must be 25 MB or smaller.");continue;}editingProjectImages.push({url:"",file,sourcePath:"",previewUrl:URL.createObjectURL(file)});}e.target.value="";renderProjectImageEditor();});
  $("project-image-editor").addEventListener("click",e=>{const cover=e.target.closest("[data-project-image-cover]"),remove=e.target.closest("[data-project-image-remove]");if(cover){const index=Number(cover.dataset.projectImageCover);if(index>0&&index<editingProjectImages.length){editingProjectImages.unshift(editingProjectImages.splice(index,1)[0]);renderProjectImageEditor();}}if(remove){const index=Number(remove.dataset.projectImageRemove),item=editingProjectImages[index];if(item?.previewUrl)URL.revokeObjectURL(item.previewUrl);editingProjectImages.splice(index,1);renderProjectImageEditor();}});
  $("project-image-editor").addEventListener("change",e=>{const input=e.target.closest("[data-project-image-replace]");if(!input||!input.files?.[0])return;const index=Number(input.dataset.projectImageReplace),file=input.files[0];if(!/^image\/(jpeg|png|webp)$/.test(file.type)){setStatus("Choose JPG, PNG or WEBP images for protected storage.");return;} if(file.size>25*1024*1024){setStatus("Each image must be 25 MB or smaller.");return;}const item=editingProjectImages[index];if(!item)return;if(item.previewUrl)URL.revokeObjectURL(item.previewUrl);item.file=file;item.sourcePath="";item.previewUrl=URL.createObjectURL(file);renderProjectImageEditor();});
  $("admin-logout").addEventListener("click",async()=>{await client.auth.signOut();showLogin();});
  list.addEventListener("click",async e=>{
    const add=e.target.closest("[data-add-category]");if(add){resetForm();$("project-category").value=add.dataset.addCategory;$("modal-title").textContent="Add to "+add.dataset.addCategory;form.hidden=false;$("project-title-en").focus();return;}
    const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]"),threeD=e.target.closest("[data-portfolio-3d]");
    if(threeD){const p=projects.find(x=>x.id===threeD.dataset.portfolio3d);if(!p)return;threeD.disabled=true;const status=$("portfolio-3d-status");if(status)status.textContent="Saving 3D selection…";try{const q=await client.from("portfolio").update({show_in_3d:!p.showIn3d,updated_at:new Date().toISOString()}).eq("id",p.id).select("id,show_in_3d").maybeSingle();if(q.error)throw q.error;if(!q.data)throw new Error("ذخیره انجام نشد؛ دسترسی مدیر برای تغییر این پروژه تأیید نشد. دوباره وارد پنل مدیریت شوید.");await loadProjects();if(status)status.textContent=q.data.show_in_3d?"✓ در گالری سه‌بعدی ذخیره شد.":"✓ از گالری سه‌بعدی حذف شد."; }catch(err){if(status)status.textContent="خطا در ذخیره: "+(err.message||"Unknown error");}finally{threeD.disabled=false;}return;}
    if(edit){const p=projects.find(x=>x.id===edit.dataset.edit);if(!p)return;$("project-id").value=p.id;fillTranslations("project-title",p.titleData||{en:p.title});$("project-category").value=p.categoryKey;fillTranslations("project-description",p.descriptionData||{en:p.description});$("project-image").value=p.image.startsWith("http")?p.image:"";clearProjectImagePreviews();editingProjectImages=[p.image,...(p.images||[])].filter(Boolean).map((url,index)=>({url,file:null,previewUrl:"",sourcePath:index===0?p.sourceCoverPath:(p.sourceImagesPaths||[])[index-1]||""}));editingImageUrl=p.image;renderProjectImageEditor();$("project-contact-link").value=p.contactLink||"";$("project-featured").checked=!!p.featured;$("project-show-in-3d").checked=!!p.showIn3d;$("project-sort-order").value=String(p.sortOrder||0);$("modal-title").textContent="Edit project";$("cancel-edit").hidden=false;setStatus("");$("project-title-en").focus();}
    if(del){const p=projects.find(x=>x.id===del.dataset.delete);if(!p||!confirm('Delete "'+p.title+'"?'))return;const q=await client.from("portfolio").delete().eq("id",p.id);if(q.error){setStatus(q.error.message);return;}await loadProjects();}
  });
  form.addEventListener("submit",async e=>{
    e.preventDefault();const b=form.querySelector('[type="submit"]');b.disabled=true;setStatus("Saving to cloud…");
    try{
      const imageItems=[...editingProjectImages];const files=[...imageItems.filter(item=>item.file)];if(imageItems.length>10)throw new Error("A project can contain no more than 10 images in total.");
      const savedImageUrls=[],savedOriginalPaths=[];for(const item of imageItems){if(item.file){const saved=await uploadProtectedPortfolioImage(item.file);savedImageUrls.push(saved.url);savedOriginalPaths.push(saved.sourcePath);}else{savedImageUrls.push(item.url);savedOriginalPaths.push(item.sourcePath||"");}}const image=savedImageUrls[0]||null,gallery=savedImageUrls.slice(1),originalCoverPath=savedOriginalPaths[0]||null,originalImagesPaths=savedOriginalPaths.slice(1);
      const title=$("project-title-en").value.trim(),cat=$("project-category").value;if(!title)throw new Error("Enter the project subject in English before saving.");const payload={slug:slugify(title),title:readTranslations("project-title"),description:readTranslations("project-description"),category:Object.fromEntries(languageMeta.map(([code])=>[code,cat])),cover_image:image||null,images:gallery,original_cover_path:originalCoverPath,original_images_paths:originalImagesPaths,watermark_version:savedImageUrls.length&&savedOriginalPaths.every(Boolean)?1:0,contact_link:$("project-contact-link").value.trim()||null,is_featured:$("project-featured").checked,show_in_3d:$("project-show-in-3d").checked,sort_order:Number($("project-sort-order").value)||0,status:"published",updated_at:new Date().toISOString()};
      const id=$("project-id").value,q=id?await client.from("portfolio").update(payload).eq("id",id):await client.from("portfolio").insert(payload);if(q.error)throw q.error;resetForm();await loadProjects();setStatus("Saved successfully to Supabase.");
    }catch(err){setStatus(err.message||"Could not save project.");}finally{b.disabled=false;}
  });

  // Mobile-friendly floating admin window: drag by its header, minimize, and keep the page usable.
  function enableMovableAdminPanel(){
    const backdrop=$("portfolio-modal"),panel=backdrop?.querySelector(".portfolio-modal"),head=backdrop?.querySelector(".modal-top");
    if(!backdrop||!panel||!head||panel.dataset.mobileControls)return;
    panel.dataset.mobileControls="1";
    const tools=document.createElement("div");tools.className="admin-window-tools";
    const minimize=document.createElement("button");minimize.type="button";minimize.className="admin-minimize";minimize.textContent="—";minimize.setAttribute("aria-label","Minimize management panel");
    head.appendChild(tools);tools.appendChild(minimize);
    minimize.addEventListener("click",()=>{panel.classList.toggle("admin-minimized");minimize.textContent=panel.classList.contains("admin-minimized")?"+":"—";minimize.setAttribute("aria-label",panel.classList.contains("admin-minimized")?"Restore management panel":"Minimize management panel");});
    let startX=0,startY=0,baseX=0,baseY=0,dragging=false;
    head.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;if(!matchMedia("(max-width: 700px)").matches)return;dragging=true;startX=e.clientX;startY=e.clientY;baseX=Number(panel.dataset.dragX||0);baseY=Number(panel.dataset.dragY||0);head.setPointerCapture?.(e.pointerId);});
    head.addEventListener("pointermove",e=>{if(!dragging)return;const x=baseX+e.clientX-startX,y=baseY+e.clientY-startY;panel.dataset.dragX=String(x);panel.dataset.dragY=String(y);panel.style.setProperty("--admin-drag-x",x+"px");panel.style.setProperty("--admin-drag-y",y+"px");});
    const stop=()=>{dragging=false;};head.addEventListener("pointerup",stop);head.addEventListener("pointercancel",stop);
  }
  enableMovableAdminPanel();
  console.log("KATANA Supabase portfolio initialized.");
});