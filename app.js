const byId=id=>document.getElementById(id);
const menu=byId('navlinks'), menuToggle=byId('menu-toggle'), dropdown=document.querySelector('.dropdown'), dropToggle=document.querySelector('.dropdown-toggle');
function closeMenu(){menu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');dropdown.classList.remove('open');dropToggle.setAttribute('aria-expanded','false')}
menuToggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open))});
dropToggle.addEventListener('click',()=>{const open=dropdown.classList.toggle('open');dropToggle.setAttribute('aria-expanded',String(open))});
document.addEventListener('click',e=>{if(!dropdown.contains(e.target)){dropdown.classList.remove('open');dropToggle.setAttribute('aria-expanded','false')}});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const slides=[
{kick:'UNA EDUCACIÓN CON PROPÓSITO',title:'Crecemos<br>aprendiendo.<br><em>Soñamos en grande.</em>',description:'Un espacio para descubrir talentos, cultivar valores y construir el futuro desde las primeras etapas de la vida.',caption:'Una comunidad que aprende unida',photo:'hero-img'},
{kick:'CURIOSIDAD Y DESCUBRIMIENTO',title:'Cada pregunta.<br>Cada reto.<br><em>Una oportunidad.</em>',description:'Explorar y compartir experiencias ayuda a que cada estudiante encuentre su propia forma de aprender.',caption:'Aprender a través de la experiencia',photo:'level-photo-1'},
{kick:'FORMACIÓN INTEGRAL',title:'Preparados<br>para el mañana.<br><em>Con valores.</em>',description:'El aprendizaje, la convivencia y la autonomía acompañan los distintos momentos de la etapa escolar.',caption:'Caminos para crecer y descubrir',photo:'level-photo-2'}];
let activeSlide=0;
function showSlide(index){activeSlide=(index+slides.length)%slides.length;const s=slides[activeSlide];byId('slide-kicker').textContent=s.kick;byId('slide-title').innerHTML=s.title;byId('slide-description').textContent=s.description;const p=byId('slide-picture');p.className='hero-visual '+s.photo;if(s.photo!=='hero-img')p.style.backgroundImage="url('assets/levels.png')",p.style.backgroundSize='300% auto';else p.style.backgroundImage='',p.style.backgroundSize='';p.querySelector('.photo-caption').innerHTML='<span class="caption-line"></span>'+s.caption;document.querySelectorAll('.dot').forEach((dot,i)=>{dot.classList.toggle('active',i===activeSlide);dot.setAttribute('aria-current',i===activeSlide?'true':'false')})}
document.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>showSlide(Number(b.dataset.slide))));document.querySelector('[data-prev]').addEventListener('click',()=>showSlide(activeSlide-1));document.querySelector('[data-next]').addEventListener('click',()=>showSlide(activeSlide+1));showSlide(0);
const pillars=[
{label:'APRENDIZAJE ACTIVO',title:'Las preguntas abren nuevas posibilidades.',desc:'Explorar, experimentar y resolver situaciones permite relacionar lo aprendido con la vida cotidiana.',points:['Proyectos y actividades prácticas.','Reflexión y colaboración.','Aprendizaje conectado con el entorno.'],photo:1},
{label:'BIENESTAR EMOCIONAL',title:'Sentirse acompañado también es aprender.',desc:'El reconocimiento de las emociones promueve relaciones saludables y una convivencia respetuosa.',points:['Escucha y comunicación.','Desarrollo de autonomía.','Construcción de confianza.'],photo:0},
{label:'CREATIVIDAD Y TECNOLOGÍA',title:'Imaginar, crear y probar nuevas ideas.',desc:'Las experiencias creativas y el uso responsable de herramientas digitales amplían las formas de explorar el aprendizaje.',points:['Expresión artística.','Pensamiento creativo.','Uso consciente de la tecnología.'],photo:2},
{label:'VALORES Y CONVIVENCIA',title:'Crecer respetando nuestras diferencias.',desc:'La comunidad escolar ofrece oportunidades para practicar la empatía, la responsabilidad y el respeto mutuo.',points:['Trabajo en equipo.','Responsabilidad y participación.','Escucha y respeto.'],photo:0}];
const tabs=[...document.querySelectorAll('[data-pillar]')];
function showPillar(i){const p=pillars[i];tabs.forEach((t,j)=>{t.classList.toggle('selected',j===i);t.setAttribute('aria-selected',String(j===i))});const panel=byId('model-panel');panel.setAttribute('aria-labelledby','tab-'+i);panel.innerHTML='<div class="pillar-photo level-photo-'+p.photo+'" role="img" aria-label="Imagen educativa ilustrativa"></div><div class="pillar-body"><span class="section-kicker">'+p.label+'</span><h3>'+p.title+'</h3><p>'+p.desc+'</p><ul>'+p.points.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>showPillar(i));b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();let j=(i+(e.key==='ArrowDown'?1:-1)+tabs.length)%tabs.length;showPillar(j);tabs[j].focus()}})});
document.querySelectorAll('[data-life]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-life]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});document.querySelectorAll('[data-kind]').forEach(x=>x.hidden=b.dataset.life!=='all'&&x.dataset.kind!==b.dataset.life)}));
const levels=[
{name:'Educación inicial',tag:'DESCUBRIR JUGANDO',desc:'Una etapa orientada al descubrimiento, la autonomía progresiva, la expresión y el desarrollo mediante el juego.',points:['Exploración del entorno mediante experiencias sensoriales.','Desarrollo de habilidades comunicativas y sociales.','Actividades lúdicas y creativas.']},
{name:'Educación primaria',tag:'APRENDER HACIENDO',desc:'Una etapa para fortalecer la comprensión lectora, el razonamiento, las habilidades de convivencia y la curiosidad por el conocimiento.',points:['Participación activa en experiencias de aprendizaje.','Construcción de hábitos y responsabilidad.','Proyectos y trabajo en equipo.']},
{name:'Educación secundaria',tag:'CONSTRUIR EL FUTURO',desc:'Una etapa para desarrollar autonomía, consolidar conocimientos y explorar intereses académicos, personales y vocacionales.',points:['Pensamiento crítico y resolución de problemas.','Comunicación y colaboración.','Exploración de intereses para el futuro.']}];
const dialog=byId('dialog'), content=byId('dialog-content');let lastFocus;
function showDialog(html){if(!dialog.open)lastFocus=document.activeElement;content.innerHTML=html;if(!dialog.open)dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.close').focus();closeMenu()}
function closeDialog(){dialog.close()}
dialog.querySelector('.close').addEventListener('click',closeDialog);dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});dialog.addEventListener('close',()=>{document.body.style.overflow='';if(lastFocus&&document.contains(lastFocus))lastFocus.focus()});
function showLevel(i){const l=levels[i];showDialog('<p class="section-kicker">'+l.tag+'</p><h2 id="dialog-title">'+l.name+'</h2><div class="dialog-photo level-photo level-photo-'+i+'" role="img" aria-label="Imagen educativa ilustrativa"></div><p>'+l.desc+'</p><ul>'+l.points.map(x=>'<li>'+x+'</li>').join('')+'</ul><p class="notice">Contenido orientativo, sujeto a validación por el colegio.</p><button class="btn btn-green" id="level-admission">Consultar admisión</button>');byId('level-admission').addEventListener('click',()=>showAdmission(i))}
const CORREO_INSTITUCIONAL = "5dcarlosriverahipolito@gmail.com";

