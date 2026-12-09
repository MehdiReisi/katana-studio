// KATANA Studio — multilingual interface and Supabase foundation
const translations = {
  en: {
    navAbout:"About",navServices:"Services",navWork:"Work",navProducts:"Offerings",navLocation:"Location",navContact:"Contact",languageLabel:"Language",locationLabel:"04 / OUR LOCATION",locationTitle:"Beverly Hills, California.",locationText:"KATANA Studio — Beverly Hills, California, United States.",locationDirections:"VIEW ON MAP ↗",
    eyebrow:"INDEPENDENT CREATIVE STUDIO",heroTitle:"DESIGN<br>WITH<br><span>PRECISION.</span>",
    heroDescription:"We build powerful digital experiences. Strategic thinking, refined aesthetics, and precision in every detail.",heroCta:"START A PROJECT ↗",
    aboutLabel:"01 / WHO WE ARE",aboutTitle:"Beyond ordinary.",aboutText:"KATANA is an independent creative studio focused on digital design and modern brand experiences. We believe great design is not just about appearance. It is about clarity, purpose, and impact.",
    servicesLabel:"02 / WHAT WE DO",servicesTitle:"Our expertise.",service1Title:"Brand Identity",service1Text:"Distinctive visual identities, logos and brand systems.",service2Title:"Digital Design",service2Text:"Modern websites and intuitive digital experiences.",service3Title:"Creative Design",service3Text:"Banners, packaging and visual content with purpose.",
    workLabel:"03 / SELECTED WORK",workTitle:"Selected projects.",productsLabel:"04 / FEATURED SERVICES",productsTitle:"Services & offerings.",projectType1:"CONCEPT PROJECT / 001",project1Title:"NOIR — Digital Experience",projectType2:"CONCEPT PROJECT / 002",project2Title:"ZENITH — Brand Identity",
    contactLabel:"05 / GET IN TOUCH",contactTitle:"Let's create<br>something great.",contactText:"Have a project in mind? Let's make it happen.",contactCta:"CONTACT THE STUDIO ↗",footerStudio:"CREATIVE STUDIO",footerRights:"CRAFTED WITH PRECISION © ",adminLink:"مدیریت سایت"
  },
  fa: {
    navAbout:"درباره ما",navServices:"خدمات",navWork:"نمونه‌کارها",navProducts:"خدمات ویژه",navLocation:"موقعیت مکانی",navContact:"ارتباط",languageLabel:"زبان",locationLabel:"۰۴ / موقعیت استودیو",locationTitle:"بورلی هیلز، کالیفرنیا.",locationText:"استودیوی KATANA — بورلی هیلز، کالیفرنیا، ایالات متحده.",locationDirections:"نمایش روی نقشه ↗",
    eyebrow:"استودیوی مستقل خلاقیت",heroTitle:"طراحی<br>با <br><span>دقت.</span>",
    heroDescription:"تجربه‌های دیجیتال قدرتمند می‌سازیم؛ با تفکر راهبردی، زیبایی‌شناسی دقیق و توجه به جزئیات.",heroCta:"شروع یک پروژه ↗",
    aboutLabel:"۰۱ / درباره ما",aboutTitle:"فراتر از معمول.",aboutText:"KATANA یک استودیوی مستقل خلاقیت است که بر طراحی دیجیتال و تجربه‌های نوین برند تمرکز دارد. از نگاه ما طراحی عالی فقط ظاهر زیبا نیست؛ بلکه شفافیت، هدف و تأثیرگذاری است.",
    servicesLabel:"۰۲ / خدمات ما",servicesTitle:"حوزه تخصص ما.",service1Title:"هویت بصری برند",service1Text:"طراحی هویت بصری متمایز، لوگو و سیستم یکپارچه برند.",service2Title:"طراحی دیجیتال",service2Text:"وب‌سایت‌های مدرن و تجربه‌های دیجیتال کاربرپسند.",service3Title:"طراحی خلاق",service3Text:"بنر، بسته‌بندی و محتوای بصری هدفمند.",
    workLabel:"۰۳ / آثار منتخب",workTitle:"پروژه‌های منتخب.",productsLabel:"۰۴ / خدمات و پیشنهادها",productsTitle:"خدمات منتخب KATANA.",projectType1:"پروژه مفهومی / ۰۰۱",project1Title:"NOIR — تجربه دیجیتال",projectType2:"پروژه مفهومی / ۰۰۲",project2Title:"ZENITH — هویت بصری",
    contactLabel:"۰۵ / ارتباط با ما",contactTitle:"بیایید اثری<br>ماندگار خلق کنیم.",contactText:"پروژه‌ای در ذهن دارید؟ بیایید آن را اجرا کنیم.",contactCta:"ارتباط با استودیو ↗",footerStudio:"استودیوی خلاقیت",footerRights:"ساخته‌شده با دقت © ",adminLink:"مدیریت سایت"
  },
  ja: {
    navAbout:"私たちについて",navServices:"サービス",navWork:"実績",navProducts:"サービス一覧",navLocation:"所在地",navContact:"お問い合わせ",languageLabel:"言語",locationLabel:"04 / 所在地",locationTitle:"カリフォルニア州ビバリーヒルズ。",locationText:"KATANA Studio — アメリカ合衆国、カリフォルニア州ビバリーヒルズ。",locationDirections:"地図で見る ↗",
    eyebrow:"独立系クリエイティブスタジオ",heroTitle:"精密な<br>デザインで<br><span>未来を創る。</span>",
    heroDescription:"戦略的な思考と洗練された美しさ、細部へのこだわりで力強いデジタル体験を創造します。",heroCta:"プロジェクトを始める ↗",
    aboutLabel:"01 / 私たちについて",aboutTitle:"常識を超えて。",aboutText:"KATANAはデジタルデザインと現代的なブランド体験に取り組む独立系クリエイティブスタジオです。優れたデザインは見た目だけでなく、明確さ、目的、そして影響力を生み出すものだと考えています。",
    servicesLabel:"02 / サービス",servicesTitle:"私たちの専門分野。",service1Title:"ブランドアイデンティティ",service1Text:"個性を伝えるビジュアルアイデンティティ、ロゴ、ブランドシステム。",service2Title:"デジタルデザイン",service2Text:"モダンなウェブサイトと直感的なデジタル体験。",service3Title:"クリエイティブデザイン",service3Text:"目的に合わせたバナー、パッケージ、ビジュアル制作。",
    workLabel:"03 / 制作実績",workTitle:"主なプロジェクト。",projectType1:"コンセプトプロジェクト / 001",project1Title:"NOIR — デジタル体験",projectType2:"コンセプトプロジェクト / 002",project2Title:"ZENITH — ブランドアイデンティティ",
    contactLabel:"05 / お問い合わせ",contactTitle:"素晴らしいものを<br>一緒に創りましょう。",contactText:"プロジェクトのご相談をお待ちしています。",contactCta:"スタジオに問い合わせる ↗",footerStudio:"クリエイティブスタジオ",footerRights:"精密さを込めて制作 © ",adminLink:"サイト管理"
  }
};


