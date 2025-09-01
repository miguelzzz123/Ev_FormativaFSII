function mostrarModal(caso) {
    const modal = document.getElementById('modal');
    const content = document.getElementById('modal-content');
    let texto = '';
    if (caso === 'caso1') {
        texto = 'En este caso, la IA fue utilizada para personalizar el aprendizaje, ayudando a estudiantes a mejorar sus resultados sin reemplazar el esfuerzo personal.';
    } else if (caso === 'caso2') {
        texto = 'Aquí, la IA fue usada para generar trabajos académicos sin citar fuentes, lo que llevó a problemas de plagio y falta de honestidad.';
    }
    content.textContent = texto;
    modal.style.display = 'block';
}

function cerrarModal() {
    document.getElementById('modal').style.display = 'none';
}