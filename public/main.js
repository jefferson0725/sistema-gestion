// interfaz y consumo de APIs
const api = {
  login: (u, p) => fetch('/api/login', {method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({user: u, pass: p})}),
  list: (entity) => fetch(`/api/${entity}`).then(r => r.json()),
  get: (entity, id) => fetch(`/api/${entity}/${id}`).then(r => r.json()),
  create: (entity, body) => fetch(`/api/${entity}`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)}).then(r=>r.json()),
  update: (entity, id, body) => fetch(`/api/${entity}/${id}`, {method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)}).then(r=>r.json()),
  remove: (entity, id) => fetch(`/api/${entity}/${id}`, {method:'DELETE'}).then(r=>r.json())
};

const loginForm = document.getElementById('login-form');
const loginMsg = document.getElementById('login-msg');
const loginSection = document.getElementById('login-section');
const appSection = document.getElementById('app-section');
const viewArea = document.getElementById('view-area');

let currentEntity = 'estudiantes';

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const u = document.getElementById('user').value;
  const p = document.getElementById('pass').value;
  const res = await api.login(u, p);
  if (res.ok) {
    loginSection.classList.add('hidden');
    appSection.classList.remove('hidden');
    loadView('estudiantes');
  } else {
    loginMsg.textContent = 'Credenciales inválidas';
  }
});

document.querySelectorAll('nav button[data-view]').forEach(b => {
  b.addEventListener('click', () => loadView(b.getAttribute('data-view')));
});
document.getElementById('logout').addEventListener('click', () => {
  appSection.classList.add('hidden');
  loginSection.classList.remove('hidden');
});

function clearView() { viewArea.innerHTML = ''; }

async function loadView(entity) {
  currentEntity = entity;
  clearView();
  const h = document.createElement('h3');
  h.textContent = entity.charAt(0).toUpperCase() + entity.slice(1);
  viewArea.appendChild(h);

  // Formulario de creación
  const form = document.createElement('form');
  form.innerHTML = getFormFields(entity).map(f=>{
    return `<label>${f.label}<input name="${f.name}" required></label>`
  }).join('') + '<button type="submit">Crear</button>';
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const obj = {};
    for (const [k,v] of fd.entries()) obj[k] = v.toString();
    await api.create(entity, obj);
    loadView(entity);
  });
  viewArea.appendChild(form);

  // Lista
  const list = document.createElement('div');
  const items = await api.list(entity);
  if (!Array.isArray(items)) {
    list.textContent = 'Error cargando datos';
  } else if (items.length === 0) {
    list.textContent = 'No hay registros.';
  } else {
    const table = document.createElement('table');
    const keys = Object.keys(items[0]);
    const thead = document.createElement('thead');
    thead.innerHTML = '<tr>' + keys.map(k=>`<th>${k}</th>`).join('') + '<th>Acciones</th></tr>';
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    for (const it of items) {
      const tr = document.createElement('tr');
      for (const k of keys) tr.innerHTML += `<td>${escapeHtml(it[k] || '')}</td>`;
      const id = it.id || it.codigo || '';
      tr.innerHTML += `<td><button data-id="${id}" class="edit">Editar</button> <button data-id="${id}" class="del">Eliminar</button></td>`;
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    list.appendChild(table);
    list.querySelectorAll('.del').forEach(b=> b.addEventListener('click', async ()=>{ if(confirm('Eliminar?')){ await api.remove(entity, b.getAttribute('data-id')); loadView(entity);} }));
    list.querySelectorAll('.edit').forEach(b=> b.addEventListener('click', async ()=>{
      const id = b.getAttribute('data-id');
      const data = await api.get(entity, id);
      showEditForm(entity, data);
    }));
  }
  viewArea.appendChild(list);
}

function showEditForm(entity, data) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  const form = document.createElement('form');
  form.innerHTML = getFormFields(entity).map(f=>`<label>${f.label}<input name="${f.name}" value="${escapeHtml(data[f.name]||'')}" required></label>`).join('') + '<button type="submit">Guardar</button> <button type="button" id="cancel">Cancelar</button>';
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const obj = {};
    for (const [k,v] of fd.entries()) obj[k] = v.toString();
    await api.update(entity, data.id || data.codigo, obj);
    modal.remove();
    loadView(entity);
  });
  form.querySelector('#cancel').addEventListener('click', ()=> modal.remove());
  modal.appendChild(form);
  document.body.appendChild(modal);
}

function getFormFields(entity) {
  if (entity === 'estudiantes' || entity === 'docentes') {
    return [{name:'id', label:'Identificación'}, {name:'nombres', label:'Nombres'}, {name:'apellidos', label:'Apellidos'}, {name:'genero', label:'Género'}];
  }
  if (entity === 'cursos') {
    return [{name:'codigo', label:'Código'}, {name:'nombre', label:'Nombre'}, {name:'observaciones', label:'Observaciones'}];
  }
  return [];
}

function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
