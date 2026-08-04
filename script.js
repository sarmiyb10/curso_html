    // Esperar a que todo el HTML esté cargado antes de ejecutar código
document.addEventListener('DOMContentLoaded', () => {
    
    console.log('✅ Archivo script.js cargado correctamente en el Curso HTML');

    // 1. Mensaje dinámico de bienvenida en la consola
    const horaActual = new Date().getHours();
    let saludo = "¡Buenas noches!";
    
    if (horaActual >= 6 && horaActual < 12) {
        saludo = "¡Buenos días!";
    } else if (horaActual >= 12 && horaActual < 19) {
        saludo = "¡Buenas tardes!";
    }
    
    console.log(`${saludo} Bienvenido a los ejercicios de Yosef Barrientos.`);

    // 2. Efecto suave de entrada para las tarjetas
    const tarjetas = document.querySelectorAll('.item-card');
    tarjetas.forEach((tarjeta, index) => {
        tarjeta.style.opacity = '0';
        tarjeta.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            tarjeta.style.transition = 'all 0.5s ease';
            tarjeta.style.opacity = '1';
            tarjeta.style.transform = 'translateY(0)';
        }, 100 * index); // Efecto escalonado en cada tarjeta
    });

    // 3. Confirmación al abrir un ejercicio externo
    const enlacesEjercicios = document.querySelectorAll('a.item-card');
    enlacesEjercicios.forEach(enlace => {
        enlace.addEventListener('click', (evento) => {
            const nombreEjercicio = enlace.querySelector('h3').innerText;
            console.log(`Navegando hacia: ${nombreEjercicio}`);
        });
    });

});