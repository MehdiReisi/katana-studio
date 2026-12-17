(function(){
"use strict";
const form=document.getElementById("katana-order-form");
if(!form)return;
const prices={logo_design:1100000,visual_identity:1100000,business_card:1100000,banner_ads:1100000,packaging:1100000,website_design:45000000};
const labels={
en:{navOrder:"Order",startingBasic:"Starting at 1,100,000 Toman",startingWebsite:"Starting at 45,000,000 Toman",label:"04 / START A PROJECT",title:"Place an order.",intro:"Choose a service and send your project brief. Final pricing is confirmed after reviewing your requirements.",choose:"Choose a service",logo:"Logo design",identity:"Visual identity",card:"Business card design",banner:"Banner & advertising design",packaging:"Packaging design",website:"Website design",name:"Full name",email:"Email",phone:"Phone / WhatsApp",details:"Describe your project",submit:"SUBMIT ORDER ↗",priceHint:"Select a service to see its starting price.",disclaimer:"Submitting an order is a request, not a payment or a final quote. We will contact you to confirm scope, timeline and final price.",success:"Your order request was submitted successfully. We will contact you soon.",error:"We could not submit your order. Please try again or contact the studio directly.",select:"Please select a service."},
fa:{navOrder:"ثبت سفارش",startingBasic:"از ۱,۱۰۰,۰۰۰ تومان",startingWebsite:"از ۴۵,۰۰۰,۰۰۰ تومان",label:"۰۴ / ثبت سفارش",title:"سفارش خدمات",intro:"خدمت موردنظر را انتخاب و توضیحات پروژه را ارسال کنید. قیمت نهایی پس از بررسی نیازهای شما اعلام می‌شود.",choose:"انتخاب خدمت",logo:"طراحی لوگو",identity:"طراحی هویت بصری",card:"طراحی کارت ویزیت",banner:"طراحی بنر و اقلام تبلیغاتی",packaging:"طراحی بسته‌بندی",website:"طراحی وب‌سایت",name:"نام و نام خانوادگی",email:"ایمیل",phone:"شماره تماس / واتساپ",details:"توضیحات پروژه",submit:"ثبت درخواست سفارش ↗",priceHint:"برای مشاهده قیمت پایه، یک خدمت انتخاب کنید.",disclaimer:"ثبت سفارش به معنی پرداخت یا تأیید قیمت نهایی نیست. برای هماهنگی جزئیات، زمان و هزینه نهایی با شما تماس می‌گیریم.",success:"درخواست سفارش شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.",error:"ثبت سفارش انجام نشد. لطفاً دوباره تلاش کنید یا مستقیماً با استودیو تماس بگیرید.",select:"لطفاً یک خدمت انتخاب کنید."},
ja:{navOrder:"注文",startingBasic:"110万トマンから",startingWebsite:"4,500万トマンから",label:"04 / ご注文",title:"サービスを注文する",intro:"サービスを選択し、プロジェクトの詳細を送信してください。最終価格は内容確認後にご案内します。",choose:"サービスを選択",logo:"ロゴデザイン",identity:"ビジュアルアイデンティティ",card:"名刺デザイン",banner:"バナー・広告デザイン",packaging:"パッケージデザイン",website:"ウェブサイト制作",name:"氏名",email:"メールアドレス",phone:"電話番号 / WhatsApp",details:"プロジェクトの詳細",submit:"注文を送信 ↗",priceHint:"開始価格を表示するにはサービスを選択してください。",disclaimer:"送信は依頼であり、支払いや最終見積もりではありません。内容・納期・最終価格についてご連絡します。",success:"ご依頼を受け付けました。近日中にご連絡します。",error:"送信できませんでした。再試行するか、スタジオへ直接ご連絡ください。",select:"サービスを選択してください。"}
};
function currentLang(){return labels[document.documentElement.lang]||labels.en}
function updatePrice(){
 const selected=form.querySelector('input[name="service"]:checked');
 const box=document.getElementById("order-price"),t=currentLang();
 if(!selected){box.textContent=t.priceHint;return;}
 const p=prices[selected.value];
 box.textContent=(document.documentElement.lang==="fa"?"قیمت پایه: ":"Starting at: ")+p.toLocaleString("en-US")+" "+(document.documentElement.lang==="fa"?"تومان":"Toman");
}
function translate(){
 const t=currentLang();
 document.querySelectorAll("[data-order-i18n]").forEach(el=>{const key=el.dataset.orderI18n;if(t[key])el.textContent=t[key];});
 updatePrice();
}
form.querySelectorAll('input[name="service"]').forEach(el=>el.addEventListener("change",updatePrice));
const observer=new MutationObserver(translate);observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
form.addEventListener("submit",async function(event){
 event.preventDefault();
 const status=document.getElementById("order-status"),button=form.querySelector('[type="submit"]'),t=currentLang();
 const selected=form.querySelector('input[name="service"]:checked');
 if(!selected){status.textContent=t.select;return;}
 if(!window.katanaSupabase){status.textContent=t.error;return;}
 const data=new FormData(form),service=selected.value;
 const payload={customer_name:String(data.get("customer_name")||"").trim(),customer_email:String(data.get("customer_email")||"").trim(),customer_phone:String(data.get("customer_phone")||"").trim(),service,minimum_price:prices[service],currency:"TOMAN",project_details:String(data.get("project_details")||"").trim()};
 button.disabled=true;status.textContent="";
 try{
  const {error}=await window.katanaSupabase.from("order_requests").insert(payload);
  if(error)throw error;
  status.textContent=t.success;form.reset();updatePrice();
 }catch(error){console.error("KATANA order submission failed",error);status.textContent=t.error;}
 finally{button.disabled=false;}
});
translate();
})();