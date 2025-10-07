document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.contact-form form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        
        const nombre = document.getElementById('nombre')?.value || '';
        const descripcion = document.getElementById('descripcion')?.value || '';
        const correo = document.getElementById('email')?.value || '';

        console.log('Nombre:', nombre);
        console.log('Descripción:', descripcion);
        console.log('Correo:', correo);

        const texto = `Hola ${nombre || 'usuario'}, su correo es ${correo} y su motivo de contacto es:\n${descripcion}`;

        const msg = document.getElementById('formMessage');
        if (msg) {
            msg.textContent = texto;
            msg.style.color = 'green';
        }

        
        alert(texto);

        form.reset();
    });
});