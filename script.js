
const grid=document.getElementById('projectGrid');const filters=document.getElementById('filters');
const cats=['Latest 6',...Array.from(new Set(projects.flatMap(p=>p.categories))).sort()];let active='Latest 6';
function renderFilters(){filters.innerHTML=cats.map(c=>`<button class="filter ${c===active?'active':''}" data-cat="${c}">${c}</button>`).join('');document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{active=b.dataset.cat;render();});}
function visible(){return active==='Latest 6'?projects.slice(0,6):projects.filter(p=>p.categories.includes(active));}
function render(){renderFilters();grid.innerHTML=visible().map(p=>`<a class="card" href="projects/${p.slug}.html"><img src="${p.image}" alt="${p.title}"><div class="card-body"><div class="meta"><span>${p.categories[0]}</span><span>${p.date}</span></div><h3>${p.title}</h3><p>${p.excerpt}</p><span class="read-more">Read case study →</span></div></a>`).join('');}
render();
