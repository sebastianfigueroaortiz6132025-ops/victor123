/* assets/js/main.js
   - define temas con explicación ampliada
   - índices accesibles desde index.html
   - herramientas interactivas simples por tema
   - corrige accesibilidad para search.html guardando copia en localStorage
*/

/* ========== Datos ampliados de los temas ========== */
const temas = [
  {
    id: "t1",
    titulo: "1. Unidades y vectores",
    nivel: "Básico",
    descripcion: `Repaso del Sistema Internacional (SI): unidades base y derivadas. Vectores: representación, suma, resta, componente x/y y producto punto.`,
    contenido: `<p>Las magnitudes vectoriales tienen magnitud y dirección. Para sumar vectores usamos sus componentes:</p>
    <p><em>v = (vx, vy)</em>, |v| = sqrt(vx² + vy²). El producto punto v·w = vx wx + vy wy.</p>`,
    formulas: ["|v| = √(vx² + vy²)", "v·w = vx·wx + vy·wy"],
    ejercicio: "Calcular módulo de v=(3,4) m/s.",
    solucion: "|v| = √(3²+4²) = 5 m/s",
    widget: {
      type: "vector-components" /* genera control para ver componentes y módulo */
    },
    img: "assets/img/vectores.jpg"
  },
  {
    id: "t2",
    titulo: "2. Cinemática (MRU y MRUA)",
    nivel: "Básico",
    descripcion: `Posición, velocidad y aceleración en recta. Ecuaciones para MRU y MRUA y gráficos espacio-tiempo y velocidad-tiempo.`,
    contenido: `<p>MRUA: x = x0 + v0 t + ½ a t². Interpretación física de cada término.</p>`,
    formulas: ["x = x0 + v0 t + ½ a t²","v = v0 + a t"],
    ejercicio: "mover con a=2 m/s², v0=0, t=3s → x=?",
    solucion: "x = 0 + 0·3 + 0.5·2·3² = 9 m",
    widget: { type: "kinematics" },
    img: "assets/img/cinematica.jpg"
  },
  {
    id: "t3",
    titulo: "3. Leyes de Newton y fricción",
    nivel: "Básico-Intermedio",
    descripcion: `Primera: inercia. Segunda: ΣF = m a. Tercera: acción-reacción. Fuerza de fricción y normal.`,
    contenido: `<p>F = m a. La fricción cinética aproximada: F_fr = μ_k N.</p>`,
    formulas: ["F = m a","F_fr = μ N"],
    ejercicio: "m=2kg, a=3 → F=?",
    solucion: "F = 6 N",
    widget: { type: "force" },
    img: "assets/img/newton.jpg"
  },
  {
    id: "t4",
    titulo: "4. Trabajo y energía",
    nivel: "Intermedio",
    descripcion: `Trabajo realizado por una fuerza, energía cinética y potencial, teorema trabajo-energía y conservación de la energía.`,
    contenido: `<p>Trabajo: W = ∫ F·dx (en caso constante W = F·d). Energía cinética K = ½ m v².</p>`,
    formulas: ["W = F·d","K = ½ m v²"],
    ejercicio: "m=1kg, v=4m/s → K=?",
    solucion: "K = 0.5·1·4² = 8 J",
    widget: { type: "energy" },
    img: "assets/img/energia.jpg"
  },
  {
    id: "t5",
    titulo: "5. Cantidad de movimiento (momentum)",
    nivel: "Intermedio",
    descripcion: `Momentum p = m v, principio de conservación en choques. Diferencia entre choque elástico e inelástico.`,
    contenido: `<p>En ausencia de fuerzas externas, el momento total se conserva.</p>`,
    formulas: ["p = m v"],
    ejercicio: "m1=1kg v1=2 m/s; m2=2kg v2=0 → encontrar v_final(s) según caso.",
    solucion: "Depende del tipo de choque (ejemplo en clase).",
    widget: { type: "momentum" },
    img: "assets/img/momentum.jpg"
  },
  {
    id: "t6",
    titulo: "6. Movimiento circular",
    nivel: "Intermedio",
    descripcion: `Velocidad angular ω, aceleración centrípeta a_c = v²/r, relación entre ω y v.`,
    contenido: `<p>Cuando un objeto gira, existe una aceleración dirigida al centro: a_c = v²/r.</p>`,
    formulas: ["a_c = v² / r","F_c = m v² / r"],
    ejercicio: "v=10 m/s r=2 m → a_c=?",
    solucion: "a_c = 50 m/s²",
    widget: { type: "circular" },
    img: "assets/img/circular.jpg"
  },
  {
    id: "t7",
    titulo: "7. Oscilaciones y péndulos",
    nivel: "Intermedio",
    descripcion: `MAS: x(t)=A cos(ω t + φ). Péndulo simple: T = 2π √(L/g) (pequeñas oscilaciones).`,
    contenido: `<p>El período depende de la longitud (péndulo simple) y no de la masa para pequeñas amplitudes.</p>`,
    formulas: ["T = 2π √(L/g)"],
    ejercicio: "L=1 m → T≈2.01 s",
    solucion: "T ≈ 2.01 s",
    widget: { type: "pendulum" },
    img: "assets/img/oscilaciones.jpg"
  },
  {
    id: "t8",
    titulo: "8. Ondas",
    nivel: "Intermedio",
    descripcion: `Velocidad de onda, relación v = λ f, conceptos de interferencia y superposición.`,
    contenido: `<p>Las ondas transportan energía sin desplazar materia de forma permanente.</p>`,
    formulas: ["v = λ f"],
    ejercicio: "λ=2 m, f=3 Hz → v=6 m/s",
    solucion: "v = 6 m/s",
    widget: { type: "wave" },
    img: "assets/img/ondas.jpg"
  },
  {
    id: "t9",
    titulo: "9. Electrostática y circuitos básicos",
    nivel: "Intermedio-Avanzado",
    descripcion: `Ley de Coulomb, campo eléctrico y potencia en circuitos DC. Ley de Ohm y asociación de resistencias.`,
    contenido: `<p>Cargas iguales se repelen; la ley de Coulomb tiene forma similar a la gravitatoria pero con constante k.</p>`,
    formulas: ["F = k q1 q2 / r²","V = I R","P = V I"],
    ejercicio: "R=10Ω, I=0.5A → V= ?",
    solucion: "V = 5 V",
    widget: { type: "ohm" },
    img: "assets/img/electricidad.jpg"
  },
  {
    id: "t10",
    titulo: "10. Óptica básica",
    nivel: "Avanzado",
    descripcion: `Ley de Snell, lentes delgadas y formación de imágenes. Breve mención conceptual de relatividad (E=mc²).`,
    contenido: `<p>Índices de refracción y ley de Snell: n1 sinθ1 = n2 sinθ2.</p>`,
    formulas: ["n1 sinθ1 = n2 sinθ2","1/f = 1/do + 1/di"],
    ejercicio: "Ejemplo de ubicación de imagen con una lente delgada (ver clase).",
    solucion: "Resolver con la ecuación de lentes.",
    widget: { type: "optics" },
    img: "assets/img/optica.jpg"
  }
];

