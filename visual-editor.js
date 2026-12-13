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
    bar.innerHTML='<div class="kvc-brand"><span class="kvc-dot"></span><span>KATANA <small>VISUAL CMS</small></span></div><div class="kvc-actions"><button type="button" id="kvc-edit"></button><button type="button" id="kvc-save" hidden></button><button type="button" id="kvc-cancel" hidden></button><button type="button" id="kvc-panel"></button></div><p id="katana-visual-status" role="status" aria-live="polite"></p>';
    document.body.appendChild(bar);
    $("kvc-edit").addEventListener("click",()=>editing?stopEditing(false):startEditing());
    document.addEventListener("input",event=>{
      const el=event.target.closest?.(".kvc-editable");
      if(el&&el.dataset.kvcKey)dirty.set(el.dataset.kvcKey,el.textContent.trim());
    });
    $("kvc-save").addEventListener("click",saveChanges);
    $("kvc-cancel").addEventListener("click",()=>stopEditing(true));
    $("kvc-panel").addEventListener("click",openAdminPanel);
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
      client=window.supabase.createClient(CONFIG.supabaseUrl,CONFIG.supabaseKey);
      client.auth.onAuthStateChange((event,session)=>{
        if(event==="SIGNED_OUT"){isAdmin=false;if(editing)stopEditing(true);$("katana-visual-toolbar")?.remove();return;}
        if(session?.user) setTimeout(()=>activateAdmin(session),0);
      });
      const {data,error}=await client.auth.getSession();
      if(error)throw error;
      await activateAdmin(data?.session);
    }catch(error){console.warn("KATANA visual CMS unavailable:",error?.message||error);}
  }
  document.addEventListener("DOMContentLoaded",checkAdmin,{once:true});
})();
