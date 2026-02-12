const contenedor = document.getElementById('contenedor-personajes'); 
const btnCargar = document.getElementById('btn-cargar'); 
const inputBusqueda = document.getElementById('input-busqueda');
let pagina = 1; 

function cargarPersonajes(pagina){

   fetch(`https://dattebayo-api.onrender.com/characters?page=${pagina}`)
      .then(response => response.json()) 
      .then(data => {
         const listaPersonajes = data.characters; 
      
         listaPersonajes.forEach(personaje => { 
          const tarjeta = document.createElement('div');  
          tarjeta.classList.add('tarjeta-personaje');
          tarjeta.innerHTML = ` 
         <img src="${personaje.images[0]}" alt="${personaje.name}" class="imagen-personaje">
         <div class="info-personaje">
         <h2>${personaje.name}</h2>
         <p><strong>Clasificacion:</strong> ${personaje.personal.classification}</p>
         <p><strong>Tecnicas:</strong> ${personaje.natureType}</p>
         <p><strong>Debut:</strong> ${personaje.debut.anime}</p> 
         <p><strong>Habilidades unicas:</strong> ${personaje.uniqueTraits}</p>
         </div>`;  
         contenedor.appendChild(tarjeta); 
         btnCargar.innerText = 'Cargar más personajes'; 
   })

   })
   .catch(error => console.error('Error:', error)); //
}

   inputBusqueda.addEventListener('keyup', (e) => {
    const texto = e.target.value.trim();
    if (texto.length > 2) { 
        buscarPersonaje(texto);
    } else if (texto.length === 0) {
        contenedor.innerHTML = ''; 
        pagina = 1;
        cargarPersonajes(pagina);
    }
   });

function buscarPersonaje(nombre) {
    fetch(`https://dattebayo-api.onrender.com/characters?name=${nombre}`)
        .then(response => response.json())
        .then(data => {
            contenedor.innerHTML = ''; 
            const personajesEncontrados = data.characters;
            
          personajesEncontrados.forEach(personaje => {
          const tarjeta = document.createElement('div');  
          tarjeta.classList.add('tarjeta-personaje');
          tarjeta.innerHTML = ` 
         <img src="${personaje.images[0]}" alt="${personaje.name}" class="imagen-personaje">
         <div class="info-personaje">
         <h2>${personaje.name}</h2>
         <p><strong>Clasificacion:</strong> ${personaje.personal.classification}</p>
         <p><strong>Tecnicas:</strong> ${personaje.natureType}</p>
         <p><strong>Debut:</strong> ${personaje.debut.anime}</p> 
         <p><strong>Habilidades unicas:</strong> ${personaje.uniqueTraits}</p>
         </div>`;  
             contenedor.appendChild(tarjeta); 
             btnCargar.innerText = 'Cargar todos los personajes'; 
            });
        });
}

function cargarMasPersonajes() 
{
   pagina++; 
   cargarPersonajes(pagina); 
}

cargarPersonajes(pagina); 