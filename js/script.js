document.addEventListener('DOMContentLoaded', () => {
    
    const extraContentData = {
        "19": `
            <h3>Lenguaje - 1</h3>
            <h4>Los textos orales</h4>
            <p><strong>¿Qué eran?</strong> Antes de que existiera el libro como lo conocemos, la literatura griega nació de forma oral. Los poemas se recitaban o cantaban en público, acompañados a veces de un instrumento como la lira.</p>
            <p><strong>¿Quiénes los transmitían?</strong></p>
            <ul>
                <li><strong>Aedos:</strong> poetas y músicos que componían y cantaban sus propios versos, normalmente sobre héroes y dioses.</li>
                <li><strong>Rapsodas:</strong> recitadores profesionales que viajaban de ciudad en ciudad declamando poemas de memoria, sobre todo la Ilíada y la Odisea.</li>
            </ul>
            <p><strong>Características técnicas:</strong></p>
            <ul>
                <li>Fórmulas fijas (ej: "Aquiles, el de los pies ligeros"). Ayudaban al rapsoda a recordar.</li>
                <li>Métrica repetitiva (hexámetro dactílico): fácil de memorizar.</li>
                <li>Escenes típicas (descripción de escudos, combates singulares).</li>
            </ul>
            <p><strong>Función social:</strong> Transmitían la historia, los valores (honor, valentía, hospitalidad), las creencias religiosas y la identidad común griega.</p>
        `,
        "20": `
            <h3>Lenguaje - 2</h3>
            <h4>La comedia grecolatina</h4>
            <p><strong>Origen griego: dos grandes fases</strong></p>
            <ol>
                <li><strong>Comedia Antigua (Aristófanes):</strong> Temas políticos, sátira feroz contra personajes reales y libertad total para situaciones absurdas. Ej: <em>Las nubes</em>, <em>Lisístrata</em>.</li>
                <li><strong>Comedia Nueva (Menandro):</strong> Sin política ni ataques personales. Enredos amorosos, esclavos tramposos y finales felices.</li>
            </ol>
            <p><strong>Adaptación romana (grecolatina):</strong></p>
            <ul>
                <li><strong>Plauto:</strong> Más enredo, humor físico, golpes y disfraces. Ej: <em>Anfitrión</em>, <em>La olla</em>.</li>
                <li><strong>Terencio:</strong> Más elegante y psicológico. Frase célebre: "Soy hombre, nada humano me es ajeno".</li>
            </ul>
            <p><strong>Estructura típica:</strong> Prólogo (explica el conflicto), Desarrollo con equívocos y Final feliz (boda o reconciliación).</p>
        `,
        "21": `
            <h3>Lenguaje - 3</h3>
            <h4>Literatura griega</h4>
            <p>No es un solo género, sino todo un sistema que inventó la literatura occidental.</p>
            <table>
                <thead>
                    <tr>
                        <th>Género</th>
                        <th>Autores clave</th>
                        <th>Características</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Épica</td><td>Homero, Hesíodo</td><td>Héroes, dioses, origen del mundo.</td></tr>
                    <tr><td>Lírica</td><td>Safo, Píndaro</td><td>Poemas personales e íntimos.</td></tr>
                    <tr><td>Tragedia</td><td>Esquilo, Sófocles, Eurípides</td><td>El sufrimiento humano y el destino.</td></tr>
                    <tr><td>Comedia</td><td>Aristófanes, Menandro</td><td>Crítica social y enredos.</td></tr>
                </tbody>
            </table>
            <p style="margin-top:15px;"><strong>Aportaciones clave:</strong> El mito como materia literaria, el ser humano como medida del conflicto, división de géneros puros y el teatro como una institución pública obligada.</p>
        `
    };

    const modal = document.getElementById('modal-detail');
    const modalBody = document.getElementById('modal-body-content');
    const closeModal = document.querySelector('.close-modal');

    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            const cardNumber = card.querySelector('.card-number').innerText;
            
            if (extraContentData[cardNumber]) {
                modalBody.innerHTML = extraContentData[cardNumber];
            } else {
                const title = card.querySelector('h3').innerText;
                const subtitle = card.querySelector('h4').innerText;
                const description = card.querySelector('p').innerText;
                
                modalBody.innerHTML = `
                    <h3>${title}</h3>
                    <h4>${subtitle}</h4>
                    <p>${description}</p>
                    <p style="margin-top: 20px; color: #636e72; font-style: italic;">Información correspondiente al desarrollo modular del curso académico.</p>
                `;
            }
            
            modal.style.display = 'flex';
        });
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    const navLinks = document.querySelectorAll('.navbar nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(ln => ln.classList.remove('active'));
            this.classList.add('active');
        });
    });
});