document.getElementById('mostrar-mas').addEventListener('click', function() {
    const lista = document.getElementById('lista-consejos');
    const nuevos = [
        'No uses IA para engañar o manipular a otros.',
        'Comparte tus dudas éticas con tus profesores.',
        'Aprende sobre los límites y riesgos de la IA.',
        'Fomenta el uso responsable entre tus compañeros.'
    ];
    nuevos.forEach(consejo => {
        const li = document.createElement('li');
        li.textContent = consejo;
        lista.appendChild(li);
    });
    this.disabled = true;
    this.textContent = 'Todos los consejos mostrados';
});