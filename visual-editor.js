/* KATANA Visual CMS — administrator-only inline content editing */
(() => {
  "use strict";
  const CONFIG = window.KATANA_CONFIG || {};
  const LANGUAGES = ["fa","en","ja","ko","ar","hi","es","fr","ru","sv","zh","de","he"];
  const COPY = {
    fa:{edit:"ویرایش مستقیم سایت",save:"ذخیره تغییرات",cancel:"لغو",panel:"پنل کامل مدیریت",hint:"روی متن‌های صفحه بزنید و ویرایش کنید؛ زبان فعال در هدر ذخیره می‌شود.",saving:"در حال ذخیره تغییرات…",saved:"تغییرات با موفقیت ذخیره شد.",failed:"ذخیره انجام نشد: ",off:"حالت ویرایش بسته شد",need:"ابتدا وارد حساب مدیر شوید."},
    en:{edit:"Edit this page",save:"Save changes",cancel:"Cancel",panel:"Full admin panel",hint:"Tap any highlighted text to edit. Changes apply to the selected language.",saving:"Saving changes…",saved:"Changes saved successfully.",failed:"Could not save: ",off:"Edit mode closed",need:"Sign in as an administrator first."},
    ja:{edit:"ページを直接編集",save:"変更を保存",cancel:"キャンセル",panel:"管理パネル",hint:"強調表示されたテキストをタップして編集します。",saving:"保存中…",saved:"変更を保存しました。",failed:"保存できません: ",off:"編集モードを終了しました",need:"先に管理者としてログインしてください。"},
    ko:{edit:"페이지 직접 편집",save:"변경 사항 저장",cancel:"취소",panel:"관리자 패널",hint:"강조된 텍스트를 눌러 편집하세요.",saving:"저장 중…",saved:"변경 사항이 저장되었습니다.",failed:"저장 실패: ",off:"편집 모드 종료",need:"먼저 관리자로 로그인하세요."},
    ar:{edit:"تحرير الصفحة",save:"حفظ التغييرات",cancel:"إلغاء",panel:"لوحة الإدارة",hint:"اضغط على النص المميز لتحريره.",saving:"جارٍ الحفظ…",saved:"تم حفظ التغييرات.",failed:"تعذر الحفظ: ",off:"تم إغلاق وضع التحرير",need:"سجّل الدخول كمسؤول أولاً."},
    hi:{edit:"पेज संपादित करें",save:"बदलाव सहेजें",cancel:"रद्द करें",panel:"एडमिन पैनल",hint:"हाइलाइट किए गए टेक्स्ट को टैप करके संपादित करें।",saving:"सहेजा जा रहा है…",saved:"बदलाव सहेजे गए।",failed:"सहेजना विफल: ",off:"संपादन मोड बंद",need:"पहले एडमिन के रूप में लॉग इन करें।"},
    es:{edit:"Editar esta página",save:"Guardar cambios",cancel:"Cancelar",panel:"Panel de administración",hint:"Pulsa cualquier texto resaltado para editarlo.",saving:"Guardando…",saved:"Cambios guardados.",failed:"No se pudo guardar: ",off:"Edición cerrada",need:"Inicia sesión como administrador."},
    fr:{edit:"Modifier cette page",save:"Enregistrer",cancel:"Annuler",panel:"Panneau d’administration",hint:"Touchez un texte surligné pour le modifier.",saving:"Enregistrement…",saved:"Modifications enregistrées.",failed:"Échec de l’enregistrement : ",off:"Mode édition fermé",need:"Connectez-vous en tant qu’administrateur."},
    ru:{edit:"Редактировать страницу",save:"Сохранить",cancel:"Отмена",panel:"Панель администратора",hint:"Нажмите на выделенный текст, чтобы изменить его.",saving:"Сохранение…",saved:"Изменения сохранены.",failed:"Не удалось сохранить: ",off:"Режим редактирования закрыт",need:"Сначала войдите как администратор."},
    sv:{edit:"Redigera sidan",save:"Spara ändringar",cancel:"Avbryt",panel:"Adminpanel",hint:"Tryck på markerad text för att redigera.",saving:"Sparar…",saved:"Ändringarna har sparats.",failed:"Kunde inte spara: ",off:"Redigering stängd",need:"Logga in som administratör först."},
    zh:{edit:"直接编辑页面",save:"保存更改",cancel:"取消",panel:"管理面板",hint:"点击高亮文字即可编辑。",saving:"正在保存…",saved:"更改已保存。",failed:"保存失败：",off:"已退出编辑模式",need:"请先以管理员身份登录。"},
    de:{edit:"Seite bearbeiten",save:"Änderungen speichern",cancel:"Abbrechen",panel:"Admin-Bereich",hint:"Markierten Text antippen, um ihn zu bearbeiten.",saving:"Speichern…",saved:"Änderungen gespeichert.",failed:"Speichern fehlgeschlagen: ",off:"Bearbeitungsmodus geschlossen",need:"Bitte zuerst als Administrator anmelden."},
    he:{edit:"עריכת העמוד",save:"שמירת שינויים",cancel:"ביטול",panel:"לוח ניהול",hint:"לחצו על טקסט מסומן כדי לערוך אותו.",saving:"שומר…",saved:"השינויים נשמרו.",failed:"השמירה נכשלה: ",off:"מצב העריכה נסגר",need:"יש להתחבר כמנהל תחילה."}
  };
  let client=null, isAdmin=false, editing=false, original=new Map(), dirty=new Map();
  const $ = id => document.getElementById(id);
  const language = () => LANGUAGES.includes($("site-language")?.value) ? $("site-language").value : (document.documentElement.lang||"en");
  const t = key => (COPY[language()]||COPY.en)[key] || COPY.en[key];
  const setStatus = message => { const el=$("katana-visual-status"); if(el) el.textContent=message; };
  function buildToolbar(){
    if($("katana-visual-toolbar")) return;
    const bar=document.createElement("aside");
    bar.id="katana-visual-toolbar";
    bar.setAttribute("aria-label","KATANA visual editor");
    bar.innerHTML='<div class="kvc-brand"><span class="kvc-dot"></span><span>KATANA <small>VISUAL CMS</small></span></div><div class="kvc-actions"><button type="button" id="kvc-edit"></button><button type="button" id="kvc-universal">Universal editor</button><button type="button" id="kvc-design">Design &amp; media</button><button type="button" id="kvc-save" hidden></button><button type="button" id="kvc-cancel" hidden></button><button type="button" id="kvc-panel"></button></div><section id="kvc-design-panel" hidden aria-label="Visual design settings"></section><p id="katana-visual-status" role="status" aria-live="polite"></p>';
    document.body.appendChild(bar);
    $("kvc-edit").addEventListener("click",()=>editing?stopEditing(false):startEditing());
    document.addEventListener("input",event=>{
      const el=event.target.closest?.(".kvc-editable");
      if(el&&el.dataset.kvcKey)dirty.set(el.dataset.kvcKey,el.textContent.trim());
    });
    $("kvc-save").addEventListener("click",saveChanges);
    $("kvc-cancel").addEventListener("click",()=>stopEditing(true));
    $("kvc-panel").addEventListener("click",openAdminPanel);
    $("kvc-design").addEventListener("click",toggleDesignPanel);
    $("kvc-design-panel").addEventListener("input",previewDesign);
    $("kvc-design-panel").addEventListener("change",previewDesign);

    universalPanel();
    refreshLabels();
    $("site-language")?.addEventListener("change",()=>{if(editing)stopEditing(true);refreshLabels();});
  }
  function refreshLabels(){
    if(!$("katana-visual-toolbar"))return;
    $("kvc-edit").textContent=t("edit");$("kvc-save").textContent=t("save");
    $("kvc-cancel").textContent=t("cancel");$("kvc-panel").textContent=t("panel");
    $("katana-visual-toolbar").dir=["fa","ar","he"].includes(language())?"rtl":"ltr";
    if(!editing)setStatus(t("hint"));
  }
  function editableNodes(){return [...document.querySelectorAll("[data-page-i18n]")].filter(el=>el.isConnected&&!el.closest("#katana-visual-toolbar")&&!el.matches("input,textarea,select,option")); }
  function startEditing(){
    if(!isAdmin){setStatus(t("need"));return;}
    original.clear();dirty.clear();
    editableNodes().forEach(el=>{
      const key=el.getAttribute("data-page-i18n");
      if(!key)return;
      original.set(el,el.innerHTML);
      el.setAttribute("contenteditable","true");
      el.setAttribute("spellcheck","false");
      el.dataset.kvcKey=key;
      el.classList.add("kvc-editable");

    });
    editing=true;
    $("kvc-edit").textContent=t("cancel");
    $("kvc-save").hidden=false;$("kvc-cancel").hidden=false;
    setStatus(t("hint"));
  }
  function stopEditing(restore){
    original.forEach((html,el)=>{if(restore)el.innerHTML=html;el.removeAttribute("contenteditable");el.classList.remove("kvc-editable");delete el.dataset.kvcKey;});
    original.clear();dirty.clear();editing=false;
    $("kvc-save").hidden=true;$("kvc-cancel").hidden=true;
    refreshLabels();setStatus(restore?t("cancel"):t("off"));
  }
  async function saveChanges(){
    if(!editing||!dirty.size)return stopEditing(false);
    const save=$("kvc-save");save.disabled=true;setStatus(t("saving"));
    try{
      const {data:sessionData,error:sessionError}=await client.auth.getSession();
      if(sessionError)throw sessionError;
      const user=sessionData?.session?.user;
      if(!user?.email_confirmed_at)throw new Error("Administrator session expired. Sign in again.");
      const {data:profile,error:profileError}=await client.from("profiles").select("role").eq("id",user.id).maybeSingle();
      if(profileError)throw profileError;
      if(profile?.role!=="admin")throw new Error("Administrator permission is required.");
      const lang=language();
      for(const [key,value] of dirty.entries()){
        const {data:existing,error:readError}=await client.from("site_content").select("id,title,body,status,sort_order").eq("content_key",key).maybeSingle();
        if(readError)throw readError;
        const title={...(existing?.title||{}),[lang]:value};
        const payload={content_key:key,title,body:existing?.body||{},status:"published",sort_order:existing?.sort_order??1000,updated_at:new Date().toISOString()};
        const {error}=await client.from("site_content").upsert(payload,{onConflict:"content_key"});
        if(error)throw error;
      }
      stopEditing(false);setStatus(t("saved"));
    }catch(error){setStatus(t("failed")+(error?.message||"Unknown error"));console.error("KATANA visual editor:",error);}
    finally{save.disabled=false;}
  }

  const VISUAL_SECTIONS=[
    {id:"hero",label:"3D showcase",selector:".hero"},
    {id:"hero-copy",label:"Introduction",selector:".hero-copy"},
    {id:"about",label:"About",selector:"#about"},
    {id:"services",label:"Services",selector:"#services"},
    {id:"work",label:"Portfolio",selector:"#work"},
    {id:"location",label:"Location / map",selector:"#location"},
    {id:"contact",label:"Contact",selector:"#contact"}
  ];
  let visualSettingsSnapshot=null,visualOrder=[...VISUAL_SECTIONS.map(x=>x.id)];
  function currentVisualLanguage(){return language();}
  function designPanelMarkup(settings){
    const a=settings.appearance||{},p=settings.profile||{},v=settings.visualEditor||{};
    const visibility=v.sectionVisibility||{};
    visualOrder=Array.isArray(v.sectionOrder)?v.sectionOrder.filter(id=>VISUAL_SECTIONS.some(x=>x.id===id)):VISUAL_SECTIONS.map(x=>x.id);
    VISUAL_SECTIONS.forEach(x=>{if(!visualOrder.includes(x.id))visualOrder.push(x.id);});
    return '<div class="kvc-panel-head"><strong>VISUAL CONTROL CENTER</strong><button type="button" id="kvc-design-close" aria-label="Close">×</button></div>'+
      '<div class="kvc-design-grid">'+
      '<label>Accent color<input id="kvc-accent" type="color" value="'+safeColor(a.accent||"#c62828")+'"></label>'+
      '<label>Background color<input id="kvc-background-color" type="color" value="'+safeColor(a.backgroundColor||"#101010")+'"></label>'+
      '<label class="kvc-wide">Background image URL<input id="kvc-background-url" type="url" value="'+escapeAttr(a.backgroundImage||"")+'" placeholder="https://..."></label>'+
      '<label class="kvc-wide">Upload background image<input id="kvc-background-file" type="file" accept="image/jpeg,image/png,image/webp"></label>'+
      '<label class="kvc-wide">Profile / studio image URL<input id="kvc-avatar-url" type="url" value="'+escapeAttr(p.avatar||"")+'" placeholder="https://..."></label>'+
      '<label class="kvc-wide">Upload profile image<input id="kvc-avatar-file" type="file" accept="image/jpeg,image/png,image/webp"></label>'+
      '<label class="kvc-wide">Font family for current language<input id="kvc-font-family" type="text" value="'+escapeAttr((a.fonts?.[currentVisualLanguage()]?.family)||"")+'" placeholder="system-ui, Georgia, ..."></label></div>'+
      '<div class="kvc-sections-head"><strong>Page sections</strong><span>Show / hide and reorder</span></div>'+
      '<div id="kvc-section-list">'+visualOrder.map((id,index)=>{const s=VISUAL_SECTIONS.find(x=>x.id===id);return '<div class="kvc-section-row" data-section-row="'+id+'"><label><input type="checkbox" data-section-visible="'+id+'" '+(visibility[id]===false?'':'checked')+'> '+s.label+'</label><span><button type="button" data-move-section="'+id+'" data-direction="-1" '+(index===0?'disabled':'')+'>↑</button><button type="button" data-move-section="'+id+'" data-direction="1" '+(index===visualOrder.length-1?'disabled':'')+'>↓</button></span></div>';}).join("")+'</div>'+
      '<div class="kvc-design-actions"><button type="button" id="kvc-design-reset">Discard preview</button><button type="button" id="kvc-design-save">Save design</button></div>'+
      '<p class="kvc-design-note">Changes are previewed here first. Saving updates the shared site settings for every visitor.</p>';
  }
  function safeColor(value){return /^#[0-9a-f]{6}$/i.test(String(value))?value:"#101010";}
  function escapeAttr(value){return String(value||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  async function toggleDesignPanel(){
    const panel=$("kvc-design-panel");
    if(!panel.hidden){panel.hidden=true;return;}
    try{
      const {data,error}=await client.from("site_settings").select("settings").eq("id",true).maybeSingle();
      if(error)throw error;if(!data?.settings)throw new Error("Site settings were not found.");
      visualSettingsSnapshot=JSON.parse(JSON.stringify(data.settings));
      panel.innerHTML=designPanelMarkup(visualSettingsSnapshot);panel.hidden=false;
      wireDesignPanel();
      setStatus("Design controls loaded. Preview changes before saving.");
    }catch(error){setStatus("Could not open design controls: "+(error.message||error));}
  }
  function wireDesignPanel(){
    $("kvc-design-close")?.addEventListener("click",()=>{$("kvc-design-panel").hidden=true;});
    $("kvc-design-save")?.addEventListener("click",saveVisualSettings);
    $("kvc-design-reset")?.addEventListener("click",()=>window.location.reload());
    $("kvc-section-list")?.addEventListener("click",event=>{
      const button=event.target.closest("[data-move-section]");if(!button)return;
      const id=button.dataset.moveSection,from=visualOrder.indexOf(id),to=from+Number(button.dataset.direction);
      if(to<0||to>=visualOrder.length)return;
      [visualOrder[from],visualOrder[to]]=[visualOrder[to],visualOrder[from]];
      const list=$("kvc-section-list");
      [...list.children].sort((a,b)=>visualOrder.indexOf(a.dataset.sectionRow)-visualOrder.indexOf(b.dataset.sectionRow)).forEach(row=>list.appendChild(row));
      list.querySelectorAll("[data-move-section]").forEach(b=>{const index=visualOrder.indexOf(b.dataset.moveSection),direction=Number(b.dataset.direction);b.disabled=index+direction<0||index+direction>=visualOrder.length;});
      previewDesign();
    });
  }
  function previewDesign(){
    const panel=$("kvc-design-panel");if(!panel||panel.hidden)return;
    const enteredBackground=$("kvc-background-url")?.value?.trim()||"";
    const state={
      appearance:{accent:$("kvc-accent")?.value,backgroundColor:$("kvc-background-color")?.value,backgroundImage:/^https:\/\//i.test(enteredBackground)?enteredBackground:(visualSettingsSnapshot?.appearance?.backgroundImage||"")},
      profile:{avatar:$("kvc-avatar-url")?.value},
      visualEditor:{sectionVisibility:Object.fromEntries(VISUAL_SECTIONS.map(s=>[s.id,panel.querySelector('[data-section-visible="'+s.id+'"]')?.checked!==false])),sectionOrder:[...visualOrder]}
    };
    const font=$("kvc-font-family")?.value.trim();if(font)state.appearance.fonts={[currentVisualLanguage()]:{family:font}};
    applyVisualSettings({...visualSettingsSnapshot,...state,appearance:{...(visualSettingsSnapshot?.appearance||{}),...state.appearance,fonts:{...(visualSettingsSnapshot?.appearance?.fonts||{}),...(state.appearance.fonts||{})}},profile:{...(visualSettingsSnapshot?.profile||{}),...state.profile}});
  }
  function applyVisualSettings(settings){
    const a=settings?.appearance||{},p=settings?.profile||{},v=settings?.visualEditor||{};
    if(a.accent)document.documentElement.style.setProperty("--red",a.accent);
    if(a.backgroundColor){document.documentElement.style.setProperty("--black",a.backgroundColor);document.body.style.backgroundColor=a.backgroundColor;}
    const hero=document.querySelector(".hero");
    if(hero){if(a.backgroundImage)hero.style.backgroundImage='linear-gradient(90deg,rgba(16,16,16,.16),rgba(16,16,16,.04)),url("'+String(a.backgroundImage).replace(/["\\]/g,"")+'")';else hero.style.backgroundImage="";}
    if(p.avatar){const avatar=$("footer-profile-avatar");if(avatar){avatar.src=p.avatar;avatar.hidden=false;}}
    const family=a.fonts?.[currentVisualLanguage()]?.family;
    if(family)document.documentElement.style.setProperty("--katana-font-"+currentVisualLanguage(),"'"+String(family).replace(/[^a-zA-Z0-9 _-]/g,"")+"'");
    VISUAL_SECTIONS.forEach(section=>{const el=document.querySelector(section.selector);if(el&&v.sectionVisibility&&Object.prototype.hasOwnProperty.call(v.sectionVisibility,section.id))el.hidden=v.sectionVisibility[section.id]===false;});
    applyUniversalSettings(settings);
    const main=document.querySelector("main");
    if(main&&Array.isArray(v.sectionOrder)){
      v.sectionOrder.forEach(id=>{const section=VISUAL_SECTIONS.find(x=>x.id===id),el=section&&document.querySelector(section.selector);if(el&&el.parentElement===main)main.appendChild(el);});
    }
  }
  async function saveVisualSettings(){
    const button=$("kvc-design-save");if(button)button.disabled=true;setStatus("Saving visual design…");
    try{
      const {data:sessionData,error:sessionError}=await client.auth.getSession();if(sessionError)throw sessionError;
      const user=sessionData?.session?.user;if(!user?.email_confirmed_at)throw new Error("Administrator session expired. Sign in again.");
      const {data:role,error:roleError}=await client.from("profiles").select("role").eq("id",user.id).maybeSingle();
      if(roleError)throw roleError;if(role?.role!=="admin")throw new Error("Administrator permission is required.");
      const latest=await client.from("site_settings").select("settings").eq("id",true).maybeSingle();
      if(latest.error)throw latest.error;if(!latest.data?.settings)throw new Error("Site settings row was not found.");
      const current=latest.data.settings,appearance={...(current.appearance||{})},profile={...(current.profile||{})};
      const upload=async(file,prefix)=>{
        if(!file)return "";
        if(!/^image\/(jpeg|png|webp)$/.test(file.type))throw new Error("Use JPG, PNG or WEBP images.");
        if(file.size>5*1024*1024)throw new Error("Each image must be 5 MB or smaller.");
        const ext=file.type.split("/")[1].replace("jpeg","jpg"),path="site/visual-"+prefix+"-"+crypto.randomUUID()+"."+ext;
        const up=await client.storage.from("katana-portfolio").upload(path,file,{upsert:false,contentType:file.type});
        if(up.error)throw up.error;
        return client.storage.from("katana-portfolio").getPublicUrl(path).data.publicUrl;
      };
      const bgFile=$("kvc-background-file")?.files?.[0],avatarFile=$("kvc-avatar-file")?.files?.[0];
      const bgUpload=await upload(bgFile,"background"),avatarUpload=await upload(avatarFile,"profile");
      appearance.accent=$("kvc-accent").value;
      appearance.backgroundColor=$("kvc-background-color").value;
      const backgroundUrl=bgUpload||$("kvc-background-url").value.trim();
      if(backgroundUrl&&!/^https:\/\//i.test(backgroundUrl))throw new Error("Background image URL must use HTTPS, or upload an image file.");
      appearance.backgroundImage=backgroundUrl;
      const fonts={...(appearance.fonts||{})},family=$("kvc-font-family").value.trim();
      if(family)fonts[currentVisualLanguage()]={...(fonts[currentVisualLanguage()]||{}),family};
      appearance.fonts=fonts;
      profile.avatar=avatarUpload||$("kvc-avatar-url").value.trim();
      const sectionVisibility=Object.fromEntries(VISUAL_SECTIONS.map(s=>[s.id,$("kvc-design-panel").querySelector('[data-section-visible="'+s.id+'"]')?.checked!==false]));
      const visualEditor={...(current.visualEditor||{}),sectionVisibility,sectionOrder:[...visualOrder]};
      const next={...current,appearance,profile,visualEditor};
      const saved=await client.from("site_settings").update({settings:next,updated_at:new Date().toISOString()}).eq("id",true).select("id,settings,updated_at").maybeSingle();
      if(saved.error)throw saved.error;if(!saved.data)throw new Error("No settings row was updated. Check administrator access.");
      visualSettingsSnapshot=saved.data.settings;applyVisualSettings(visualSettingsSnapshot);
      $("kvc-design-panel").hidden=true;setStatus("Visual design saved and verified in the database.");
    }catch(error){setStatus("Save failed: "+(error.message||error));}
    finally{if(button)button.disabled=false;}
  }

  function openAdminPanel(){
    const opener=$("open-admin");
    if(opener){opener.click();return;}
    const settings=$("settings-admin");
    if(settings){settings.click();return;}
    setStatus("Open the administrator menu from the header.");
  }
  async function activateAdmin(session){
    try{
      const user=session?.user;
      if(!user?.email_confirmed_at){isAdmin=false;if(editing)stopEditing(true);$("katana-visual-toolbar")?.remove();return;}
      const {data:profile,error}=await client.from("profiles").select("role").eq("id",user.id).maybeSingle();
      if(error)throw error;
      if(profile?.role!=="admin"){isAdmin=false;if(editing)stopEditing(true);$("katana-visual-toolbar")?.remove();return;}
      isAdmin=true;buildToolbar();
    }catch(error){console.warn("KATANA visual CMS permission check:",error?.message||error);}
  }
  async function checkAdmin(){
    try{
      if(!window.supabase||!CONFIG.supabaseUrl||!CONFIG.supabaseKey)return;
      client=window.supabase.createClient(CONFIG.supabaseUrl,CONFIG.supabaseKey);window.katanaSupabaseClient=client;
      client.auth.onAuthStateChange((event,session)=>{
        if(event==="SIGNED_OUT"){isAdmin=false;if(editing)stopEditing(true);$("katana-visual-toolbar")?.remove();return;}
        if(session?.user) setTimeout(()=>activateAdmin(session),0);
      });
      const publicSettings=await client.from("site_settings").select("settings").eq("id",true).maybeSingle();
      if(!publicSettings.error&&publicSettings.data?.settings)applyVisualSettings(publicSettings.data.settings);
      const {data,error}=await client.auth.getSession();
      if(error)throw error;
      await activateAdmin(data?.session);
    }catch(error){console.warn("KATANA visual CMS unavailable:",error?.message||error);}
  }

  // Universal visual editor: select, style, replace media and reorder page elements.
  let universalMode=false, selectedElement=null, universalSnapshot={};
  const universalStyleKeys=["color","backgroundColor","fontSize","fontFamily","fontWeight","textAlign","padding","margin","borderRadius","width","maxWidth"];
  function elementKey(el){
    if(el.id)return "#"+el.id;
    if(el.dataset.pageI18n)return '[data-page-i18n="'+el.dataset.pageI18n+'"]';
    if(el.dataset.kvcUniversalKey)return '[data-kvc-universal-key="'+el.dataset.kvcUniversalKey+'"]';
    const parts=[];let node=el;
    while(node&&node!==document.body&&parts.length<7){
      let part=node.tagName.toLowerCase();
      if(node.parentElement){const siblings=[...node.parentElement.children].filter(x=>x.tagName===node.tagName);if(siblings.length>1)part+=":nth-of-type("+(siblings.indexOf(node)+1)+")";}
      parts.unshift(part);node=node.parentElement;
    }
    const stable="node-"+parts.join("-").replace(/[^a-zA-Z0-9_-]/g,"-");
    el.dataset.kvcUniversalKey=stable;
    return '[data-kvc-universal-key="'+stable+'"]';
  }
  function applyUniversalSettings(settings){
    document.querySelectorAll("main *").forEach(elementKey);
    const map=settings?.visualEditor?.elements||{};
    Object.entries(map).forEach(([key,value])=>{
      let el;try{el=document.querySelector(key);}catch(_){return;}
      if(!el)return;
      Object.entries(value.styles||{}).forEach(([prop,val])=>{if(universalStyleKeys.includes(prop))el.style[prop]=val;});
      if(value.src&&el.tagName==="IMG")el.src=value.src;
      if(typeof value.text==="string"&&el.children.length===0)el.textContent=value.text;
      if(Object.prototype.hasOwnProperty.call(value,"hidden"))el.hidden=value.hidden===true;
    });
    const orders=settings?.visualEditor?.orders||{};
    Object.entries(orders).forEach(([parentKey,keys])=>{
      let parent;try{parent=document.querySelector(parentKey);}catch(_){return;}
      if(!parent||!Array.isArray(keys))return;
      keys.forEach(key=>{let child;try{child=document.querySelector(key);}catch(_){return;}if(child&&child.parentElement===parent)parent.appendChild(child);});
    });
  }
  function universalPanel(){
    if($("kvc-universal-panel"))return;
    const panel=document.createElement("section");panel.id="kvc-universal-panel";panel.hidden=true;
    panel.innerHTML='<div class="kvc-panel-head"><strong>UNIVERSAL SITE PERSONALIZER</strong><button type="button" id="kvc-u-close">×</button></div><p class="kvc-u-help">Enable selection, then tap any page element. Changes are saved for all visitors.</p><div class="kvc-u-actions"><button type="button" id="kvc-u-pick">Select page element</button><button type="button" id="kvc-u-up">Move up</button><button type="button" id="kvc-u-down">Move down</button><button type="button" id="kvc-u-hide">Hide / show</button></div><label>Selected text<input id="kvc-u-text" type="text"></label><label>Image URL (for images)<input id="kvc-u-src" type="url" placeholder="https://..."></label><div class="kvc-u-grid"><label>Text color<input id="kvc-u-color" type="color" value="#f5f0e9"></label><label>Background<input id="kvc-u-bg" type="color" value="#101010"></label><label>Font size<input id="kvc-u-size" type="text" placeholder="18px"></label><label>Font family<input id="kvc-u-font" type="text" placeholder="Georgia, sans-serif"></label><label>Text align<select id="kvc-u-align"><option value="">Default</option><option>left</option><option>center</option><option>right</option></select></label><label>Padding<input id="kvc-u-padding" type="text" placeholder="20px"></label><label>Margin<input id="kvc-u-margin" type="text" placeholder="0 auto"></label><label>Border radius<input id="kvc-u-radius" type="text" placeholder="12px"></label><label>Width<input id="kvc-u-width" type="text" placeholder="100%"></label></div><div class="kvc-u-actions"><button type="button" id="kvc-u-apply">Preview changes</button><button type="button" id="kvc-u-save">Save permanently</button><button type="button" id="kvc-u-reset">Clear selected styles</button></div><p id="kvc-u-status" role="status"></p>';
    $("katana-visual-toolbar").appendChild(panel);
    $("kvc-universal").addEventListener("click",()=>{panel.hidden=!panel.hidden;});
    $("kvc-u-close").addEventListener("click",()=>{panel.hidden=true;setUniversalMode(false);});
    $("kvc-u-pick").addEventListener("click",()=>setUniversalMode(!universalMode));
    $("kvc-u-apply").addEventListener("click",previewUniversal);
    $("kvc-u-save").addEventListener("click",saveUniversal);
    $("kvc-u-reset").addEventListener("click",()=>{if(!selectedElement)return;selectedElement.removeAttribute("style");fillUniversalFields();});
    $("kvc-u-up").addEventListener("click",()=>moveSelected(-1));
    $("kvc-u-down").addEventListener("click",()=>moveSelected(1));
    $("kvc-u-hide").addEventListener("click",()=>{if(!selectedElement)return;selectedElement.hidden=!selectedElement.hidden;});
    document.addEventListener("click",event=>{
      if(!universalMode||event.target.closest("#katana-visual-toolbar"))return;
      const el=event.target.closest("main *");if(!el||el===document.querySelector("main"))return;
      event.preventDefault();event.stopPropagation();selectUniversalElement(el);
    },true);
    $("kvc-universal-panel").addEventListener("keydown",event=>event.stopPropagation());
  }
  function setUniversalMode(on){
    universalMode=on;document.body.classList.toggle("kvc-universal-picking",on);
    $("kvc-u-pick").textContent=on?"Tap an element… (cancel)":"Select page element";
    setStatus(on?"Tap any text, image, card, button or section to select it.":"Element selection closed.");
  }
  function selectUniversalElement(el){
    if(selectedElement)selectedElement.classList.remove("kvc-universal-selected");
    selectedElement=el;if(el.parentElement)[...el.parentElement.children].forEach(elementKey);el.classList.add("kvc-universal-selected");setUniversalMode(false);fillUniversalFields();
    $("kvc-u-status").textContent="Selected: "+el.tagName.toLowerCase()+" · "+elementKey(el);
  }
  function fillUniversalFields(){
    if(!selectedElement)return;
    const el=selectedElement,style=el.style;
    $("kvc-u-text").value=/^(INPUT|TEXTAREA|SELECT|IMG|VIDEO|SVG)$/.test(el.tagName)?"":el.textContent.trim().slice(0,500);
    $("kvc-u-src").value=el.tagName==="IMG"?(el.getAttribute("src")||""):"";
    $("kvc-u-color").value=rgbToHex(getComputedStyle(el).color)||"#f5f0e9";
    $("kvc-u-bg").value=rgbToHex(getComputedStyle(el).backgroundColor)||"#101010";
    $("kvc-u-size").value=style.fontSize||"";
    $("kvc-u-font").value=style.fontFamily||"";
    $("kvc-u-align").value=style.textAlign||"";
    $("kvc-u-padding").value=style.padding||"";
    $("kvc-u-margin").value=style.margin||"";
    $("kvc-u-radius").value=style.borderRadius||"";
    $("kvc-u-width").value=style.width||"";
  }
  function rgbToHex(value){const m=String(value).match(/\d+/g);if(!m||m.length<3)return "";return "#"+m.slice(0,3).map(n=>Number(n).toString(16).padStart(2,"0")).join("");}
  function previewUniversal(){
    if(!selectedElement)return $("kvc-u-status").textContent="Select an element first.";
    const el=selectedElement,txt=$("kvc-u-text").value;
    if(txt&& !/^(INPUT|TEXTAREA|SELECT|IMG|VIDEO|SVG)$/.test(el.tagName))el.textContent=txt;
    if(el.tagName==="IMG"&&$("kvc-u-src").value.trim())el.src=$("kvc-u-src").value.trim();
    const pairs={color:$("kvc-u-color").value,backgroundColor:$("kvc-u-bg").value,fontSize:$("kvc-u-size").value,fontFamily:$("kvc-u-font").value,textAlign:$("kvc-u-align").value,padding:$("kvc-u-padding").value,margin:$("kvc-u-margin").value,borderRadius:$("kvc-u-radius").value,width:$("kvc-u-width").value};
    Object.entries(pairs).forEach(([k,v])=>{if(v)el.style[k]=v;});
    $("kvc-u-status").textContent="Preview updated. Save to publish.";
  }
  function moveSelected(direction){
    if(!selectedElement?.parentElement)return;
    const parent=selectedElement.parentElement;
    if(direction<0&&selectedElement.previousElementSibling)parent.insertBefore(selectedElement,selectedElement.previousElementSibling);
    if(direction>0&&selectedElement.nextElementSibling)parent.insertBefore(selectedElement.nextElementSibling,selectedElement);
    $("kvc-u-status").textContent="Position changed. Save to keep the new order.";
  }
  async function saveUniversal(){
    const button=$("kvc-u-save");button.disabled=true;
    try{
      const session=await client.auth.getSession();if(session.error)throw session.error;
      const user=session.data?.session?.user;if(!user?.email_confirmed_at)throw new Error("Administrator session expired.");
      const role=await client.from("profiles").select("role").eq("id",user.id).maybeSingle();
      if(role.error)throw role.error;if(role.data?.role!=="admin")throw new Error("Administrator permission required.");
      const latest=await client.from("site_settings").select("settings").eq("id",true).maybeSingle();
      if(latest.error)throw latest.error;if(!latest.data?.settings)throw new Error("Settings record not found.");
      const current=latest.data.settings,visualEditor={...(current.visualEditor||{})},elements={...(visualEditor.elements||{})};
      if(selectedElement){
        const key=elementKey(selectedElement),styles={...(elements[key]?.styles||{})};
        ["color","backgroundColor","fontSize","fontFamily","fontWeight","textAlign","padding","margin","borderRadius","width","maxWidth"].forEach(prop=>{if(selectedElement.style[prop])styles[prop]=selectedElement.style[prop];});
        elements[key]={...elements[key],styles,src:selectedElement.tagName==="IMG"?selectedElement.getAttribute("src"):undefined,hidden:selectedElement.hidden};
        const parent=selectedElement.parentElement;
        if(parent){const parentKey=elementKey(parent);visualEditor.orders={...(visualEditor.orders||{}),[parentKey]:[...parent.children].map(elementKey)};}
      }
      visualEditor.elements=elements;
      const saved=await client.from("site_settings").update({settings:{...current,visualEditor},updated_at:new Date().toISOString()}).eq("id",true).select("id,settings").maybeSingle();
      if(saved.error)throw saved.error;if(!saved.data)throw new Error("No settings row was updated.");
      visualSettingsSnapshot=saved.data.settings;$("kvc-u-status").textContent="Saved and verified. Changes are live.";
    }catch(error){$("kvc-u-status").textContent="Save failed: "+(error.message||error);}
    finally{button.disabled=false;}
  }

    document.addEventListener("DOMContentLoaded",checkAdmin,{once:true});
})();
