(function(){
"use strict";
const form=document.getElementById("katana-order-form");if(!form)return;
const config=window.KATANA_CONFIG||{};
const copy={
en:{navOrder:"Order",label:"04 / START A PROJECT",title:"Place an order.",intro:"Choose a service and send your project brief. Final pricing is confirmed after reviewing your requirements.",choose:"Choose a service",logo:"Logo design",identity:"Visual identity",card:"Business card design",banner:"Banner & advertising design",packaging:"Packaging design",website:"Website design",name:"Full name",email:"Email",phone:"Phone / WhatsApp",details:"Describe your project",submit:"SUBMIT ORDER ↗",disclaimer:"An order request is not a payment or a final quote.",startingBasic:"Starting at 1,100,000 Toman",startingWebsite:"Starting at 45,000,000 Toman",startingSolar:"Quote after review",solarLocal:"Solar design requires international USDT billing.",priceHint:"Select a service to see its starting price.",error:"We could not submit your order. Please try again.",success:"Your order request was submitted successfully.",select:"Please select a service.",solar:"Solar power system design",billing:"Billing currency",localBilling:"For local customers",foreignBilling:"For international customers",network:"USDT network",txid:"Transaction ID (TXID)",submitTxid:"SUBMIT PAYMENT TXID ↗",quote:"Final quote is confirmed after reviewing your brief. Graphic design starts at 100 USDT; website and solar design are quoted between 500–800 USDT. Do not transfer until KATANA confirms the exact amount.",wallet:"Send USDT only on the selected network to this wallet:",walletMissing:"This network wallet has not been configured yet. Please wait for KATANA to send payment instructions.",orderCreated:"Order received. Payment instructions are shown below when this network is configured.",txidSent:"TXID submitted. Payment remains pending until the transfer is verified on-chain.",txidError:"Could not submit TXID. Check it and try again.",copy:"Copy address",copied:"Address copied.",wrongNetwork:"Always send USDT on the exact selected network. Transfers on a different network may be lost.",basicUsdt:"100 USDT starting price",websiteUsdt:"500–800 USDT (final quote)",solarUsdt:"500–800 USDT (final quote)"},
fa:{navOrder:"ثبت سفارش",label:"۰۴ / ثبت سفارش",title:"ثبت سفارش خدمات",intro:"خدمت موردنظر را انتخاب و توضیحات پروژه را ارسال کنید. قیمت نهایی پس از بررسی اعلام می‌شود.",choose:"انتخاب خدمت",logo:"طراحی لوگو",identity:"طراحی هویت بصری",card:"طراحی کارت ویزیت",banner:"طراحی بنر و تبلیغات",packaging:"طراحی بسته‌بندی",website:"طراحی وب‌سایت",name:"نام و نام خانوادگی",email:"ایمیل",phone:"شماره تماس / واتساپ",details:"توضیحات پروژه",submit:"ثبت درخواست سفارش ↗",disclaimer:"ثبت درخواست به معنی پرداخت یا تأیید قیمت نهایی نیست.",startingBasic:"از ۱,۱۰۰,۰۰۰ تومان",startingWebsite:"از ۴۵,۰۰۰,۰۰۰ تومان",startingSolar:"قیمت پس از بررسی",solarLocal:"برای طراحی خورشیدی، پرداخت بین‌المللی USDT را انتخاب کنید.",priceHint:"برای مشاهده قیمت پایه، یک خدمت انتخاب کنید.",error:"ثبت سفارش ناموفق بود. دوباره تلاش کنید.",success:"درخواست سفارش با موفقیت ثبت شد.",select:"لطفاً یک خدمت انتخاب کنید.",solar:"طراحی سیستم برق خورشیدی",billing:"واحد پرداخت",localBilling:"برای مشتریان داخلی",foreignBilling:"برای مشتریان خارجی",network:"شبکه دریافت تتر",txid:"شناسه تراکنش (TXID)",submitTxid:"ارسال شناسه تراکنش ↗",quote:"قیمت نهایی پس از بررسی پروژه تأیید می‌شود. خدمات گرافیکی از ۱۰۰ تتر و طراحی وب‌سایت و سیستم خورشیدی بین ۵۰۰ تا ۸۰۰ تتر قیمت‌گذاری می‌شود. تا پیش از اعلام مبلغ قطعی از طرف KATANA، تتر انتقال ندهید.",wallet:"تتر را فقط از طریق شبکه انتخاب‌شده به این آدرس ارسال کنید:",walletMissing:"آدرس کیف پول این شبکه هنوز در پنل مدیریت تنظیم نشده است. منتظر دستور پرداخت KATANA بمانید.",orderCreated:"سفارش ثبت شد. در صورت تنظیم کیف پول این شبکه، اطلاعات پرداخت در پایین نمایش داده می‌شود.",txidSent:"شناسه تراکنش ارسال شد. پرداخت تا زمان بررسی روی شبکه در انتظار تأیید است.",txidError:"ارسال شناسه تراکنش ناموفق بود. بررسی و دوباره تلاش کنید.",copy:"کپی آدرس",copied:"آدرس کپی شد.",wrongNetwork:"تتر را دقیقاً روی شبکه انتخاب‌شده ارسال کنید. انتقال روی شبکه اشتباه ممکن است باعث از دست رفتن دارایی شود.",basicUsdt:"شروع قیمت ۱۰۰ تتر",websiteUsdt:"۵۰۰ تا ۸۰۰ تتر (قیمت نهایی پس از بررسی)",solarUsdt:"۵۰۰ تا ۸۰۰ تتر (قیمت نهایی پس از بررسی)"},
ja:{navOrder:"注文",label:"04 / ご注文",title:"サービスを注文する",intro:"サービスを選択し、プロジェクトの詳細を送信してください。",choose:"サービスを選択",logo:"ロゴデザイン",identity:"ビジュアルアイデンティティ",card:"名刺デザイン",banner:"バナー・広告デザイン",packaging:"パッケージデザイン",website:"ウェブサイト制作",name:"氏名",email:"メールアドレス",phone:"電話番号 / WhatsApp",details:"プロジェクトの詳細",submit:"注文を送信 ↗",disclaimer:"送信は依頼であり、支払いまたは最終見積もりではありません。",startingBasic:"110万トマンから",startingWebsite:"4,500万トマンから",startingSolar:"内容確認後に見積もり",solarLocal:"太陽光設計にはUSDTでの国際支払いを選択してください。",priceHint:"サービスを選択してください。",error:"送信できませんでした。",success:"ご依頼を受け付けました。",select:"サービスを選択してください。",solar:"太陽光発電システム設計",billing:"支払い通貨",localBilling:"国内のお客様",foreignBilling:"海外のお客様",network:"USDTネットワーク",txid:"取引ID（TXID）",submitTxid:"TXIDを送信 ↗",quote:"最終価格は内容確認後に確定します。送金前にKATANAから確定金額をご確認ください。",wallet:"選択したネットワークでのみUSDTを送金してください：",walletMissing:"このネットワークのウォレットは未設定です。KATANAからの案内をお待ちください。",orderCreated:"注文を受け付けました。",txidSent:"TXIDを送信しました。オンチェーン確認まで支払いは保留です。",txidError:"TXIDを送信できませんでした。",copy:"アドレスをコピー",copied:"コピーしました。",wrongNetwork:"必ず選択したネットワークを使用してください。",basicUsdt:"100 USDTから",websiteUsdt:"500～800 USDT（見積もり）",solarUsdt:"500～800 USDT（見積もり）"}
};
const basic={logo_design:100,visual_identity:100,business_card:100,banner_ads:100,packaging:100,website_design:500,solar_system_design:500};
const local={logo_design:1100000,visual_identity:1100000,business_card:1100000,banner_ads:1100000,packaging:1100000,website_design:45000000,solar_system_design:0};
const lang=()=>copy[document.documentElement.lang]||copy.en;
const $=id=>document.getElementById(id);
let currentOrder=null,currentToken=null,currentNetwork=null;
function translate(){document.querySelectorAll("[data-order-i18n]").forEach(el=>{const k=el.dataset.orderI18n;if(lang()[k])el.textContent=lang()[k]});}
function isForeign(){return form.querySelector('input[name="billing_currency"]:checked')?.value==="USDT";}
function updatePrice(){
 const service=form.querySelector('input[name="service"]:checked')?.value;
 const box=$("order-price"),currency=isForeign()?"USDT":"TOMAN";
 document.querySelectorAll("[data-price-service]").forEach(el=>{const kind=el.dataset.priceService;el.textContent=isForeign()?(kind==="graphic"?lang().basicUsdt:kind==="website"?lang().websiteUsdt:lang().solarUsdt):(kind==="graphic"?lang().startingBasic:kind==="website"?lang().startingWebsite:lang().startingSolar)});
 $("payment-network-field").hidden=!isForeign();
 if(!service){box.textContent=lang().priceHint;return}
 if(!isForeign()&&service==="solar_system_design"){box.textContent=document.documentElement.lang==="fa"?"برای این خدمت، پرداخت بین‌المللی با USDT انتخاب کنید.":"Solar system design is available through international USDT orders.";return}
 if(isForeign()){
  box.textContent=service==="website_design"||service==="solar_system_design"?(service==="website_design"?lang().websiteUsdt:lang().solarUsdt):lang().basicUsdt;
 }else{
  box.textContent=(document.documentElement.lang==="fa"?"قیمت پایه: ":"Starting at: ")+(local[service]||0).toLocaleString("en-US")+" "+(document.documentElement.lang==="fa"?"تومان":"Toman");
 }
}
form.querySelectorAll('input[name="service"],input[name="billing_currency"]').forEach(el=>el.addEventListener("change",updatePrice));
new MutationObserver(()=>{translate();updatePrice()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
async function submitTxid(){
 const txid=$("crypto-txid").value.trim();if(!currentOrder||!currentToken||!currentNetwork||txid.length<12){$("order-status").textContent=lang().txidError;return}
 const client=window.supabase.createClient(config.supabaseUrl,config.supabaseKey||config.supabasePublishableKey);
 $("submit-crypto-txid").disabled=true;
 try{
  const {error}=await client.from("order_payment_submissions").insert({order_id:currentOrder,access_token:currentToken,network:currentNetwork,txid});
  if(error)throw error;
  $("order-status").textContent=lang().txidSent;$("crypto-txid-field").hidden=true;$("submit-crypto-txid").hidden=true;
 }catch(e){console.error("KATANA TXID submission failed",e);$("order-status").textContent=lang().txidError}
 finally{$("submit-crypto-txid").disabled=false}
}
$("submit-crypto-txid").addEventListener("click",submitTxid);
form.addEventListener("submit",async e=>{
 e.preventDefault();
 const selected=form.querySelector('input[name="service"]:checked'),status=$("order-status"),button=form.querySelector('[type="submit"]');
 if(!selected){status.textContent=lang().select||"Please select a service.";return}
 if(!window.supabase||!config.supabaseUrl||!(config.supabaseKey||config.supabasePublishableKey)){status.textContent=lang().error||"Configuration unavailable.";return}
 const data=new FormData(form),service=selected.value,foreign=isForeign(),network=foreign?$("payment-network").value:null,token=foreign?crypto.randomUUID():null,orderId=crypto.randomUUID();
 if(service==="solar_system_design"&&!foreign){status.textContent=document.documentElement.lang==="fa"?"برای طراحی سیستم خورشیدی، واحد پرداخت USDT را انتخاب کنید.":"Choose USDT for solar system design orders.";return}
 const payload={id:orderId,customer_name:String(data.get("customer_name")||"").trim(),customer_email:String(data.get("customer_email")||"").trim(),customer_phone:String(data.get("customer_phone")||"").trim(),service,minimum_price:foreign?basic[service]:local[service],currency:foreign?"USDT":"TOMAN",project_details:String(data.get("project_details")||"").trim(),payment_network:network,payment_token:token,payment_status:foreign?"awaiting_payment":"not_applicable"};
 button.disabled=true;status.textContent="";
 try{
  const client=window.supabase.createClient(config.supabaseUrl,config.supabaseKey||config.supabasePublishableKey);
  const {error}=await client.from("order_requests").insert(payload);if(error)throw error;
  currentOrder=orderId;currentToken=token;currentNetwork=network;
  if(foreign){
   const {data:wallet}=await client.from("crypto_wallets").select("wallet_address,network").eq("network",network).eq("enabled",true).maybeSingle();
   const panel=$("crypto-payment-box");panel.hidden=false;
   const quote=lang().quote||copy.en.quote;
   if(wallet?.wallet_address){
    const safe=document.createElement("div"),address=document.createElement("code");address.textContent=wallet.wallet_address;address.style.cssText="display:block;overflow-wrap:anywhere;margin:12px 0;padding:12px;background:#111;border:1px solid #444;border-radius:8px;direction:ltr";
    const title=document.createElement("p");title.textContent=lang().wallet||copy.en.wallet;
    const warning=document.createElement("p");warning.textContent=lang().wrongNetwork||copy.en.wrongNetwork;
    const btn=document.createElement("button");btn.type="button";btn.className="cta";btn.textContent=lang().copy||copy.en.copy;btn.onclick=async()=>{try{await navigator.clipboard.writeText(wallet.wallet_address);btn.textContent=lang().copied||copy.en.copied}catch(_){btn.textContent=wallet.wallet_address}};
    safe.append(title,address,warning,btn);panel.replaceChildren(safe);
    $("crypto-txid-field").hidden=false;$("submit-crypto-txid").hidden=false;
   }else{panel.textContent=lang().walletMissing||copy.en.walletMissing}
   status.textContent=lang().orderCreated||copy.en.orderCreated;
   const note=document.createElement("p");note.textContent=quote;panel.appendChild(note);
  }else{status.textContent=lang().success||"Order submitted.";form.reset();updatePrice()}
 }catch(err){console.error("KATANA order request failed",err);status.textContent=lang().error}
 finally{button.disabled=false}
});
translate();updatePrice();
})();