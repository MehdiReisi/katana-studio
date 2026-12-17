(function(){
"use strict";
const form=document.getElementById("katana-order-form");if(!form)return;
const config=window.KATANA_CONFIG||{},$=id=>document.getElementById(id);
const basic={logo_design:100,visual_identity:100,business_card:100,banner_ads:100,packaging:100,website_design:500,solar_system_design:500};
const local={logo_design:1100000,visual_identity:1100000,business_card:1100000,banner_ads:1100000,packaging:1100000,website_design:45000000,solar_system_design:0};
const extras={rush:{TOMAN:500000,USDT:30},source_files:{TOMAN:300000,USDT:20},content:{TOMAN:1500000,USDT:75},multilingual:{TOMAN:3000000,USDT:150},ecommerce:{TOMAN:8000000,USDT:300}};
const scope={basic:1,standard:1.25,advanced:1.6};
const labels={
en:{navOrder:"Order a project",label:"04 / START A PROJECT",title:"Start your project.",intro:"Choose a few options, see an estimate, set your budget and send your brief.",choose:"1. What do you need?",logo:"Logo design",identity:"Visual identity",card:"Business card design",banner:"Banner & advertising design",packaging:"Packaging design",website:"Website design",solar:"Solar power system design",scope:"2. Project size",scopeLabel:"Choose project complexity",rush:"Priority delivery",sourceFiles:"Editable source files",contentWriting:"Content / copywriting",multilingual:"Multilingual support",ecommerce:"E-commerce / online payment",billing:"Billing currency",localBilling:"For local customers",foreignBilling:"For international customers",network:"USDT network",budget:"Your budget (optional — you can increase it)",budgetHint:"The final price is confirmed after reviewing your brief. No payment is taken here.",name:"Full name",email:"Email",phone:"Phone / WhatsApp",preferredContact:"Preferred contact method",otherContact:"Other contact link / username (optional)",details:"Project details and expectations",submit:"SEND PROJECT REQUEST ↗",disclaimer:"This is a project request, not a payment or a final quote. KATANA will contact you to confirm scope, timeline and price.",priceHint:"Select a service to see its estimate.",estimate:"Estimated project price",error:"We could not submit your request. Please try again.",success:"Your project request was sent to KATANA.",select:"Please select a service.",budgetLow:"Your proposed budget cannot be lower than the current estimate.",solarLocal:"Solar system design requires USDT billing.",txid:"Transaction ID (TXID)",submitTxid:"SUBMIT PAYMENT TXID ↗",quote:"Final price is confirmed after reviewing your brief. Do not transfer until KATANA confirms the exact amount.",wallet:"Send USDT only on the selected network to this wallet:",walletMissing:"This network wallet is not configured. Wait for KATANA's payment instructions.",orderCreated:"Request received. KATANA will review it and contact you.",txidSent:"TXID submitted. Payment remains pending until verified.",txidError:"Could not submit TXID. Check it and try again.",copy:"Copy address",copied:"Address copied.",wrongNetwork:"Send USDT only on the selected network.",floatingCta:"START YOUR PROJECT ↗",contact:"Preferred contact",base:"Base",extras:"Options",yourBudget:"Your proposed budget",scopeNames:{basic:"Basic",standard:"Standard",advanced:"Advanced / Premium"}},
fa:{navOrder:"ثبت سفارش پروژه",label:"۰۴ / شروع پروژه",title:"پروژه‌ات را شروع کن",intro:"چند گزینه ساده انتخاب کن، برآورد قیمت را ببین، بودجه‌ات را تعیین کن و درخواست را بفرست.",choose:"۱. چه خدمتی نیاز داری؟",logo:"طراحی لوگو",identity:"هویت بصری",card:"طراحی کارت ویزیت",banner:"بنر و تبلیغات",packaging:"طراحی بسته‌بندی",website:"طراحی وب‌سایت",solar:"طراحی سیستم برق خورشیدی",scope:"۲. اندازه و سطح پروژه",scopeLabel:"پیچیدگی پروژه را انتخاب کن",rush:"تحویل فوری",sourceFiles:"فایل‌های لایه‌باز و قابل ویرایش",contentWriting:"تولید محتوا و متن",multilingual:"پشتیبانی چندزبانه",ecommerce:"فروشگاه یا پرداخت آنلاین",billing:"واحد قیمت‌گذاری",localBilling:"مشتریان داخل ایران",foreignBilling:"مشتریان بین‌المللی",network:"شبکه دریافت USDT",budget:"بودجه پیشنهادی شما (اختیاری؛ قابل افزایش)",budgetHint:"قیمت نهایی پس از بررسی درخواست تأیید می‌شود. در این مرحله هیچ پرداختی انجام نمی‌شود.",name:"نام و نام خانوادگی",email:"ایمیل",phone:"تلفن / واتساپ",preferredContact:"راه ارتباطی ترجیحی",otherContact:"شناسه یا لینک راه ارتباطی دیگر (اختیاری)",details:"توضیحات و انتظارات پروژه",submit:"ارسال درخواست پروژه ↗",disclaimer:"این فرم درخواست پروژه است، نه پرداخت یا پیش‌فاکتور قطعی. برای تأیید محدوده کار، زمان و قیمت با شما تماس می‌گیریم.",priceHint:"برای مشاهده برآورد، یک خدمت انتخاب کن.",estimate:"برآورد قیمت پروژه",error:"ارسال درخواست انجام نشد. دوباره تلاش کن.",success:"درخواست پروژه برای KATANA ارسال شد.",select:"لطفاً یک خدمت انتخاب کن.",budgetLow:"بودجه پیشنهادی نمی‌تواند کمتر از برآورد فعلی باشد.",solarLocal:"طراحی سیستم خورشیدی فقط با واحد USDT ثبت می‌شود.",txid:"شناسه تراکنش (TXID)",submitTxid:"ارسال شناسه پرداخت ↗",quote:"قیمت نهایی پس از بررسی پروژه تأیید می‌شود. تا پیش از اعلام مبلغ قطعی از طرف KATANA، وجهی انتقال ندهید.",wallet:"USDT را فقط روی شبکه انتخاب‌شده به این آدرس ارسال کنید:",walletMissing:"کیف پول این شبکه هنوز تنظیم نشده است. منتظر دستور پرداخت KATANA بمانید.",orderCreated:"درخواست دریافت شد. KATANA آن را بررسی و با شما تماس می‌گیرد.",txidSent:"شناسه تراکنش ثبت شد؛ پرداخت تا زمان بررسی تأیید نشده است.",txidError:"ثبت شناسه تراکنش ناموفق بود.",copy:"کپی آدرس",copied:"آدرس کپی شد.",wrongNetwork:"USDT را فقط روی شبکه انتخاب‌شده ارسال کنید.",floatingCta:"ثبت سفارش پروژه ↗",contact:"راه تماس ترجیحی",base:"قیمت پایه",extras:"امکانات انتخابی",yourBudget:"بودجه پیشنهادی شما",scopeNames:{basic:"پایه",standard:"استاندارد",advanced:"پیشرفته / ویژه"}},
ja:{navOrder:"プロジェクトを依頼",label:"04 / START A PROJECT",title:"プロジェクトを始める",intro:"必要な項目を選び、見積もりと予算を確認して送信してください。",choose:"1. ご希望のサービス",logo:"ロゴデザイン",identity:"ブランドアイデンティティ",card:"名刺デザイン",banner:"バナー・広告",packaging:"パッケージデザイン",website:"ウェブサイト制作",solar:"太陽光発電システム設計",scope:"2. プロジェクト規模",scopeLabel:"複雑さを選択",rush:"優先納品",sourceFiles:"編集可能な元データ",contentWriting:"コンテンツ制作",multilingual:"多言語対応",ecommerce:"EC・オンライン決済",billing:"通貨",localBilling:"国内のお客様",foreignBilling:"海外のお客様",network:"USDTネットワーク",budget:"ご予算（任意・増額可能）",budgetHint:"最終価格は内容確認後に確定します。この段階で支払いは発生しません。",name:"氏名",email:"メール",phone:"電話 / WhatsApp",preferredContact:"希望連絡方法",otherContact:"その他の連絡先（任意）",details:"プロジェクトの詳細",submit:"依頼を送信 ↗",disclaimer:"これは依頼フォームであり、支払いではありません。",priceHint:"サービスを選択してください。",estimate:"概算価格",error:"送信できませんでした。",success:"依頼を送信しました。",select:"サービスを選択してください。",budgetLow:"予算は概算価格以上にしてください。",solarLocal:"太陽光設計はUSDTのみです。",txid:"取引ID（TXID）",submitTxid:"TXIDを送信",quote:"最終価格は内容確認後に確定します。",wallet:"選択したネットワークで送金してください：",walletMissing:"ウォレットは未設定です。",orderCreated:"依頼を受け付けました。",txidSent:"TXIDを送信しました。",txidError:"TXIDを送信できません。",copy:"アドレスをコピー",copied:"コピーしました。",wrongNetwork:"選択したネットワークのみを使用してください。",floatingCta:"プロジェクトを依頼 ↗",scopeNames:{basic:"基本",standard:"標準",advanced:"上級"}}
};
const lang=()=>labels[document.documentElement.lang]||labels.en;
function translate(){document.querySelectorAll("[data-order-i18n]").forEach(el=>{const k=el.dataset.orderI18n;if(lang()[k])el.textContent=lang()[k]});const scopeEl=$("project-scope");if(scopeEl){Array.from(scopeEl.options).forEach(o=>{const k=o.value;if(lang().scopeNames?.[k])o.textContent=lang().scopeNames[k]})}}
function foreign(){return form.querySelector('input[name="billing_currency"]:checked')?.value==="USDT"}
function selectedService(){return form.querySelector('input[name="service"]:checked')?.value||""}
function calculate(){
 const service=selectedService(),currency=foreign()?"USDT":"TOMAN";
 const base=currency==="USDT"?(basic[service]||0):(local[service]||0);
 const scopeKey=$("project-scope").value||"standard",factor=scope[scopeKey]||1;
 const chosen=Array.from(form.querySelectorAll('input[name="project_extra"]:checked')).map(x=>x.value);
 const addOns=chosen.reduce((sum,key)=>sum+(extras[key]?.[currency]||0),0);
 const estimate=service?Math.round(base*factor+addOns):0;
 return {service,currency,base,scope:scopeKey,factor,chosen,addOns,estimate};
}
function fmt(v,c){return Number(v||0).toLocaleString(document.documentElement.lang==="fa"?"fa-IR":"en-US")+" "+(c==="USDT"?"USDT":"Toman")}
function updatePrice(){
 const c=calculate(),box=$("order-price"),budget=$("customer-budget");
 $("payment-network-field").hidden=!foreign();
 document.querySelectorAll("[data-price-service]").forEach(el=>{const k=el.dataset.priceService;const v=foreign()?(k==="graphic"?"100 USDT+":k==="website"?"500 USDT+":"500–800 USDT"):(k==="graphic"?"1,100,000 Toman+":k==="website"?"45,000,000 Toman+":"USDT only");el.textContent=v});
 if(!c.service){box.textContent=lang().priceHint;budget.removeAttribute("min");return}
 if(c.service==="solar_system_design"&&!foreign()){box.textContent=lang().solarLocal;return}
 box.textContent=lang().estimate+": "+fmt(c.estimate,c.currency)+" · "+lang().base+": "+fmt(c.base,c.currency)+" · "+lang().extras+": "+fmt(c.addOns,c.currency);
 budget.min=String(c.estimate);budget.placeholder=fmt(c.estimate,c.currency);
}
form.querySelectorAll('input[name="service"],input[name="billing_currency"],input[name="project_extra"],#project-scope').forEach(el=>el.addEventListener("change",updatePrice));
$("customer-budget").addEventListener("input",()=>{$("customer-budget").setCustomValidity("");});
new MutationObserver(()=>{translate();updatePrice()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
let currentOrder=null,currentToken=null,currentNetwork=null;
async function submitTxid(){
 const txid=$("crypto-txid").value.trim();if(!currentOrder||!currentToken||!currentNetwork||txid.length<12){$("order-status").textContent=lang().txidError;return}
 const client=window.supabase.createClient(config.supabaseUrl,config.supabaseKey||config.supabasePublishableKey);$("submit-crypto-txid").disabled=true;
 try{const {error}=await client.from("order_payment_submissions").insert({order_id:currentOrder,access_token:currentToken,network:currentNetwork,txid});if(error)throw error;$("order-status").textContent=lang().txidSent;$("crypto-txid-field").hidden=true;$("submit-crypto-txid").hidden=true}
 catch(e){console.error("KATANA TXID submission failed",e);$("order-status").textContent=lang().txidError}
 finally{$("submit-crypto-txid").disabled=false}
}
$("submit-crypto-txid").addEventListener("click",submitTxid);
form.addEventListener("submit",async e=>{
 e.preventDefault();const selected=selectedService(),status=$("order-status"),button=form.querySelector('[type="submit"]');
 if(!selected){status.textContent=lang().select;return}
 if(selected==="solar_system_design"&&!foreign()){status.textContent=lang().solarLocal;return}
 if(!window.supabase||!config.supabaseUrl||!(config.supabaseKey||config.supabasePublishableKey)){status.textContent=lang().error;return}
 const calc=calculate(),data=new FormData(form),budgetRaw=String(data.get("customer_budget_input")||"").trim(),budget=budgetRaw?Number(budgetRaw):null;
 if(budget!==null&&(!Number.isFinite(budget)||budget<calc.estimate)){status.textContent=lang().budgetLow;$("customer-budget").focus();return}
 const network=foreign() ? $("payment-network").value:null,token=foreign()?crypto.randomUUID():null,orderId=crypto.randomUUID();
 const contactMethods={preferred:String(data.get("preferred_contact")||"whatsapp"),other:String(data.get("other_contact")||"").trim()};
 const options={scope:calc.scope,scope_multiplier:calc.factor,extras:calc.chosen,base_price:calc.base,extras_price:calc.addOns,estimate:calc.estimate,currency:calc.currency,customer_budget:budget};
 const payload={id:orderId,customer_name:String(data.get("customer_name")||"").trim(),customer_email:String(data.get("customer_email")||"").trim(),customer_phone:String(data.get("customer_phone")||"").trim(),service:selected,minimum_price:calc.base,estimated_price:calc.estimate,customer_budget:budget,currency:calc.currency,project_details:String(data.get("project_details")||"").trim(),project_options:options,contact_methods:contactMethods,preferred_contact:contactMethods.preferred,payment_network:network,payment_token:token,payment_status:foreign()?"awaiting_payment":"not_applicable"};
 button.disabled=true;status.textContent="";
 try{
  const client=window.supabase.createClient(config.supabaseUrl,config.supabaseKey||config.supabasePublishableKey);
  const {error}=await client.from("order_requests").insert(payload);if(error)throw error;
  currentOrder=orderId;currentToken=token;currentNetwork=network;
  status.textContent=lang().success;
  if(foreign()){
   const {data:wallet}=await client.from("crypto_wallets").select("wallet_address,network").eq("network",network).eq("enabled",true).maybeSingle();
   const panel=$("crypto-payment-box");panel.hidden=false;panel.replaceChildren();
   if(wallet?.wallet_address){
    const title=document.createElement("p");title.textContent=lang().wallet;
    const address=document.createElement("code");address.textContent=wallet.wallet_address;address.style.cssText="display:block;overflow-wrap:anywhere;margin:12px 0;padding:12px;background:#111;border:1px solid #444;border-radius:8px;direction:ltr";
    const warning=document.createElement("p");warning.textContent=lang().wrongNetwork;
    const copy=document.createElement("button");copy.type="button";copy.className="cta";copy.textContent=lang().copy;copy.onclick=async()=>{try{await navigator.clipboard.writeText(wallet.wallet_address);copy.textContent=lang().copied}catch(_){copy.textContent=wallet.wallet_address}};
    panel.append(title,address,warning,copy);$("crypto-txid-field").hidden=false;$("submit-crypto-txid").hidden=false;
   }else{panel.textContent=lang().walletMissing}
   const quote=document.createElement("p");quote.textContent=lang().quote;panel.appendChild(quote);
  }else{form.reset();updatePrice()}
 }catch(err){console.error("KATANA order request failed",err);status.textContent=lang().error}
 finally{button.disabled=false}
});
translate();updatePrice();
})();