/* guardar para search.html de forma segura */
try { localStorage.setItem('app_temas_v1', JSON.stringify(temas)); } catch(e){ /* silencioso */ }
window.appTemas = temas;

/* ========== RENDER & INTERACT ========== */
const listaEl = document.getElementById('tema-list');
const tituloEl = document.getElementById('titulo-tema');
const contenidoEl = document.getElementById('contenido-tema');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

function crearIndice(){
  listaEl.innerHTML = "";
  temas.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'topic-item';
    li.innerHTML = `<strong>${t.titulo}</strong><span class="small">${t.nivel} — ${t.descripcion.slice(0,80)}...</span>`;
    li.addEventListener('click', ()=> mostrarTema(i));
    listaEl.appendChild(li);
  });
}

// Mostrar tema seleccionado (arreglado: ahora siempre funciona)
let idxActual = 0;
function mostrarTema(i){
  idxActual = i;
  const t = temas[i];
  tituloEl.textContent = t.titulo;
  contenidoEl.innerHTML = `
    <article class="card">
      <h3 class="topic-title">${t.titulo}</h3>
      <p class="lead">${t.descripcion}</p>
      ${t.contenido}
      <div class="formula"><strong>Fórmulas:</strong><ul>${t.formulas.map(f=>`<li>${f}</li>`).join('')}</ul></div>
      <div class="exercice"><strong>Ejercicio:</strong><p>${t.ejercicio}</p>
      <button class="btn-alt ver-sol">Mostrar solución</button>
      <div class="solution">${t.solucion}</div>
      </div>
    </article>
    ${t.img ? `<img src="${t.img}" alt="${t.titulo}" style="max-width:420px;margin-top:12px;border-radius:8px">` : ''}
    <div class="card" id="widget-area"></div>
  `;
  // solución toggle
  const vs = contenidoEl.querySelector('.ver-sol');
  if(vs) vs.addEventListener('click', ()=> {
    const sol = contenidoEl.querySelector('.solution');
    sol.classList.toggle('show');
  });

  // insertar widget interactivo
  const widgetArea = document.getElementById('widget-area');
  renderWidget(widgetArea, t.widget, t);
}

