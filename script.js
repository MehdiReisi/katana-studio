// KATANA Studio — portfolio manager (browser demo storage)
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); }
  }));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".section, .service").forEach(el => { el.classList.add("reveal"); observer.observe(el); });
  const year = document.querySelector(".current-year");
  if (year) year.textContent = new Date().getFullYear();

  const KEY = "katana_portfolio_v1";
  const starter = [
    {id:"starter-1",title:"NOIR — Digital Experience",category:"Web Design",description:"A refined digital concept with a bold visual direction.",image:"",starter:true},
    {id:"starter-2",title:"ZENITH — Brand Identity",category:"Brand Identity",description:"A minimal identity concept focused on clarity and character.",image:"",starter:true}
  ];
  const $ = id => document.getElementById(id);
  const grid=$("portfolio-grid"), list=$("admin-project-list"), modal=$("portfolio-modal"), form=$("portfolio-form");
  let projects = loadProjects();
  function loadProjects() {
    try { const saved=localStorage.getItem(KEY); return saved ? JSON.parse(saved) : starter.slice(); }
    catch (_) { return starter.slice(); }
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(projects)); return true; }
    catch (_) { $("form-status").textContent="Storage is full. Use a smaller image."; return false; }
  }
  function safeText(value) { return String(value || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  const categories=["Logo","Brand Identity","Web Design","Banner","Packaging","Other"];
  function render() {
    const filter=$("portfolio-filter").value;
    const visible=projects.filter(p => filter==="all" || p.category===filter);
    grid.innerHTML=visible.map(p => `<article class="project portfolio-card">${p.image ? `<img class="project-image" src="${safeText(p.image)}" alt="${safeText(p.title)}" loading="lazy">` : '<div class="project-art" aria-hidden="true">刀</div>'}<div class="project-copy"><span>${safeText(p.category)} / KATANA</span><h3>${safeText(p.title)}</h3><p>${safeText(p.description)}</p></div></article>`).join("");
    $("portfolio-count").textContent=visible.length+" project"+(visible.length===1?"":"s");
    $("portfolio-empty").hidden=visible.length!==0;
    list.innerHTML=categories.map(category=>{
      const items=projects.filter(p=>p.category===category);
      return `<section class="admin-category"><div class="admin-category-heading"><h4>${safeText(category)} <small>(${items.length})</small></h4><button type="button" class="category-add" data-add-category="${safeText(category)}">＋ ADD PROJECT</button></div><div class="admin-category-items">${items.length?items.map(p=>`<div class="admin-row"><div><strong>${safeText(p.title)}</strong><small>${safeText(p.description||"")}</small></div><div class="row-actions"><button type="button" data-edit="${safeText(p.id)}">EDIT</button><button type="button" data-delete="${safeText(p.id)}">DELETE</button></div></div>`).join(""):`<p class="category-empty">No projects in ${safeText(category)} yet.</p>`}</div></section>`;
    }).join("");
  }
  function resetForm() { form.reset(); $("project-id").value=""; $("modal-title").textContent="Add a project"; $("form-status").textContent=""; $("cancel-edit").hidden=true; }
  function openModal() { modal.hidden=false; document.body.classList.add("modal-open"); render(); }
  function closeModal() { modal.hidden=true; document.body.classList.remove("modal-open"); resetForm(); }
  $("open-admin").addEventListener("click",openModal);
  $("close-admin").addEventListener("click",closeModal);
  $("cancel-edit").addEventListener("click",resetForm);
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal();});
  $("portfolio-filter").addEventListener("change",render);
  list.addEventListener("click",e=>{
    const add=e.target.closest("[data-add-category]");
    if(add){resetForm();$("project-category").value=add.dataset.addCategory;$("modal-title").textContent="Add to "+add.dataset.addCategory;openModal();$("project-title").focus();return;}
    const edit=e.target.closest("[data-edit]"), del=e.target.closest("[data-delete]");
    if(edit){const p=projects.find(x=>x.id===edit.dataset.edit);if(!p)return;
      $("project-id").value=p.id;$("project-title").value=p.title;$("project-category").value=p.category;$("project-description").value=p.description||"";
      $("project-image").value=p.image&&!p.image.startsWith("data:")?p.image:"";$("modal-title").textContent="Edit project";$("cancel-edit").hidden=false;$("form-status").textContent="";$("project-title").focus();
    }
    if(del){const p=projects.find(x=>x.id===del.dataset.delete);if(!p)return;
      if(confirm('Delete "'+p.title+'"?')){projects=projects.filter(x=>x.id!==p.id);if(persist())render();}
    }
  });
  form.addEventListener("submit",async e=>{
    e.preventDefault();const save=form.querySelector('[type="submit"]');save.disabled=true;$("form-status").textContent="Saving...";
    try {
      let image=$("project-image").value.trim();
      const file=$("project-upload").files[0];
      if(file){
        if(!file.type.startsWith("image/"))throw new Error("Please choose an image file.");
        if(file.size>1.5*1024*1024)throw new Error("Image is larger than 1.5 MB. Please choose a smaller file.");
        image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error("Could not read the image."));reader.readAsDataURL(file);});
      }
      const id=$("project-id").value;
      const record={id:id||("p-"+Date.now()),title:$("project-title").value.trim(),category:$("project-category").value,description:$("project-description").value.trim(),image};
      const next=id?projects.map(p=>p.id===id?record:p):[record,...projects];
      const previous=projects;projects=next;
      if(!persist()){projects=previous;throw new Error("Could not save. Try a smaller image.");}
      resetForm();render();$("form-status").textContent="Project saved successfully.";
    } catch(err){$("form-status").textContent=err.message||"Something went wrong.";}
    finally{save.disabled=false;}
  });
  render();
  console.log("KATANA Studio portfolio manager ready.");
});