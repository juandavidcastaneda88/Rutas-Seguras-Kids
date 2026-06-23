
let estudiantes=[
{id:1,nombre:'Juan Pérez',ruta:'Ruta Norte'},
{id:2,nombre:'María Gómez',ruta:'Ruta Norte'},
{id:3,nombre:'Carlos Díaz',ruta:'Ruta Sur'},
{id:4,nombre:'Laura Torres',ruta:'Ruta Sur'},
{id:5,nombre:'Andrés Rojas',ruta:'Ruta Centro'},
{id:6,nombre:'Valentina Ruiz',ruta:'Ruta Centro'}
];

const lista=document.getElementById('lista');
const filtro=document.getElementById('filtro');

function claseRuta(r){
 if(r==='Ruta Norte') return 'norte';
 if(r==='Ruta Sur') return 'sur';
 return 'centro';
}

function render(){
 const valor=filtro.value;
 const datos=valor==='Todas'?estudiantes:estudiantes.filter(e=>e.ruta===valor);

 lista.innerHTML='';
 datos.forEach(e=>{
   const li=document.createElement('li');
   li.className=claseRuta(e.ruta);
   li.innerHTML=`
   <span>${e.nombre} - ${e.ruta}</span>
   <div class="acciones">
      <button onclick="editar(${e.id})">Editar</button>
      <button onclick="eliminar(${e.id})">Eliminar</button>
   </div>`;
   lista.appendChild(li);
 });
}

document.getElementById('agregar').addEventListener('click',()=>{
 const nombre=document.getElementById('nombre').value.trim();
 const ruta=document.getElementById('rutaNueva').value;

 if(!nombre) return alert('Ingrese un nombre');

 estudiantes.push({
   id:Date.now(),
   nombre,
   ruta
 });

 document.getElementById('nombre').value='';
 render();
});

function eliminar(id){
 estudiantes=estudiantes.filter(e=>e.id!==id);
 render();
}

function editar(id){
 const est=estudiantes.find(e=>e.id===id);
 const nuevoNombre=prompt('Nuevo nombre:',est.nombre);
 if(!nuevoNombre) return;

 const nuevaRuta=prompt('Nueva ruta (Ruta Norte, Ruta Sur, Ruta Centro):',est.ruta);
 if(!nuevaRuta) return;

 est.nombre=nuevoNombre;
 est.ruta=nuevaRuta;
 render();
}

filtro.addEventListener('change',render);
render();