function showAdmission(selected = -1, visit = false) {

    showDialog(`
        <p class="section-kicker">CONTACTO</p>
        <h2 id="dialog-title">Solicitar información</h2>

        <p>
            Completa el formulario para consultar sobre
            matrículas, vacantes o visitas al colegio.
        </p>

        <form id="admission-form" class="form-grid">

            <label>
                Nombres y apellidos
                <input type="text" name="nombre"
                       placeholder="Nombre completo" required>
            </label>

            <label>
                Correo electrónico
                <input type="email" name="correo"
                       placeholder="Tu correo electrónico" required>
            </label>

            <label>
                Teléfono
                <input type="tel" name="telefono"
                       placeholder="Número de contacto">
            </label>

            <label>
                Nivel educativo
                <select name="nivel" id="level-input" required>
                    <option value="">Seleccionar nivel</option>
                    <option>Inicial</option>
                    <option>Primaria</option>
                    <option>Secundaria</option>
                </select>
            </label>

            <label>
                Motivo de consulta
                <select name="motivo" id="motivo-input" required>
                    <option>Información general</option>
                    <option>Admisión y matrícula</option>
                    <option>Consulta de vacantes</option>
                    <option>Visita al colegio</option>
                </select>
            </label>

            <label>
                Mensaje
                <textarea name="mensaje" rows="4"
                    placeholder="Escribe tu consulta..."
                    required></textarea>
            </label>

            <p id="contact-status" role="status"></p>

            <button class="btn btn-green" type="submit">
                Enviar consulta por correo
            </button>

        </form>
    `);

    if (selected >= 0) {
        document.getElementById("level-input").selectedIndex =
            selected + 1;
    }

    if (visit) {
        document.getElementById("motivo-input").value =
            "Visita al colegio";
    }

    document.getElementById("admission-form")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const datos = new FormData(this);
            const estado = document.getElementById("contact-status");

            if (!CORREO_INSTITUCIONAL.trim()) {
                estado.textContent =
                    "El correo institucional aún no está configurado.";
                return;
            }

            const asunto = "Consulta de información - Colegio Bécquer";

            const mensaje = `
Nombre: ${datos.get("nombre")}
Correo: ${datos.get("correo")}
Teléfono: ${datos.get("telefono")}
Nivel: ${datos.get("nivel")}
Motivo: ${datos.get("motivo")}

Mensaje:
${datos.get("mensaje")}
            `;

            window.location.href =
                "mailto:" + CORREO_INSTITUCIONAL
                + "?subject=" + encodeURIComponent(asunto)
                + "&body=" + encodeURIComponent(mensaje);

            estado.textContent =
                "Revisa tu aplicación de correo para enviar el mensaje.";
        });
}function showCommunity(){showDialog('<p class="section-kicker">COMUNIDAD ESCOLAR</p><h2 id="dialog-title">Acceso para familias</h2><p>Este espacio está reservado para conectar el portal institucional, comunicados y servicios escolares cuando se disponga de los accesos oficiales.</p><p class="notice">No hay cuentas ni sistema de inicio de sesión conectados en esta versión.</p><button class="btn btn-green" id="portal-close">Entendido</button>');byId('portal-close').addEventListener('click',closeDialog)}
document.querySelectorAll('[data-level]').forEach(b=>b.addEventListener('click',()=>showLevel(Number(b.dataset.level))));
document.querySelectorAll('[data-dialog]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.dialog;if(key==='admission')showAdmission();if(key==='visit')showAdmission(-1,true);if(key==='community')showCommunity()}));
