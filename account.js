(()=>{'use strict';
const cfg=window.KATANA_CONFIG;if(!window.supabase||!cfg?.supabaseUrl||!cfg?.supabasePublishableKey)return;
const db=window.supabase.createClient(cfg.supabaseUrl,cfg.supabasePublishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
const $=id=>document.getElementById(id),status=(id,msg)=>$(id).textContent=msg;
const redirectUrl=location.origin+location.pathname;
async function loadProfile(user){
 $('authPanel').classList.add('hidden');$('profilePanel').classList.remove('hidden');
 $('profileEmail').textContent=user.email||'';
 const {data,error}=await db.from('customer_profiles').select('*').eq('id',user.id).maybeSingle();
 if(error){status('profileStatus','خطا در دریافت پروفایل: '+error.message);return}
 const p=data||{};
 $('fullName').value=p.full_name||user.user_metadata?.full_name||'';
 $('phone').value=p.phone||'';
 $('emailOptIn').checked=!!p.email_marketing_opt_in;$('smsOptIn').checked=!!p.sms_marketing_opt_in;
 $('welcome').textContent=p.full_name?('سلام '+p.full_name):'پروفایل من';
 $('avatar').textContent=(p.full_name||user.email||'K').trim().slice(0,1).toUpperCase();
}
$('magicForm').onsubmit=async e=>{e.preventDefault();const btn=$('sendLink');btn.disabled=true;status('authStatus','در حال ارسال لینک امن…');
 try{const {error}=await db.auth.signInWithOtp({email:$('email').value.trim(),options:{emailRedirectTo:redirectUrl,shouldCreateUser:true,data:{account_type:'customer'}}});if(error)throw error;status('authStatus','اگر ایمیل معتبر باشد، لینک ورود برایتان ارسال می‌شود. صندوق ورودی و پوشه Spam را بررسی کنید.')}
 catch(err){status('authStatus','ارسال لینک ناموفق بود: '+err.message)}finally{btn.disabled=false}};
$('profileForm').onsubmit=async e=>{e.preventDefault();const btn=$('saveProfile');btn.disabled=true;
 try{const {data:{user}}=await db.auth.getUser();if(!user)throw new Error('ابتدا از طریق ایمیل وارد شوید.');
 const payload={id:user.id,email:user.email||null,full_name:$('fullName').value.trim(),phone:$('phone').value.trim()||null,email_marketing_opt_in:$('emailOptIn').checked,sms_marketing_opt_in:$('smsOptIn').checked,updated_at:new Date().toISOString()};
 const {error}=await db.from('customer_profiles').upsert(payload,{onConflict:'id'});if(error)throw error;
 status('profileStatus','پروفایل با موفقیت ذخیره شد.');$('welcome').textContent='سلام '+payload.full_name;$('avatar').textContent=payload.full_name.slice(0,1).toUpperCase();
 }catch(err){status('profileStatus','ذخیره انجام نشد: '+err.message)}finally{btn.disabled=false}};
$('sendPhoneCode').onclick=async()=>{const phone=$('phone').value.trim();if(!phone){status('phoneStatus','ابتدا شماره موبایل را وارد و پروفایل را ذخیره کن.');return}
 status('phoneStatus','در حال درخواست کد…');const {error}=await db.auth.updateUser({phone});status('phoneStatus',error?'ارسال کد ممکن نشد: '+error.message:'کد پیامکی درخواست شد؛ پس از دریافت آن را وارد کن.')};
$('phoneForm').onsubmit=async e=>{e.preventDefault();const phone=$('phone').value.trim(),token=$('phoneCode').value.trim();const {error}=await db.auth.verifyOtp({phone,token,type:'phone_change'});if(error){status('phoneStatus','تأیید ناموفق: '+error.message);return}
 const {data:{user}}=await db.auth.getUser();const {error:saveError}=await db.from('customer_profiles').upsert({id:user.id,email:user.email||null,full_name:$('fullName').value.trim(),phone,updated_at:new Date().toISOString()},{onConflict:'id'});status('phoneStatus',saveError?'شماره تأیید شد، اما پروفایل به‌روزرسانی نشد: '+saveError.message:'شماره موبایل با موفقیت تأیید شد.')};
$('logout').onclick=async()=>{await db.auth.signOut();location.reload()};
db.auth.onAuthStateChange((event,session)=>{if(session?.user)loadProfile(session.user);if(event==='SIGNED_OUT'){ $('profilePanel').classList.add('hidden');$('authPanel').classList.remove('hidden')}});
db.auth.getSession().then(({data})=>{if(data.session?.user)loadProfile(data.session.user)});
})();