async function loadBundledBackground() {
  try {
    const response = await fetch("assets/katana-background.webp.b64", { cache: "force-cache" });
    if (!response.ok) throw new Error("Background asset request failed: " + response.status);
    const encoded = (await response.text()).trim();
    const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    const imageUrl = URL.createObjectURL(new Blob([bytes], { type: "image/webp" }));
    window.katanaOriginalBackgroundUrl = imageUrl;
    document.body.style.backgroundImage = 'linear-gradient(rgba(0,0,0,.68),rgba(0,0,0,.78)),url("' + imageUrl + '")';
    console.info("KATANA: original rose background loaded.");
  } catch (error) {
    console.error("KATANA background load failed:", error);
  }
}

async function loadSiteSettings() {
  if (!window.katanaSupabase) return;
  try {
    const { data, error } = await window.katanaSupabase
      .from("site_settings").select("settings").eq("id", true).maybeSingle();
    if (error) throw error;
    const settings = data && data.settings ? data.settings : {};
    const background = settings.background || {};
    const legacyBackground = settings.appearance && settings.appearance.backgroundImage;
    const backgroundValue = background.type === "image" && background.value ? background.value : legacyBackground;
    const opacity = Number.isFinite(Number(settings.overlayOpacity)) ? Math.min(.92, Math.max(0, Number(settings.overlayOpacity))) : .68;
    if (typeof backgroundValue === "string" && backgroundValue.trim() && /^https:\/\//i.test(backgroundValue.trim())) {
      const value = backgroundValue.trim();
      if (/^(https:\/\/|\/)/i.test(value)) {
        document.body.style.backgroundImage = 'linear-gradient(rgba(0,0,0,' + opacity + '),rgba(0,0,0,' + Math.min(.96, opacity + .1) + ')),url("' + value.replace(/["\\\\]/g, "") + '")';
      }
    } else if (window.katanaOriginalBackgroundUrl) {
      document.body.style.backgroundImage = 'linear-gradient(rgba(0,0,0,' + opacity + '),rgba(0,0,0,' + Math.min(.96, opacity + .1) + ')),url("' + window.katanaOriginalBackgroundUrl + '")';
    }
    const legacyProfile = settings.profile || {};
    const contact = settings.contact || {
      email: legacyProfile.email || "",
      phones: [legacyProfile.phone1, legacyProfile.phone2, legacyProfile.phone3].filter(Boolean),
      address: legacyProfile.address || "",
      socials: { instagram: legacyProfile.instagram || "", whatsapp: legacyProfile.whatsapp || "", eitaa: legacyProfile.eitaa || "", rubika: legacyProfile.rubika || "", x: legacyProfile.twitter || "", facebook: legacyProfile.facebook || "", telegram: legacyProfile.telegram || "" }
    };
    const email = String(contact.email || "").trim();
    const emailLink = document.querySelector(".email-contact");
    if (emailLink && email) emailLink.href = "mailto:" + email;
    const details = document.getElementById("dynamic-contact-details");
    if (details) {
      details.replaceChildren();
      const lang = document.documentElement.lang || "en";
      const contactLabels = {
        en: { phone: "Phone", address: "Address", instagram: "Instagram", whatsapp: "WhatsApp", eitaa: "Eitaa", rubika: "Rubika", x: "X", facebook: "Facebook", telegram: "Telegram" },
        fa: { phone: "تلفن", address: "آدرس", instagram: "اینستاگرام", whatsapp: "واتساپ", eitaa: "ایتا", rubika: "روبیکا", x: "توییتر", facebook: "فیسبوک", telegram: "تلگرام" },
        ja: { phone: "電話", address: "住所", instagram: "Instagram", whatsapp: "WhatsApp", eitaa: "Eitaa", rubika: "Rubika", x: "X", facebook: "Facebook", telegram: "Telegram" }
      }[lang] || { phone: "Phone", address: "Address", instagram: "Instagram", whatsapp: "WhatsApp", eitaa: "Eitaa", rubika: "Rubika", x: "X", facebook: "Facebook", telegram: "Telegram" };
      const addLine = (label, value, href) => {
        if (!value) return;
        const row = document.createElement("a");
        row.className = "dynamic-contact-item";
        row.textContent = label + ": " + value;
        if (href) { row.href = href; if (/^https?:/i.test(href)) { row.target = "_blank"; row.rel = "noopener noreferrer"; } }
        else row.removeAttribute("href");
        details.appendChild(row);
      };
      (Array.isArray(contact.phones) ? contact.phones : []).forEach((phone, index) => addLine(contactLabels.phone + " " + (index + 1), String(phone || "").trim(), phone ? "tel:" + String(phone).replace(/[^+0-9]/g, "") : ""));
      addLine(contactLabels.address, String(contact.address || "").trim(), "");
      const socials = contact.socials || {};
      [ [contactLabels.instagram,"instagram"],[contactLabels.whatsapp,"whatsapp"],[contactLabels.eitaa,"eitaa"],[contactLabels.rubika,"rubika"],[contactLabels.x,"x"],[contactLabels.facebook,"facebook"],[contactLabels.telegram,"telegram"] ].forEach(([label,key]) => {
        const value = String(socials[key] || "").trim();
        if (value) addLine(label, value.replace(/^https?:\/\//i, ""), /^https?:\/\//i.test(value) ? value : "");
      });
    }
  } catch (error) {
    console.error("KATANA site settings load failed:", error);
  }
}
async function loadPublishedProducts(language) {
  const section=document.getElementById("products-section");
  const list=document.getElementById("products-list");
  if(!section||!list||!window.katanaSupabase) return;
  try{
    const {data,error}=await window.katanaSupabase.from("products")
      .select("slug,title,description,category,price,currency,images,is_featured,sort_order")
      .eq("status","published").order("sort_order",{ascending:true}).limit(18);
    if(error) throw error;
    if(document.documentElement.lang!==language) return;
    if(!Array.isArray(data)||data.length===0){section.hidden=true;list.replaceChildren();const productsNav=document.getElementById("products-nav");if(productsNav)productsNav.hidden=true;return;}
    list.replaceChildren();
    data.forEach((row,index)=>{
      const pick=value=>{
        if(typeof value==="string") return value.trim();
        if(value&&typeof value==="object") return String(value[language]||"").trim();
        return "";
      };
      const title=pick(row.title)||({fa:"کاتانا "+(index+1),en:"KATANA "+(index+1),ja:"KATANA "+(index+1)}[language]);
      const description=pick(row.description);
      const category=pick(row.category);
      const card=document.createElement("article");card.className="public-product-card";
      const image=Array.isArray(row.images)?row.images.find(x=>typeof x==="string"&&/^https:\/\//i.test(x)):"";
      if(image){const img=document.createElement("img");img.src=image;img.alt=title;img.loading="lazy";card.appendChild(img);}
      if(category){const label=document.createElement("span");label.className="product-category";label.textContent=category;card.appendChild(label);}
      const heading=document.createElement("h3");heading.textContent=title;card.appendChild(heading);
      if(description){const p=document.createElement("p");p.textContent=description;card.appendChild(p);}
      if(row.price!==null&&row.price!==undefined){const price=document.createElement("div");price.className="product-price";price.textContent=Number(row.price).toLocaleString(language==="fa"?"fa-IR":language==="ja"?"ja-JP":"en-US")+" "+String(row.currency||"");card.appendChild(price);}
      list.appendChild(card);
    });
    section.hidden=false;
    const productsNav=document.getElementById("products-nav");if(productsNav)productsNav.hidden=false;
  }catch(error){console.error("KATANA products load failed:",error);section.hidden=true;const productsNav=document.getElementById("products-nav");if(productsNav)productsNav.hidden=true;}
}

async function loadPublishedContent(language) {
  if (!window.katanaSupabase) return;
  try {
    const { data, error } = await window.katanaSupabase
      .from("site_content").select("content_key,title,body").eq("status", "published").order("sort_order", { ascending: true });
    if (error) throw error;
    if (document.documentElement.lang !== language) return;
    (data || []).forEach(row => {
      const node = Array.from(document.querySelectorAll("[data-i18n]"))
        .find(element => element.dataset.i18n === row.content_key);
      if (!node) return;
      const title = row.title && row.title[language];
      const body = row.body && row.body[language];
      const value = typeof body === "string" && body.trim() ? body : title;
      if (typeof value === "string" && value.trim()) node.textContent = value;
    });
  } catch (error) {
    console.error("KATANA published content load failed:", error);
  }
}

function setLanguage(language) {
  const lang = translations[language] ? language : "en";
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.body.classList.toggle("is-rtl", lang === "fa");
  document.body.classList.toggle("is-japanese", lang === "ja");
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const value = dict[node.dataset.i18n];
    if (typeof value === "string") node.innerHTML = value;
  });

  // Load published portfolio entries from Supabase (public-read RLS policy required).
  async function loadPortfolio() {
    const requestedLanguage = lang;
    const list = document.getElementById("portfolio-list");
    if (!window.katanaSupabase || !list) return;
    try {
      const { data, error } = await window.katanaSupabase
        .from("portfolio")
        .select("slug,title,description,category,cover_image,images,is_featured,status,sort_order")
        .eq("status", "published")
        .order("sort_order", { ascending: true })
        .limit(24);
      if (error) throw error;
      if (document.documentElement.lang !== requestedLanguage) return;
      if (!Array.isArray(data) || data.length === 0) {
        const emptyText = { fa: "نمونه‌کارهای جدید به‌زودی در این بخش منتشر می‌شوند.", en: "New projects will be showcased here soon.", ja: "新しい制作実績を近日中に公開します。" }[document.documentElement.lang] || "New projects will be showcased here soon.";
        const empty = document.createElement("p"); empty.className = "portfolio-status"; empty.textContent = emptyText;
        list.replaceChildren(empty);
        return;
      }
      const lang = requestedLanguage;
      const pick = (row, keys) => {
        for (const key of keys) {
          const value = row[key];
          if (typeof value === "string" && value.trim()) return value.trim();
          if (value && typeof value === "object" && !Array.isArray(value)) {
            const localized = value[lang];
            if (typeof localized === "string" && localized.trim()) return localized.trim();
          }
        }
        return "";
      };
      list.innerHTML = "";
      const groupedProjects = new Map();
      data.forEach((row, index) => {
        const title = pick(row, ["title","name","project_name","title_en","title_fa","title_ja"]) || ({fa:"پروژه "+(index+1),en:"Project "+(index+1),ja:"プロジェクト "+(index+1)}[lang]);
        const description = pick(row, ["description","summary","details","description_en","description_fa","description_ja"]);
        const category = pick(row, ["service_type","category","type","role"]) || ({fa:"پروژه کاتانا",en:"KATANA PROJECT",ja:"KATANA プロジェクト"}[lang]);
        const image = pick(row, ["image_url","cover_image","thumbnail","image","preview_url"]) || (Array.isArray(row.images) ? row.images.find(value => typeof value === "string" && /^https:\/\//i.test(value)) || "" : "");
        const card = document.createElement("article");
        card.className = "project";
        if (image && /^https:\/\//i.test(image)) {
          const img = document.createElement("img");
          img.src = image; img.alt = title; img.loading = "lazy";
          img.style.cssText = "width:100%;height:190px;object-fit:cover;margin-bottom:18px";
          card.appendChild(img);
        }
        const label = document.createElement("span");
        label.textContent = category.toUpperCase();
        const heading = document.createElement("h3");
        heading.textContent = title;
        card.append(label, heading);
        if (description) {
          const p = document.createElement("p");
          p.textContent = description;
          p.style.cssText = "color:#999;font-size:13px;line-height:1.8;margin-top:12px";
          card.appendChild(p);
        }
        if (!groupedProjects.has(category)) groupedProjects.set(category, []);
        groupedProjects.get(category).push(card);
      });
      groupedProjects.forEach((cards, category) => {
        const section=document.createElement("section");section.className="public-portfolio-category";
        const heading=document.createElement("div");heading.className="public-portfolio-category-heading";
        const name=document.createElement("h3");name.textContent=category;
        const count=document.createElement("span");count.textContent=String(cards.length).padStart(2,"0");
        heading.append(name,count);
        const grid=document.createElement("div");grid.className="public-portfolio-category-grid";
        cards.forEach(card=>grid.appendChild(card));section.append(heading,grid);list.appendChild(section);
      });
    } catch (error) {
      console.error("KATANA portfolio load failed:", error);
      const status = document.createElement("p");
      status.className = "portfolio-status";
      status.textContent = ({fa:"بارگذاری نمونه‌کارها موقتاً ممکن نیست.",en:"Portfolio is temporarily unavailable.",ja:"実績を一時的に読み込めません。"}[document.documentElement.lang] || "Portfolio is temporarily unavailable.");
      list.replaceChildren(status);
    }
  }
  loadPortfolio();
  loadPublishedProducts(lang);
  loadPublishedContent(lang);
  if (window.katanaSupabase) loadSiteSettings();

  const picker = document.getElementById("language-picker");
  const current = document.getElementById("language-current");
  const languageMeta = {
    fa: { flag: "🇮🇷", label: "پارسی" },
    en: { flag: "🇬🇧", label: "English" },
    ja: { flag: "🇯🇵", label: "日本語" }
  };
  if (current && languageMeta[lang]) {
    current.innerHTML = '<span class="language-flag" aria-hidden="true">' + languageMeta[lang].flag + '</span><span>' + languageMeta[lang].label + '</span>';
  }
  if (picker) picker.querySelectorAll(".language-option").forEach(option => {
    const selected = option.dataset.language === lang;
    option.setAttribute("aria-checked", String(selected));
  });
  try { localStorage.setItem("katana-language", lang); } catch (_) {}
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = url.origin + url.pathname + url.search;
    ["fa","en","ja"].forEach(code => {
      const alternate = document.querySelector('link[hreflang="' + code + '"]');
      if (alternate) { const target = new URL(url.origin + url.pathname); target.searchParams.set("lang", code); alternate.href = target.href; }
    });
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = lang === "fa" ? "fa_IR" : lang === "ja" ? "ja_JP" : "en_US";
  } catch (_) {}
  const seo = {
    fa: { title: "KATANA — استودیوی طراحی و هویت بصری", description: "استودیوی مستقل KATANA؛ طراحی لوگو، هویت بصری برند، طراحی وب‌سایت، بنر و بسته‌بندی با رویکردی دقیق و حرفه‌ای." },
    en: { title: "KATANA — Brand Identity & Creative Design Studio", description: "KATANA is an independent creative studio for brand identity, logo design, websites, banners and packaging." },
    ja: { title: "KATANA — ブランディング・デザインスタジオ", description: "KATANAはロゴ、ブランドアイデンティティ、ウェブサイト、バナー、パッケージを手がける独立系デザインスタジオです。" }
  }[lang];
  document.title = seo.title;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.content = seo.description;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = seo.title;
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.content = seo.description;
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Supabase with the public publishable key only.
  if (window.supabase && window.KATANA_CONFIG) {
    window.katanaSupabase = window.supabase.createClient(window.KATANA_CONFIG.supabaseUrl, window.KATANA_CONFIG.supabasePublishableKey);
    console.info("KATANA: Supabase client initialized.");
  } else console.warn("KATANA: Supabase configuration unavailable.");

  const picker = document.getElementById("language-picker");
  const trigger = document.getElementById("language-trigger");
  const menu = document.getElementById("language-menu");
  const closeLanguageMenu = () => {
    if (!trigger || !menu) return;
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  };
  if (trigger && menu) {
    trigger.addEventListener("click", () => {
      const opening = menu.hidden;
      menu.hidden = !opening;
      trigger.setAttribute("aria-expanded", String(opening));
    });
    menu.querySelectorAll(".language-option").forEach(option => {
      option.addEventListener("click", () => {
        setLanguage(option.dataset.language);
        closeLanguageMenu();
      });
    });
    document.addEventListener("click", event => {
      if (picker && !picker.contains(event.target)) closeLanguageMenu();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeLanguageMenu();
    });
  }
  const moreWrap = document.getElementById("site-more");
  const moreTrigger = document.getElementById("more-trigger");
  const moreMenu = document.getElementById("more-menu");
  const closeMoreMenu = () => {
    if (!moreTrigger || !moreMenu) return;
    moreMenu.hidden = true;
    moreTrigger.setAttribute("aria-expanded", "false");
  };
  if (moreWrap && moreTrigger && moreMenu) {
    moreTrigger.addEventListener("click", () => {
      const opening = moreMenu.hidden;
      moreMenu.hidden = !opening;
      moreTrigger.setAttribute("aria-expanded", String(opening));
    });
    document.addEventListener("click", event => { if (!moreWrap.contains(event.target)) closeMoreMenu(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMoreMenu(); });
  }
  let savedLanguage = "fa";
  let hasSavedLanguage = false;
  try {
    const requested = new URLSearchParams(window.location.search).get("lang");
    const stored = localStorage.getItem("katana-language");
    if (translations[requested]) { savedLanguage = requested; hasSavedLanguage = true; }
    else if (stored && translations[stored]) { savedLanguage = stored; hasSavedLanguage = true; }
  } catch (_) {}
  setLanguage(savedLanguage);
  loadBundledBackground().then(async () => {
    await loadSiteSettings();
    if (!hasSavedLanguage) {
      try {
        const { data } = await window.katanaSupabase.from("site_settings").select("settings").eq("id", true).maybeSingle();
        const preferred = data && data.settings && data.settings.default_language;
        if (preferred && translations[preferred]) setLanguage(preferred);
      } catch (_) {}
    }
  });
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) { event.preventDefault(); target.scrollIntoView({behavior:"smooth"}); }
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), {threshold:0.12});
    document.querySelectorAll(".section,.service,.project").forEach(element => {
      element.classList.add("reveal"); observer.observe(element);
    });
  }
  const year = document.querySelector(".current-year");
  if (year) year.textContent = new Date().getFullYear();
  console.info("KATANA Studio initialized.");
});