/* Navegación */
prevBtn.addEventListener('click', ()=> mostrarTema(Math.max(0, idxActual-1)));
nextBtn.addEventListener('click', ()=> mostrarTema(Math.min(temas.length-1, idxActual+1)));

/* Click en índice (delegado si no usamos botones) ya manejado en crearIndice */

function renderWidget(container, widget, tema){
  container.innerHTML = ""; if(!widget) return;
  if(widget.type === "vector-components"){
    container.innerHTML = `<strong>Calculadora: módulo de vector</strong>
      <div class="widget">
        <input class="input" id="vx" placeholder="vx">
        <input class="input" id="vy" placeholder="vy">
        <button class="btn" id="calc-vmod">Calcular |v|</button>
        <div id="out-vmod" style="align-self:center;"></div>
      </div>`;
    container.querySelector('#calc-vmod').addEventListener('click', ()=>{
      const vx = parseFloat(document.getElementById('vx').value) || 0;
      const vy = parseFloat(document.getElementById('vy').value) || 0;
      const mod = Math.sqrt(vx*vx + vy*vy);
      document.getElementById('out-vmod').textContent = `|v| = ${mod.toFixed(3)}`;
    });
    return;
  }
  if(widget.type === "kinematics"){
    container.innerHTML = `<strong>Calculadora MRUA</strong>
      <div class="widget">
        <input class="input" id="v0" placeholder="v0 (m/s)">
        <input class="input" id="a" placeholder="a (m/s²)">
        <input class="input" id="t" placeholder="t (s)">
        <button class="btn" id="calc-x">Calcular x</button>
        <div id="out-x" style="align-self:center;"></div>
      </div>`;
    container.querySelector('#calc-x').addEventListener('click', ()=>{
      const v0 = parseFloat(document.getElementById('v0').value) || 0;
      const a = parseFloat(document.getElementById('a').value) || 0;
      const t = parseFloat(document.getElementById('t').value) || 0;
      const x = v0*t + 0.5*a*t*t;
      document.getElementById('out-x').textContent = `Δx = ${x.toFixed(3)} m`;
    });
    return;
  }
  if(widget.type === "ohm"){
    container.innerHTML = `<strong>Ohm & Potencia</strong>
      <div class="widget">
        <input class="input" id="R" placeholder="R (Ω)">
        <input class="input" id="I" placeholder="I (A)">
        <button class="btn" id="calc-V">V = I·R</button>
        <button class="btn" id="calc-P">P = V·I</button>
        <div id="out-ohm" style="align-self:center;"></div>
      </div>`;
    container.querySelector('#calc-V').addEventListener('click', ()=>{
      const R = parseFloat(document.getElementById('R').value) || 0;
      const I = parseFloat(document.getElementById('I').value) || 0;
      const V = I * R;
      document.getElementById('out-ohm').textContent = `V = ${V.toFixed(3)} V`;
    });
    container.querySelector('#calc-P').addEventListener('click', ()=>{
      const R = parseFloat(document.getElementById('R').value) || 0;
      const I = parseFloat(document.getElementById('I').value) || 0;
      const V = I * R;
      const P = V * I;
      document.getElementById('out-ohm').textContent = `P = ${P.toFixed(3)} W (V=${V.toFixed(3)} V)`;
    });
    return;
  }
  // widget por defecto simple
  container.innerHTML = `<em>Material adicional y ejemplos resueltos disponibles en la carpeta recursos.</em>`;
}

/* Inicializar índice y primer tema (no mostrar nada hasta que el usuario elija si se quiere; 
   pero según lo pedido se muestra el índice y puede verse cualquiera; si se desea que nada se muestre
   hasta clicar, comentar la llamada mostrarTema(0) */
crearIndice();
mostrarTema(0); // <-- Si prefieres que NO muestre el primer tema por defecto, cambia a comentar esta línea

/* Export para search.html (búsqueda local) */
window.appTemas = temas;
try{ localStorage.setItem('app_temas_v1', JSON.stringify(temas)); } catch(e){}
