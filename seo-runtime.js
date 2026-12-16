/* Applies editable SEO metadata from the public, read-only site_settings row. */
(async()=>{
  try{
    const cfg=window.KATANA_CONFIG;
    if(!cfg||!window.supabase?.createClient)return;
    const client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey,{auth:{persistSession:false,autoRefreshToken:false}});
    const {data,error}=await client.from("site_settings").select("settings").eq("id",true).single();
    if(error)throw error;
    const seo=data?.settings?.seo||{};
    const set=(selector,attr,value)=>{if(!value)return;let el=document.head.querySelector(selector);if(!el){el=document.createElement(selector.startsWith("meta")?"meta":"link");document.head.appendChild(el);}el.setAttribute(attr,value);};
    if(seo.title){document.title=seo.title;set('meta[property="og:title"]',"content",seo.ogTitle||seo.title);set('meta[name="twitter:title"]',"content",seo.ogTitle||seo.title);}
    if(seo.description){set('meta[name="description"]',"content",seo.description);set('meta[property="og:description"]',"content",seo.ogDescription||seo.description);set('meta[name="twitter:description"]',"content",seo.ogDescription||seo.description);}
    if(seo.canonical)set('link[rel="canonical"]',"href",seo.canonical);
    if(seo.robots)set('meta[name="robots"]',"content",seo.robots);
    if(seo.image){set('meta[property="og:image"]',"content",seo.image);set('meta[name="twitter:image"]',"content",seo.image);}
    if(seo.schemaJson){const schema=JSON.parse(seo.schemaJson);let node=document.getElementById("katana-editable-seo-schema");if(!node){node=document.createElement("script");node.type="application/ld+json";node.id="katana-editable-seo-schema";document.head.appendChild(node);}node.textContent=JSON.stringify(schema);}
  }catch(error){console.warn("KATANA SEO metadata could not be loaded:",error.message);}
})();