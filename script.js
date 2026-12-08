// KATANA Studio — Supabase-backed portfolio and administrator access
document.addEventListener("DOMContentLoaded", async () => {
  const CONFIG=window.KATANA_CONFIG||{}, $=id=>document.getElementById(id);
  const categories=["Logo","Brand Identity","Web Design","Banner","Packaging","Other"];
  const grid=$("portfolio-grid"),list=$("admin-project-list"),modal=$("portfolio-modal"),form=$("portfolio-form");
  const authPanel=$("admin-auth"),workspace=$("admin-workspace"),login=$("admin-login");
  let client=null,projects=[],editingImageUrl="";
  const labels={en:{all:"All projects",empty:"No projects in this category yet.",about:"About",services:"Services",work:"Work",contact:"Contact",manage:"MANAGE PORTFOLIO"},fa:{all:"همه پروژه‌ها",empty:"هنوز پروژه‌ای در این دسته ثبت نشده است.",about:"درباره ما",services:"خدمات",work:"نمونه‌کارها",contact:"تماس",manage:"مدیریت نمونه‌کارها"},ja:{all:"すべての作品",empty:"このカテゴリーにはまだ作品がありません。",about:"概要",services:"サービス",work:"実績",contact:"お問い合わせ",manage:"ポートフォリオ管理"}};
  let language=localStorage.getItem("katana_language")||"en";
  function localized(v){return v&&typeof v==="object"?(v[language]||v.en||v.fa||Object.values(v)[0]||""):(v||"");}
  function safe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function slugify(v){return String(v).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70)||("project-"+Date.now());}
  function setStatus(v){$("form-status").textContent=v||"";}
  function setLanguage(lang){
    language=labels[lang]?lang:"en";localStorage.setItem("katana_language",language);\n    if(typeof translateSettings==="function")translateSettings();
    document.documentElement.lang=language;document.documentElement.dir=language==="fa"?"rtl":"ltr";
    document.querySelectorAll("nav a").forEach((a,i)=>a.textContent=[labels[language].about,labels[language].services,labels[language].work,labels[language].contact][i]||a.textContent);
    $("open-admin").textContent=labels[language].manage+" ＋";$("portfolio-filter").options[0].textContent=labels[language].all;render();
  }

  const settingText={
    en:{settingsTitle:"Settings",settingsIntro:"Control your browsing experience and reach every site section.",quickAccess:"Quick access",aboutLink:"About the studio ↗",servicesLink:"Services ↗",portfolioLink:"Portfolio ↗",contactLink:"Contact ↗",adminLink:"Portfolio manager ↗",languageSettings:"Language",appearance:"Appearance",accentColor:"Accent color",textSize:"Text size",highContrast:"Higher contrast",reduceMotion:"Reduce motion",privacyDevice:"Device preferences",deviceNote:"Your display preferences are saved on this device only.",resetSettings:"Reset preferences",saved:"Preferences saved on this device.",resetDone:"Preferences reset."},
    fa:{settingsTitle:"تنظیمات",settingsIntro:"تجربه نمایش سایت را تنظیم کنید و به همه بخش‌ها دسترسی داشته باشید.",quickAccess:"دسترسی سریع",aboutLink:"درباره استودیو ↗",servicesLink:"خدمات ↗",portfolioLink:"نمونه‌کارها ↗",contactLink:"تماس ↗",adminLink:"مدیریت نمونه‌کارها ↗",languageSettings:"زبان",appearance:"ظاهر سایت",accentColor:"رنگ تأکیدی",textSize:"اندازه نوشته",highContrast:"کنتراست بیشتر",reduceMotion:"کاهش حرکت و انیمیشن",privacyDevice:"تنظیمات این دستگاه",deviceNote:"تنظیمات ظاهری فقط روی همین دستگاه ذخیره می‌شوند.",resetSettings:"بازنشانی تنظیمات",saved:"تنظیمات روی این دستگاه ذخیره شد.",resetDone:"تنظیمات بازنشانی شد."},
    ja:{settingsTitle:"設定",settingsIntro:"表示方法を調整し、サイト内の各セクションへ移動できます。",quickAccess:"クイックアクセス",aboutLink:"スタジオについて ↗",servicesLink:"サービス ↗",portfolioLink:"ポートフォリオ ↗",contactLink:"お問い合わせ ↗",adminLink:"作品管理 ↗",languageSettings:"言語",appearance:"外観",accentColor:"アクセントカラー",textSize:"文字サイズ",highContrast:"コントラストを高める",reduceMotion:"アニメーションを減らす",privacyDevice:"この端末の設定",deviceNote:"表示設定はこの端末にのみ保存されます。",resetSettings:"設定をリセット",saved:"この端末に設定を保存しました。",resetDone:"設定をリセットしました。"}
  };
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
  settingsPanel.querySelectorAll("[data-language]").forEach(btn=>btn.addEventListener("click",()=>{setLanguage(btn.dataset.language);translateSettings();}));
  $("setting-accent").addEventListener("change",e=>{prefs.accent=e.target.value;savePrefs();});
  $("setting-density").addEventListener("change",e=>{prefs.density=e.target.value;savePrefs();});
  $("setting-contrast").addEventListener("change",e=>{prefs.contrast=e.target.checked;savePrefs();});
  $("setting-motion").addEventListener("change",e=>{prefs.motion=e.target.checked;savePrefs();});
  $("settings-reset").addEventListener("click",()=>{prefs={...defaultPrefs};savePrefs(settingText[language].resetDone);});
  $("settings-admin").addEventListener("click",()=>{closeSettings();openModal();});
  settingsPanel.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>closeSettings()));
  applyPrefs();translateSettings();
