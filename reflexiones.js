const form = document.getElementById('form-reflexion');
const lista = document.getElementById('lista-reflexiones');
const borrarBtn = document.getElementById('borrar-reflexiones');

function cargarReflexiones() {
    lista.innerHTML = '';
    const reflexiones = JSON.parse(localStorage.getItem('reflexiones') || '[]');
    reflexiones.forEach(ref => {
        const li = document.createElement('li');
        li.textContent = ref;
        lista.appendChild(li);
    });
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const mensaje = document.getElementById('mensaje').value.trim();
    if (mensaje.length > 0) {
        const reflexiones = JSON.parse(localStorage.getItem('reflexiones') || '[]');
        reflexiones.push(mensaje);
        localStorage.setItem('reflexiones', JSON.stringify(reflexiones));
        document.getElementById('mensaje').value = '';
        cargarReflexiones();
    }
});

borrarBtn.addEventListener('click', function() {
    localStorage.removeItem('reflexiones');
    cargarReflexiones();
});

window.onload = cargarReflexiones;