\n  function projectFromRow(r){return {id:r.id,title:localized(r.title),category:localized(r.category),description:localized(r.description),image:r.cover_image||"",slug:r.slug};}
  function render(){
    const filter=$("portfolio-filter").value,visible=projects.filter(p=>filter==="all"||p.category===filter);
    grid.innerHTML=visible.map(p=>'<article class="project portfolio-card">'+(p.image?'<img class="project-image" src="'+safe(p.image)+'" alt="'+safe(p.title)+'" loading="lazy">':'<div class="project-art" aria-hidden="true">刀</div>')+'<div class="project-copy"><span>'+safe(p.category)+' / KATANA</span><h3>'+safe(p.title)+'</h3><p>'+safe(p.description)+'</p></div></article>').join("");
    $("portfolio-count").textContent=visible.length+" project"+(visible.length===1?"":"s");$("portfolio-empty").hidden=visible.length!==0;
    if(list)list.innerHTML=categories.map(cat=>{const items=projects.filter(p=>p.category===cat);return '<section class="admin-category"><div class="admin-category-heading"><h4>'+safe(cat)+' <small>('+items.length+')</small></h4><button type="button" class="category-add" data-add-category="'+safe(cat)+'">＋ ADD PROJECT</button></div><div class="admin-category-items">'+(items.length?items.map(p=>'<div class="admin-row"><div><strong>'+safe(p.title)+'</strong><small>'+safe(p.description)+'</small></div><div class="row-actions"><button type="button" data-edit="'+safe(p.id)+'">EDIT</button><button type="button" data-delete="'+safe(p.id)+'">DELETE</button></div></div>').join(""):'<p class="category-empty">'+safe(labels[language].empty)+'</p>')+'</div></section>';}).join("");
  }
  async function loadProjects(){const q=await client.from("portfolio").select("id,slug,title,description,category,cover_image,status,sort_order").eq("status","published").order("sort_order").order("created_at",{ascending:false});if(q.error)throw q.error;projects=(q.data||[]).map(projectFromRow);render();}
  function openModal(){modal.hidden=false;document.body.classList.add("modal-open");}
  function closeModal(){modal.hidden=true;document.body.classList.remove("modal-open");resetForm();}
  function resetForm(){form.reset();$("project-id").value="";$("modal-title").textContent="Add a project";$("cancel-edit").hidden=true;editingImageUrl="";setStatus("");}
  function showLogin(){authPanel.hidden=false;workspace.hidden=true;form.hidden=true;}
  function showWorkspace(user){authPanel.hidden=true;workspace.hidden=false;form.hidden=false;$("admin-identity").textContent=user.email||"Administrator";}
  async function verifyAdmin(user){const q=await client.from("profiles").select("role").eq("id",user.id).maybeSingle();if(q.error)throw q.error;if(!q.data||q.data.role!=="admin")throw new Error("This account is not an approved administrator. The project owner must grant the admin role first.");}
  async function refreshSession(){const q=await client.auth.getSession();if(q.error)throw q.error;if(!q.data.session){showLogin();return;}try{await verifyAdmin(q.data.session.user);showWorkspace(q.data.session.user);await loadProjects();}catch(err){showLogin();$("auth-status").textContent=err.message;await client.auth.signOut();}}
  try{
    if(!window.supabase||!CONFIG.supabaseUrl||!CONFIG.supabaseKey)throw new Error("Supabase configuration is missing.");
    client=window.supabase.createClient(CONFIG.supabaseUrl,CONFIG.supabaseKey);
    const header=document.querySelector("header"),lang=document.createElement("select");lang.id="site-language";lang.setAttribute("aria-label","Language");lang.innerHTML='<option value="en">EN</option><option value="fa">فارسی</option><option value="ja">日本語</option>';lang.value=language;lang.style.cssText="background:#111;color:#eee;border:1px solid #444;padding:8px;max-width:100px";lang.addEventListener("change",()=>setLanguage(lang.value));header.appendChild(lang);
    setLanguage(language);await loadProjects();await refreshSession();
  }catch(err){console.error("KATANA initialization:",err);$("portfolio-empty").hidden=false;$("portfolio-empty").textContent="Portfolio connection unavailable. Please refresh later.";}
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",function(e){const t=document.querySelector(this.getAttribute("href"));if(t){e.preventDefault();t.scrollIntoView({behavior:"smooth"});}}));
  const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.15});document.querySelectorAll(".section,.service").forEach(el=>{el.classList.add("reveal");observer.observe(el);});
  const year=document.querySelector(".current-year");if(year)year.textContent=new Date().getFullYear();
  $("open-admin").addEventListener("click",openModal);$("close-admin").addEventListener("click",closeModal);$("cancel-edit").addEventListener("click",resetForm);
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal();});$("portfolio-filter").addEventListener("change",render);
  login.addEventListener("submit",async e=>{e.preventDefault();const b=login.querySelector('[type="submit"]');b.disabled=true;$("auth-status").textContent="Signing in…";try{const q=await client.auth.signInWithPassword({email:$("admin-email").value.trim(),password:$("admin-password").value});if(q.error)throw q.error;await verifyAdmin(q.data.user);showWorkspace(q.data.user);$("auth-status").textContent="";await loadProjects();}catch(err){$("auth-status").textContent=err.message||"Sign in failed.";await client.auth.signOut();}finally{b.disabled=false;}});
  $("create-admin").addEventListener("click",async()=>{
    const email=$("admin-email").value.trim(),password=$("admin-password").value;
    if(!email||!password){$("auth-status").textContent="Enter the owner email and choose a password first.";return;}
    if(password.length<8){$("auth-status").textContent="Password must be at least 8 characters.";return;}
    const b=$("create-admin");b.disabled=true;$("auth-status").textContent="Creating account…";
    try{const q=await client.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin}});if(q.error)throw q.error;$("auth-status").textContent=q.data.session?"Account created. Signing in…":"Account created. Check the owner email and confirm the verification link, then sign in here.";if(q.data.session){await refreshSession();}}
    catch(err){$("auth-status").textContent=err.message||"Could not create account.";}
    finally{b.disabled=false;}
  });
  $("admin-logout").addEventListener("click",async()=>{await client.auth.signOut();showLogin();});
  list.addEventListener("click",async e=>{
    const add=e.target.closest("[data-add-category]");if(add){resetForm();$("project-category").value=add.dataset.addCategory;$("modal-title").textContent="Add to "+add.dataset.addCategory;form.hidden=false;$("project-title").focus();return;}
    const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
    if(edit){const p=projects.find(x=>x.id===edit.dataset.edit);if(!p)return;$("project-id").value=p.id;$("project-title").value=p.title;$("project-category").value=p.category;$("project-description").value=p.description;$("project-image").value=p.image.startsWith("http")?p.image:"";editingImageUrl=p.image;$("modal-title").textContent="Edit project";$("cancel-edit").hidden=false;setStatus("");$("project-title").focus();}
    if(del){const p=projects.find(x=>x.id===del.dataset.delete);if(!p||!confirm('Delete "'+p.title+'"?'))return;const q=await client.from("portfolio").delete().eq("id",p.id);if(q.error){setStatus(q.error.message);return;}await loadProjects();}
  });
  form.addEventListener("submit",async e=>{
    e.preventDefault();const b=form.querySelector('[type="submit"]');b.disabled=true;setStatus("Saving to cloud…");
    try{
      let image=$("project-image").value.trim()||editingImageUrl;const file=$("project-upload").files[0];
      if(file){if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type))throw new Error("Choose JPG, PNG, WEBP or GIF.");if(file.size>5*1024*1024)throw new Error("Image must be 5 MB or smaller.");const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"");const path="portfolio/"+crypto.randomUUID()+"."+ext;const up=await client.storage.from("katana-portfolio").upload(path,file,{upsert:false,contentType:file.type});if(up.error)throw up.error;image=client.storage.from("katana-portfolio").getPublicUrl(path).data.publicUrl;}
      const title=$("project-title").value.trim(),cat=$("project-category").value,desc=$("project-description").value.trim(),payload={slug:slugify(title),title:{en:title,fa:title,ja:title},description:{en:desc,fa:desc,ja:desc},category:{en:cat,fa:cat,ja:cat},cover_image:image||null,status:"published",updated_at:new Date().toISOString()};
      const id=$("project-id").value,q=id?await client.from("portfolio").update(payload).eq("id",id):await client.from("portfolio").insert(payload);if(q.error)throw q.error;resetForm();await loadProjects();setStatus("Saved successfully to Supabase.");
    }catch(err){setStatus(err.message||"Could not save project.");}finally{b.disabled=false;}
  });
  console.log("KATANA Supabase portfolio initialized.");
});