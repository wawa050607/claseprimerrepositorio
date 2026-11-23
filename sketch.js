let escenaActual = 1;
const totalEscenas = 7;

// Tipografías (CloisterBlack.ttf para principales, Agincourt.otf para botones y secundarios)
let fuentePrincipal = 'serif';
let fuenteSecundaria = 'serif';

// Cursor personalizado (.png)
let imgCursor = null;
let cursorSobreInteractivo = false;

// Imágenes Escenas 1, 2 y 5
let imgEscena1 = null;
let imgEscena2 = null;
let imgEscena4 = null;

// ==========================================
// VARIABLES ESCENA 3: ALISTAR A NACHO (.png)
// ==========================================
let imgsNachoEstados = [null, null, null, null, null];
let pasoVestuario3 = 0; // 0 a 4 (4 = completo)
let prendas3 = [];
let prendaArrastrada3 = -1;
let offsetPrenda3 = { x: 0, y: 0 };
let nachoPos3 = { x: 0, y: 0, w: 300, h: 480 };
let mensajeOrden3 = "";
let timerMensajeOrden3 = 0;
let btnSiguiente3 = { x: 0, y: 0, w: 240, h: 52 };

// ==========================================
// VARIABLES ESCENA 6: ESCENARIO + BANDA
// ==========================================
let imgEscenario5 = null;
let imgsPersonas5 = [null, null, null, null, null];
let integrantes5 = [];
let integranteArrastrado = -1;
let offsetArrastre = { x: 0, y: 0 };
let bandaCompleta5 = false;
let btnSiguiente5 = { x: 0, y: 0, w: 250, h: 52 };

// ==========================================
// VARIABLES ESCENA 7: CIERRE E INSTAGRAM
// ==========================================
const urlInstagramBanda = "https://www.instagram.com/nacho_y_sus_aguacates?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==";
let paseBackstage7 = { x: 0, y: 0, w: 740, h: 450 };
let btnInstagram7 = { x: 0, y: 0, w: 380, h: 56 };
let btnReiniciar7 = { x: 0, y: 0, w: 210, h: 44 };

// ==========================================
// AUDIOS Y CONTROL DE VOLUMEN GLOBAL
// ==========================================
let volumenGlobal = 0.75; // 0.0 a 1.0
let btnVolMenos = { x: 0, y: 0, w: 34, h: 34 };
let btnVolMas = { x: 0, y: 0, w: 34, h: 34 };

let cancion = null; // elviejogordo.mp3 (Escenas 1 a 3)
let musicaSonando = false;

let cancionLamparas = null; // cancionpararomperlamparas.mp3 (Escenas 4 y 5)
let lamparasSonando = false;

let cancionToi = null; // toi.mp3 (Escenas 6 y 7, se detiene al reiniciar en Escena 1)
let tiempoLimiteToi = 0;

// Botones Escena 1
let btnX, btnY, btnAncho, btnAlto;
let btnAudioX, btnAudioY, btnAudioAncho, btnAudioAlto;

// Variables Escena 2 (Telón de pantalla completa con estética de ilustración)
let telonAbierto = false;
let aperturaTelon = 0;
let capaTexturaTelon = null;
let panelInfo2 = { x: 0, y: 0, w: 0, h: 0 };
let btnShow = { x: 0, y: 0, w: 280, h: 54 };

// Variables Escena 4 (Haz tu confesión anónima)
let btnConfesar = { x: 0, y: 0, w: 240, h: 54 };

// Variables Escena 5 (Pergamino con estética ilustrada)
let pergaminoVisible = false;
let escalaPergamino = 0;
let capaTexturaPergamino = null;
let textoConfesionActual = "";
let confesionGuardada = "";
let pergamino = { x: 0, y: 0, w: 0, h: 0 };
let btnGuardar = { x: 0, y: 0, w: 260, h: 50 };

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  textAlign(CENTER, CENTER);
  rectMode(CENTER);

  generarTexturaTelonIlustrado();
  generarTexturaPergaminoIlustrado();
  inicializarPrendas3();
  inicializarIntegrantes5();
  actualizarPosiciones();

  // 0.0 Carga la tipografía principal (CloisterBlack.ttf)
  intentarCargarFuente([
    'CloisterBlack.ttf', '/CloisterBlack.ttf', 'assets/CloisterBlack.ttf'
  ], 0, (f) => {
    fuentePrincipal = f;
  });

  // 0.1 Carga la tipografía secundaria para botones (Agincourt.otf)
  intentarCargarFuente([
    'Agincourt.otf', '/Agincourt.otf', 'assets/Agincourt.otf'
  ], 0, (f) => {
    fuenteSecundaria = f;
  });

  // 0.2 Carga imagen del cursor personalizado directamente en .png
  intentarCargarImagen([
    'mouseimage.png', '/mouseimage.png', 'assets/mouseimage.png'
  ], 0, (img) => {
    imgCursor = img;
    noCursor();
  });

  // 1. Carga imagen Escena 1
  intentarCargarImagen([
    'escena1.png', '/escena1.png', 'assets/escena1.png', 'IMAGEN ESCENA 1.png'
  ], 0, (img) => { imgEscena1 = img; });

  // 2. Carga imagen Escena 2
  intentarCargarImagen([
    'escena2.png', '/escena2.png', 'assets/escena2.png', 'IMAGEN ESCENA 2.png'
  ], 0, (img) => { imgEscena2 = img; });

  // 3. Carga imágenes de Nacho y sus prendas directamente en .png transparente para la Escena 3
  let rutasNacho = [
    ['nacho.png', '/nacho.png', 'assets/nacho.png'],
    ['nacho con chaqueta.png', 'nachoconchaqueta.png', '/nacho con chaqueta.png', '/nachoconchaqueta.png', 'assets/nacho con chaqueta.png'],
    ['nachoconchaquetaypantalon.png', '/nachoconchaquetaypantalon.png', 'assets/nachoconchaquetaypantalon.png'],
    ['nachoconchaquetapantalonymascara.png', '/nachoconchaquetapantalonymascara.png', 'assets/nachoconchaquetapantalonymascara.png'],
    ['nachocompleto.png', '/nachocompleto.png', 'assets/nachocompleto.png']
  ];

  for (let i = 0; i < rutasNacho.length; i++) {
    intentarCargarImagen(rutasNacho[i], 0, (img) => {
      imgsNachoEstados[i] = img;
    });
  }

  let rutasPrendas = [
    ['chaqueta.png', '/chaqueta.png', 'assets/chaqueta.png'],
    ['pantalon.png', '/pantalon.png', 'assets/pantalon.png'],
    ['mascara.png', '/mascara.png', 'assets/mascara.png'],
    ['guitarra.png', '/guitarra.png', 'assets/guitarra.png']
  ];

  for (let i = 0; i < rutasPrendas.length; i++) {
    intentarCargarImagen(rutasPrendas[i], 0, (img) => {
      prendas3[i].img = img;
    });
  }

  // 4. Carga imagen Escena 5
  intentarCargarImagen([
    'escena4.png', '/escena4.png', 'assets/escena4.png', 'IMAGEN ESCENA 4.png'
  ], 0, (img) => { imgEscena4 = img; });

  // 5. Carga fondo Escena 6 en .png
  intentarCargarImagen([
    'escenarioescena5.png', '/escenarioescena5.png', 'assets/escenarioescena5.png'
  ], 0, (img) => { imgEscenario5 = img; });

  // 6. Carga las 5 personas de la Escena 6
  for (let i = 0; i < 5; i++) {
    let num = i + 1;
    intentarCargarImagen([
      `persona${num}escena5.png`,
      `/persona${num}escena5.png`,
      `assets/persona${num}escena5.png`
    ], 0, (img) => {
      imgsPersonas5[i] = img;
    });
  }

  // 7. Carga audio Escenas 1-3 (elviejogordo.mp3)
  intentarCargarAudio([
    'elviejogordo.mp3', '/elviejogordo.mp3', 'assets/elviejogordo.mp3', '/assets/elviejogordo.mp3'
  ], 0, (audio) => { cancion = audio; });

  // 8. Carga audio Escenas 4-5 (cancionpararomperlamparas.mp3)
  intentarCargarAudio([
    'cancionpararomperlamparas.mp3',
    '/cancionpararomperlamparas.mp3',
    'assets/cancionpararomperlamparas.mp3',
    '/assets/cancionpararomperlamparas.mp3'
  ], 0, (audio) => { cancionLamparas = audio; });

  // 9. Carga audio Escenas 6-7 (toi.mp3)
  intentarCargarAudio([
    'toi.mp3', '/toi.mp3', 'assets/toi.mp3', '/assets/toi.mp3', 'toi.wav', 'toi.ogg'
  ], 0, (audio) => { cancionToi = audio; });
}

function inicializarPrendas3() {
  prendas3 = [
    { id: 0, nombre: "Chaqueta", img: null, x: 0, y: 0, inicioX: 0, inicioY: 0, w: 170, h: 170, puesta: false },
    { id: 1, nombre: "Pantalón", img: null, x: 0, y: 0, inicioX: 0, inicioY: 0, w: 170, h: 170, puesta: false },
    { id: 2, nombre: "Máscara",  img: null, x: 0, y: 0, inicioX: 0, inicioY: 0, w: 170, h: 170, puesta: false },
    { id: 3, nombre: "Guitarra", img: null, x: 0, y: 0, inicioX: 0, inicioY: 0, w: 170, h: 170, puesta: false }
  ];
}

function intentarCargarFuente(rutas, indice, callbackExito) {
  if (indice >= rutas.length) return;
  loadFont(
    rutas[indice],
    (f) => {
      if (f) callbackExito(f);
      else intentarCargarFuente(rutas, indice + 1, callbackExito);
    },
    () => {
      intentarCargarFuente(rutas, indice + 1, callbackExito);
    }
  );
}

function generarTexturaTelonIlustrado() {
  capaTexturaTelon = createGraphics(420, 620);
  capaTexturaTelon.clear();

  randomSeed(42);
  for (let i = 0; i < 4200; i++) {
    let x = random(capaTexturaTelon.width);
    let y = random(capaTexturaTelon.height);
    let largo = random(18, 55);
    let angulo = random(-0.38, -0.12);

    let tipo = random();
    if (tipo < 0.45) {
      capaTexturaTelon.stroke(18, 3, 10, random(45, 110));
    } else if (tipo < 0.8) {
      capaTexturaTelon.stroke(145, 22, 48, random(35, 85));
    } else {
      capaTexturaTelon.stroke(215, 75, 95, random(25, 65));
    }

    capaTexturaTelon.strokeWeight(random(0.8, 2.1));
    capaTexturaTelon.line(x, y, x + cos(angulo) * largo, y + sin(angulo) * largo);
  }
}

function generarTexturaPergaminoIlustrado() {
  capaTexturaPergamino = createGraphics(640, 480);
  capaTexturaPergamino.clear();

  randomSeed(99);
  capaTexturaPergamino.noStroke();
  for (let i = 0; i < 65; i++) {
    let mx = random(capaTexturaPergamino.width);
    let my = random(capaTexturaPergamino.height);
    let mr = random(25, 95);
    capaTexturaPergamino.fill(158, 114, 62, random(10, 26));
    capaTexturaPergamino.ellipse(mx, my, mr * 1.3, mr);
  }

  for (let i = 0; i < 3600; i++) {
    let x = random(capaTexturaPergamino.width);
    let y = random(capaTexturaPergamino.height);
    let cercaBorde =
      x < 75 ||
      x > capaTexturaPergamino.width - 75 ||
      y < 65 ||
      y > capaTexturaPergamino.height - 65;

    let largo = random(10, 34);
    let angulo = random(-0.42, -0.08);

    if (cercaBorde) {
      capaTexturaPergamino.stroke(88, 52, 24, random(25, 70));
    } else {
      capaTexturaPergamino.stroke(145, 106, 58, random(12, 32));
    }
    capaTexturaPergamino.strokeWeight(random(0.6, 1.5));
    capaTexturaPergamino.line(x, y, x + cos(angulo) * largo, y + sin(angulo) * largo);
  }
}

function inicializarIntegrantes5() {
  integrantes5 = [];
  for (let i = 0; i < 5; i++) {
    integrantes5.push({
      id: i + 1,
      x: 0,
      y: 0,
      inicioX: 0,
      inicioY: 0,
      metaX: 0,
      metaY: 0,
      w: 200,
      h: 280,
      ubicado: false
    });
  }
}

function intentarCargarAudio(rutas, indice, callbackExito) {
  if (indice >= rutas.length) return;
  let audioTest = new Audio(rutas[indice]);
  audioTest.loop = true;
  audioTest.volume = volumenGlobal;

  audioTest.addEventListener('canplaythrough', () => {
    callbackExito(audioTest);
  }, { once: true });

  audioTest.addEventListener('error', () => {
    intentarCargarAudio(rutas, indice + 1, callbackExito);
  }, { once: true });
}

function intentarCargarImagen(rutas, indice, callbackExito) {
  if (indice >= rutas.length) return;
  loadImage(
    rutas[indice],
    (img) => {
      if (img && img.width > 0) {
        callbackExito(img);
      } else {
        intentarCargarImagen(rutas, indice + 1, callbackExito);
      }
    },
    () => {
      intentarCargarImagen(rutas, indice + 1, callbackExito);
    }
  );
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  actualizarPosiciones();
}

function actualizarPosiciones() {
  // Control global de volumen (esquina superior derecha en todas las escenas)
  btnVolMas.x = width - 34;
  btnVolMas.y = 32;
  btnVolMenos.x = width - 134;
  btnVolMenos.y = 32;

  // Escena 1
  btnAncho = 220;
  btnAlto = 54;
  btnX = width / 2;
  btnY = height - 55;

  btnAudioAncho = 165;
  btnAudioAlto = 36;
  btnAudioX = width - 100;
  btnAudioY = 76;

  // Escena 2
  panelInfo2.w = min(width * 0.44, 520);
  panelInfo2.h = height * 0.68;
  panelInfo2.x = width * 0.66;
  panelInfo2.y = height * 0.54;

  btnShow.w = min(panelInfo2.w * 0.78, 320);
  btnShow.h = 54;
  btnShow.x = panelInfo2.x;
  btnShow.y = panelInfo2.y + panelInfo2.h * 0.34;

  // Escena 3: Alistar a Nacho
  nachoPos3.h = min(height * 0.78, 620);
  nachoPos3.w = nachoPos3.h * 0.62;
  nachoPos3.x = width * 0.30;
  nachoPos3.y = height * 0.54;

  let gridCentroX = width * 0.70;
  let gridCentroY = height * 0.53;
  let sepX = min(width * 0.145, 195);
  let sepY = min(height * 0.21, 185);
  let tamTarjeta = min(sepX * 1.48, sepY * 1.55, 225);

  let coordsPrendas = [
    { x: gridCentroX - sepX, y: gridCentroY - sepY * 0.85 }, // 0: Chaqueta
    { x: gridCentroX + sepX, y: gridCentroY - sepY * 0.85 }, // 1: Pantalón
    { x: gridCentroX - sepX, y: gridCentroY + sepY * 0.95 }, // 2: Máscara
    { x: gridCentroX + sepX, y: gridCentroY + sepY * 0.95 }  // 3: Guitarra
  ];

  for (let i = 0; i < prendas3.length; i++) {
    let pr = prendas3[i];
    pr.w = tamTarjeta;
    pr.h = tamTarjeta;
    pr.inicioX = coordsPrendas[i].x;
    pr.inicioY = coordsPrendas[i].y;
    if (prendaArrastrada3 !== i) {
      pr.x = pr.inicioX;
      pr.y = pr.inicioY;
    }
  }

  btnSiguiente3.x = width / 2;
  btnSiguiente3.y = height - 48;

  // Escena 4
  btnConfesar.w = 240;
  btnConfesar.h = 54;
  btnConfesar.x = width / 2;
  btnConfesar.y = height - 85;

  // Escena 5
  pergamino.w = min(width * 0.64, 650);
  pergamino.h = min(height * 0.68, 460);
  pergamino.x = width / 2;
  pergamino.y = height * 0.48;

  btnGuardar.w = 265;
  btnGuardar.h = 50;
  btnGuardar.x = pergamino.x;
  btnGuardar.y = pergamino.y + pergamino.h * 0.36;

  // Escena 6
  let panelAncho = min(width * 0.145, 175);
  let areaEscenarioW = width - panelAncho;
  let escenarioCentroX = panelAncho + areaEscenarioW * 0.5;
  let escenarioAncho = min(areaEscenarioW * 1.04, height * 1.32);

  let altoPersonaje = constrain(height * 0.41, 210, 365);
  let anchoPersonaje = altoPersonaje * 0.75;

  let puestosEscenario = [
    { rx: -0.36, ry: 0.11 },
    { rx: -0.18, ry: 0.09 },
    { rx:  0.00, ry: 0.07 },
    { rx:  0.18, ry: 0.10 },
    { rx:  0.36, ry: 0.10 }
  ];

  for (let i = 0; i < integrantes5.length; i++) {
    let p = integrantes5[i];
    p.w = anchoPersonaje;
    p.h = altoPersonaje;

    p.inicioX = panelAncho * 0.5;
    p.inicioY = map(i, 0, 4, height * 0.15, height * 0.86);

    p.metaX = escenarioCentroX + puestosEscenario[i].rx * escenarioAncho;
    p.metaY = height * 0.53 + puestosEscenario[i].ry * escenarioAncho;

    if (p.ubicado) {
      p.x = p.metaX;
      p.y = p.metaY;
    } else if (integranteArrastrado !== i) {
      p.x = p.inicioX;
      p.y = p.inicioY;
    }
  }

  btnSiguiente5.x = escenarioCentroX;
  btnSiguiente5.y = height - 45;

  // Escena 7: Cierre e Instagram
  paseBackstage7.w = min(width * 0.78, 820);
  paseBackstage7.h = min(height * 0.66, 470);
  paseBackstage7.x = width / 2;
  paseBackstage7.y = height * 0.48;

  btnInstagram7.w = min(paseBackstage7.w * 0.62, 400);
  btnInstagram7.h = 56;
  btnInstagram7.x = paseBackstage7.x + paseBackstage7.w * 0.13;
  btnInstagram7.y = paseBackstage7.y + paseBackstage7.h * 0.28;

  btnReiniciar7.w = 210;
  btnReiniciar7.h = 44;
  btnReiniciar7.x = width / 2;
  btnReiniciar7.y = height - 44;
}

function draw() {
  cursorSobreInteractivo = false;

  switch (escenaActual) {
    case 1: dibujarEscena1(); break;
    case 2: dibujarEscena2(); break;
    case 3: dibujarEscena3_AlistarNacho(); break;
    case 4: dibujarEscena4_TextoConfesion(); break;
    case 5: dibujarEscena5_Pergamino(); break;
    case 6: dibujarEscena6_EscenarioBanda(); break;
    case 7: dibujarEscena7_CierreInstagram(); break;
  }

  // Control global de volumen siempre visible encima de todas las escenas
  dibujarControlVolumenGlobal();

  dibujarCursorPersonalizado();
}

function dibujarControlVolumenGlobal() {
  push();
  let centroX = (btnVolMenos.x + btnVolMas.x) / 2;
  let centroY = btnVolMenos.y;

  // Cápsula contenedora
  fill(14, 8, 12, 225);
  stroke(165, 132, 82);
  strokeWeight(1.5);
  rect(centroX, centroY, 142, 42, 21);

  // Botón bajar volumen (-)
  let sobreMenos = mouseEnBoton(btnVolMenos.x, btnVolMenos.y, btnVolMenos.w, btnVolMenos.h);
  if (sobreMenos) {
    fill(145, 28, 36);
    stroke(235, 215, 175);
    cursorSobreInteractivo = true;
  } else {
    fill(45, 16, 22);
    stroke(140, 112, 72);
  }
  strokeWeight(1.2);
  ellipse(btnVolMenos.x, btnVolMenos.y, 28, 28);

  noStroke();
  fill(245, 235, 215);
  textFont(fuenteSecundaria);
  textSize(20);
  text("-", btnVolMenos.x, btnVolMenos.y - 1);

  // Porcentaje actual de volumen
  fill(235, 215, 175);
  textSize(15);
  let porcentaje = Math.round(volumenGlobal * 100);
  text(`Vol ${porcentaje}%`, centroX, centroY - 1);

  // Botón subir volumen (+)
  let sobreMas = mouseEnBoton(btnVolMas.x, btnVolMas.y, btnVolMas.w, btnVolMas.h);
  if (sobreMas) {
    fill(145, 28, 36);
    stroke(235, 215, 175);
    cursorSobreInteractivo = true;
  } else {
    fill(45, 16, 22);
    stroke(140, 112, 72);
  }
  strokeWeight(1.2);
  ellipse(btnVolMas.x, btnVolMas.y, 28, 28);

  noStroke();
  fill(245, 235, 215);
  textSize(20);
  text("+", btnVolMas.x, btnVolMas.y - 1);
  pop();
}

function cambiarVolumenGlobal(delta) {
  volumenGlobal = constrain(round((volumenGlobal + delta) * 100) / 100, 0, 1);
  aplicarVolumenATodasLasPistas();
}

function aplicarVolumenATodasLasPistas() {
  if (cancion) cancion.volume = volumenGlobal;
  if (cancionLamparas) cancionLamparas.volume = volumenGlobal;
  if (cancionToi) cancionToi.volume = volumenGlobal;
}

function dibujarCursorPersonalizado() {
  if (!imgCursor || imgCursor.width === 0) return;

  noCursor();

  if (mouseX <= 0 && mouseY <= 0) return;

  push();
  let tamBase = cursorSobreInteractivo ? 62 : 52;
  if (mouseIsPressed) tamBase *= 0.9;

  let wCursor = (imgCursor.width / imgCursor.height) * tamBase;
  let hCursor = tamBase;

  let centroX = mouseX + wCursor * 0.45;
  let centroY = mouseY - hCursor * 0.12;

  image(imgCursor, centroX, centroY, wCursor, hCursor);
  pop();
}

// ==========================================
// CONTROL CENTRAL DE CAMBIO DE ESCENA Y AUDIO
// ==========================================
function cambiarEscena(nuevaEscena) {
  escenaActual = nuevaEscena;

  // Al volver a Escena 1 (reinicio), se detienen lamparas y toi
  if (escenaActual === 1) {
    detenerMusicaLamparas();
    detenerMusicaToi();
  }

  if (escenaActual === 2) {
    telonAbierto = false;
    aperturaTelon = 0;
  }

  if (escenaActual === 3) {
    pasoVestuario3 = 0;
    prendaArrastrada3 = -1;
    mensajeOrden3 = "";
    timerMensajeOrden3 = 0;
    for (let pr of prendas3) {
      pr.puesta = false;
    }
    actualizarPosiciones();
  }

  // Escena 4 y Escena 5: detiene elviejogordo.mp3 y reproduce cancionpararomperlamparas.mp3
  if (escenaActual === 4) {
    detenerMusica();
    detenerMusicaToi();
    iniciarMusicaLamparas();
  }

  if (escenaActual === 5) {
    pergaminoVisible = false;
    escalaPergamino = 0;
    textoConfesionActual = "";
    detenerMusica();
    iniciarMusicaLamparas();
  }

  // Escena 6: detiene cancionpararomperlamparas.mp3 e inicia dinámica de toi.mp3
  if (escenaActual === 6) {
    detenerMusica();
    detenerMusicaLamparas();
    detenerMusicaToi();
    bandaCompleta5 = false;
    integranteArrastrado = -1;
    tiempoLimiteToi = 0;
    for (let p of integrantes5) {
      p.ubicado = false;
    }
    actualizarPosiciones();
  }

  // Escena 7: continúa sonando toi.mp3 en bucle sin interrupción
  if (escenaActual === 7) {
    detenerMusica();
    detenerMusicaLamparas();
    if (!cancionToi) {
      cancionToi = new Audio('toi.mp3');
      cancionToi.loop = true;
    }
    cancionToi.volume = volumenGlobal;
    tiempoLimiteToi = Infinity;
    if (cancionToi.paused) {
      cancionToi.play().catch((err) => {
        console.error("Error al continuar toi.mp3:", err);
      });
    }
  }
}

function detenerMusica() {
  if (cancion && musicaSonando) {
    cancion.pause();
    cancion.currentTime = 0;
    musicaSonando = false;
  }
}

function iniciarMusicaLamparas() {
  if (!cancionLamparas) {
    cancionLamparas = new Audio('cancionpararomperlamparas.mp3');
    cancionLamparas.loop = true;
  }
  cancionLamparas.volume = volumenGlobal;

  if (!lamparasSonando || cancionLamparas.paused) {
    cancionLamparas.play()
      .then(() => { lamparasSonando = true; })
      .catch((err) => { console.error("Error al reproducir cancionpararomperlamparas.mp3:", err); });
  }
}

function detenerMusicaLamparas() {
  if (cancionLamparas) {
    cancionLamparas.pause();
    cancionLamparas.currentTime = 0;
    lamparasSonando = false;
  }
}

function detenerMusicaToi() {
  if (cancionToi) {
    cancionToi.pause();
    cancionToi.currentTime = 0;
  }
}

function avanzarCancionToi(cantidadUbicados) {
  if (!cancionToi) {
    cancionToi = new Audio('toi.mp3');
    cancionToi.loop = true;
  }
  cancionToi.volume = volumenGlobal;

  let duracionPorIntegrante = 4.0;

  if (cantidadUbicados < 5) {
    tiempoLimiteToi = cantidadUbicados * duracionPorIntegrante;
    if (cancionToi.currentTime >= tiempoLimiteToi) {
      tiempoLimiteToi = cancionToi.currentTime + duracionPorIntegrante;
    }
  } else {
    bandaCompleta5 = true;
    tiempoLimiteToi = Infinity;
  }

  cancionToi.play().catch((err) => {
    console.error("Error al reproducir toi.mp3:", err);
  });
}

// ==========================================
// ESCENA 1: INTRODUCCIÓN
// ==========================================
function dibujarEscena1() {
  background(8, 6, 10);
  noStroke();
  for (let r = max(width, height) * 0.7; r > 0; r -= 30) {
    fill(38, 10, 15, 14);
    ellipse(width / 2, height * 0.42, r * 1.3, r);
  }

  let altoImg = height * 0.48;
  let posYImg = height * 0.34;
  let posYTitulo = height - 135;

  if (imgEscena1 && imgEscena1.width > 0) {
    let anchoImg = (imgEscena1.width / imgEscena1.height) * altoImg;
    image(imgEscena1, width / 2, posYImg, anchoImg, altoImg);
  }

  textFont(fuentePrincipal);
  let tamTitulo = constrain(width * 0.065, 44, 72);
  textSize(tamTitulo);
  fill(0);
  text("Nacho y sus aguacates", width / 2 + 3, posYTitulo + 3);
  fill(235, 215, 175);
  text("Nacho y sus aguacates", width / 2, posYTitulo);

  let sobreBoton = mouseEnBoton(btnX, btnY, btnAncho, btnAlto);
  if (sobreBoton) {
    fill(170, 35, 35);
    stroke(235, 215, 175);
    cursorSobreInteractivo = true;
  } else {
    fill(95, 20, 25);
    stroke(150, 130, 100);
  }

  strokeWeight(2);
  rect(btnX, btnY, btnAncho, btnAlto, 12);

  noStroke();
  fill(245, 240, 230);
  textFont(fuenteSecundaria);
  textSize(28);
  text("EMPEZAR", btnX, btnY - 2);

  dibujarBotonAudio();
}

function dibujarBotonAudio() {
  let sobreAudio = mouseEnBoton(btnAudioX, btnAudioY, btnAudioAncho, btnAudioAlto);
  if (sobreAudio) {
    fill(60, 20, 25);
    stroke(235, 215, 175);
    cursorSobreInteractivo = true;
  } else {
    fill(22, 16, 20);
    stroke(120, 100, 80);
  }

  strokeWeight(1.5);
  rect(btnAudioX, btnAudioY, btnAudioAncho, btnAudioAlto, 20);

  noStroke();
  fill(235, 215, 175);
  textFont(fuenteSecundaria);
  textSize(15);
  text(musicaSonando ? "Sonando" : "Activar música", btnAudioX, btnAudioY - 1);
}

function alternarMusica() {
  if (!cancion) {
    cancion = new Audio('elviejogordo.mp3');
    cancion.loop = true;
  }
  cancion.volume = volumenGlobal;

  if (!musicaSonando) {
    cancion.play()
      .then(() => { musicaSonando = true; })
      .catch((err) => { console.error("Error al reproducir:", err); });
  } else {
    cancion.pause();
    musicaSonando = false;
  }
}

// ==========================================
// ESCENA 2: TELÓN ILUSTRADO PANTALLA COMPLETA -> REVELA IMAGEN Y TEXTO
// ==========================================
function dibujarEscena2() {
  background(12, 4, 8);

  noStroke();
  for (let r = max(width, height) * 0.95; r > 0; r -= 35) {
    fill(58, 10, 24, 14);
    ellipse(width * 0.5, height * 0.52, r * 1.4, r);
  }

  let posXImg = width * 0.28;
  let posYImg = height * 0.55;
  let altoImg = height * 0.80;

  if (imgEscena2 && imgEscena2.width > 0) {
    let anchoImg = (imgEscena2.width / imgEscena2.height) * altoImg;
    image(imgEscena2, posXImg, posYImg, anchoImg, altoImg);
  }

  let px = panelInfo2.x;
  let py = panelInfo2.y;
  let pw = panelInfo2.w;
  let ph = panelInfo2.h;

  fill(16, 5, 10, 225);
  stroke(195, 155, 95);
  strokeWeight(2.5);
  rect(px, py, pw, ph, 14);

  noFill();
  stroke(130, 30, 45, 180);
  strokeWeight(1.5);
  rect(px + 3, py - 2, pw - 10, ph - 10, 12);

  noStroke();
  textFont(fuentePrincipal);
  fill(235, 215, 175);
  textSize(constrain(pw * 0.088, 32, 48));
  text("La Banda", px, py - ph * 0.32);

  textFont(fuenteSecundaria);
  fill(220, 205, 190);
  textSize(constrain(pw * 0.042, 18, 24));
  text(
    "[ Descripción de la banda próximamente ]\n\nAquí irá la historia y esencia de\nNacho y sus aguacates.",
    px,
    py - ph * 0.04,
    pw * 0.80,
    ph * 0.45
  );

  let sobreBtnShow = telonAbierto && aperturaTelon > 0.8 && mouseEnBoton(btnShow.x, btnShow.y, btnShow.w, btnShow.h);
  if (sobreBtnShow) {
    fill(175, 38, 38);
    stroke(235, 215, 175);
    cursorSobreInteractivo = true;
  } else {
    fill(90, 16, 26);
    stroke(185, 150, 85);
  }
  strokeWeight(2);
  rect(btnShow.x, btnShow.y, btnShow.w, btnShow.h, 12);

  noStroke();
  fill(245, 240, 230);
  textFont(fuenteSecundaria);
  textSize(constrain(btnShow.w * 0.095, 20, 28));
  text("Que comience el show", btnShow.x, btnShow.y - 2);

  if (telonAbierto && aperturaTelon < 1) {
    aperturaTelon = lerp(aperturaTelon, 1, 0.045);
    if (aperturaTelon > 0.995) aperturaTelon = 1;
  }

  dibujarTelonPantallaCompletaIlustrado(aperturaTelon);

  if (!telonAbierto) {
    cursorSobreInteractivo = true;
  }
}

function dibujarTelonPantallaCompletaIlustrado(apertura) {
  push();
  rectMode(CORNER);

  let anchoHoja = lerp(width * 0.5 + 4, width * 0.085, apertura);

  dibujarCortinaIlustrada(0, 0, anchoHoja, height, true, apertura);
  dibujarCortinaIlustrada(width - anchoHoja, 0, anchoHoja, height, false, apertura);

  dibujarBambalinaIlustrada();

  if (!telonAbierto && apertura < 0.08) {
    rectMode(CENTER);
    let pulso = sin(frameCount * 0.05) * 4;

    fill(10, 3, 7, 230);
    stroke(215, 175, 110);
    strokeWeight(2.5);
    rect(width / 2, height / 2, 355 + pulso, 64, 16);

    noFill();
    stroke(165, 45, 65, 190);
    strokeWeight(1.5);
    rect(width / 2 + 2, height / 2 - 2, 347 + pulso, 56, 14);

    noStroke();
    fill(242, 226, 192);
    textFont(fuenteSecundaria);
    textSize(26);
    text("Haz clic para abrir el telón", width / 2, height / 2 - 2);
  }

  pop();
}

function dibujarCortinaIlustrada(x, y, w, h, esIzquierda, apertura) {
  push();
  noStroke();
  fill(28, 5, 12);
  rect(x, y, w, h);

  let numPliegues = 7;
  let anchoPliegue = w / numPliegues;

  for (let i = 0; i < numPliegues; i++) {
    let px = x + i * anchoPliegue;
    let onda = sin(i * 1.3 + apertura * 2.5) * 6;

    fill(14, 2, 6, 195);
    beginShape();
    vertex(px, y);
    vertex(px + anchoPliegue * 0.48, y);
    vertex(px + anchoPliegue * 0.44 + onda, y + h);
    vertex(px - onda, y + h);
    endShape(CLOSE);

    fill(128, 18, 42, 145);
    beginShape();
    vertex(px + anchoPliegue * 0.46, y);
    vertex(px + anchoPliegue * 0.82, y);
    vertex(px + anchoPliegue * 0.78 + onda, y + h);
    vertex(px + anchoPliegue * 0.42 + onda, y + h);
    endShape(CLOSE);

    fill(185, 38, 68, 70);
    rect(px + anchoPliegue * 0.56, y, anchoPliegue * 0.14, h);
  }

  if (capaTexturaTelon) {
    imageMode(CORNER);
    tint(255, 225);
    image(capaTexturaTelon, x, y, w, h);
    noTint();
    imageMode(CENTER);
  }

  let bordeX = esIzquierda ? x + w : x;
  stroke(8, 2, 4);
  strokeWeight(5);
  noFill();
  beginShape();
  for (let py = 0; py <= h; py += 35) {
    let jitter = sin(py * 0.04 + (esIzquierda ? 0 : 2)) * 3.5;
    vertex(bordeX + jitter, py);
  }
  endShape();

  stroke(195, 150, 88, 210);
  strokeWeight(2);
  beginShape();
  for (let py = 0; py <= h; py += 35) {
    let jitter = sin(py * 0.04 + (esIzquierda ? 0 : 2)) * 3.5;
    vertex(bordeX + jitter + (esIzquierda ? -3 : 3), py);
  }
  endShape();

  pop();
}

function dibujarBambalinaIlustrada() {
  push();
  let numOndas = 10;
  let anchoOnda = width / numOndas;
  let altoOnda = constrain(height * 0.11, 55, 85);

  for (let i = 0; i < numOndas; i++) {
    let cx = i * anchoOnda + anchoOnda / 2;

    noStroke();
    fill(10, 2, 5);
    arc(cx, 0, anchoOnda + 10, altoOnda * 2.08, 0, PI);

    fill(98, 14, 32);
    arc(cx, 0, anchoOnda + 4, altoOnda * 1.95, 0, PI);

    fill(145, 24, 48, 150);
    arc(cx, 0, anchoOnda * 0.72, altoOnda * 1.55, 0, PI);

    noFill();
    stroke(8, 2, 4);
    strokeWeight(3);
    arc(cx, 0, anchoOnda + 6, altoOnda * 2, 0.08, PI - 0.08);

    stroke(195, 150, 88, 190);
    strokeWeight(1.5);
    arc(cx, -3, anchoOnda - 2, altoOnda * 1.85, 0.15, PI - 0.15);
  }
  pop();
}

// ==========================================
// ESCENA 3: ALISTAR A NACHO PARA EL SHOW (.png)
// ==========================================
function dibujarEscena3_AlistarNacho() {
  background(9, 5, 12);

  noStroke();
  for (let r = max(width, height) * 0.75; r > 0; r -= 32) {
    fill(54, 14, 32, 13);
    ellipse(nachoPos3.x, nachoPos3.y, r * 1.1, r * 1.25);
  }

  textFont(fuentePrincipal);
  fill(235, 215, 175);
  textSize(constrain(width * 0.036, 28, 44));
  text("Alista a Nacho para el show", width / 2, 38);

  let nombresPasos = [
    "1. Ponle la chaqueta a Nacho",
    "2. Ahora ponle el pantalón",
    "3. Colócale la máscara",
    "4. Por último, dale su guitarra",
    "Nacho está listo para salir a escena"
  ];

  textFont(fuenteSecundaria);
  fill(pasoVestuario3 === 4 ? color(245, 210, 120) : color(205, 185, 155));
  textSize(21);
  text(nombresPasos[pasoVestuario3], width / 2, 74);

  if (prendaArrastrada3 !== -1) {
    let cerca = dist(
      prendas3[prendaArrastrada3].x,
      prendas3[prendaArrastrada3].y,
      nachoPos3.x,
      nachoPos3.y
    ) < 175;
    noFill();
    stroke(cerca ? color(245, 210, 110, 210) : color(185, 150, 95, 75));
    strokeWeight(cerca ? 2.5 : 1.5);
    ellipse(nachoPos3.x, nachoPos3.y, nachoPos3.w * 0.92, nachoPos3.h * 0.94);
  }

  let imgNachoActual = imgsNachoEstados[pasoVestuario3];
  if (imgNachoActual && imgNachoActual.width > 0) {
    let anchoNacho = (imgNachoActual.width / imgNachoActual.height) * nachoPos3.h;
    image(imgNachoActual, nachoPos3.x, nachoPos3.y, anchoNacho, nachoPos3.h);
  } else {
    fill(35, 25, 42);
    stroke(140, 110, 75);
    rect(nachoPos3.x, nachoPos3.y, nachoPos3.w * 0.65, nachoPos3.h * 0.9, 16);
  }

  for (let i = 0; i < prendas3.length; i++) {
    if (i === prendaArrastrada3) continue;
    if (dibujarTarjetaPrenda3(i)) cursorSobreInteractivo = true;
  }

  if (prendaArrastrada3 !== -1) {
    dibujarTarjetaPrenda3(prendaArrastrada3);
    cursorSobreInteractivo = true;
  }

  if (timerMensajeOrden3 > 0) {
    timerMensajeOrden3--;
    fill(20, 6, 10, 230);
    stroke(215, 165, 95);
    strokeWeight(1.5);
    rect(width / 2, height - 48, 430, 44, 14);

    noStroke();
    fill(245, 215, 165);
    textFont(fuenteSecundaria);
    textSize(20);
    text(mensajeOrden3, width / 2, height - 49);
  }

  if (pasoVestuario3 === 4) {
    let sobreBtn = mouseEnBoton(btnSiguiente3.x, btnSiguiente3.y, btnSiguiente3.w, btnSiguiente3.h);
    if (sobreBtn) {
      fill(175, 38, 38);
      stroke(235, 215, 175);
      cursorSobreInteractivo = true;
    } else {
      fill(95, 20, 28);
      stroke(205, 170, 95);
    }
    strokeWeight(2);
    rect(btnSiguiente3.x, btnSiguiente3.y, btnSiguiente3.w, btnSiguiente3.h, 12);

    noStroke();
    fill(245, 240, 230);
    textFont(fuenteSecundaria);
    textSize(27);
    text("CONTINUAR", btnSiguiente3.x, btnSiguiente3.y - 2);
  }
}

function dibujarTarjetaPrenda3(indice) {
  let pr = prendas3[indice];
  let esLaSiguiente = (indice === pasoVestuario3);
  let estaSobre = !pr.puesta && mouseEnBoton(pr.x, pr.y, pr.w, pr.h);

  push();
  if (pr.puesta) {
    fill(14, 10, 16, 150);
    stroke(85, 70, 55, 120);
  } else if (esLaSiguiente) {
    fill(26, 16, 28, 225);
    stroke(estaSobre ? color(245, 220, 140) : color(205, 165, 95));
  } else {
    fill(18, 12, 20, 200);
    stroke(105, 82, 62, 170);
  }
  strokeWeight(esLaSiguiente ? 2.2 : 1.5);
  rect(pr.inicioX, pr.inicioY, pr.w, pr.h, 14);

  noStroke();
  textFont(fuenteSecundaria);
  fill(pr.puesta ? color(135, 120, 105) : color(235, 215, 175));
  textSize(19);
  text(pr.puesta ? `${pr.nombre} ✓` : pr.nombre, pr.inicioX, pr.inicioY + pr.h * 0.41);

  if (pr.img && pr.img.width > 0) {
    let escalaHover = (estaSobre || prendaArrastrada3 === indice) ? 1.12 : 1.0;
    let maxTam = pr.h * 0.68 * escalaHover;
    let escalaImg = min(maxTam / pr.img.width, maxTam / pr.img.height);
    let wImg = pr.img.width * escalaImg;
    let hImg = pr.img.height * escalaImg;

    if (pr.puesta) {
      tint(255, 65);
    }
    let posYPrenda = (prendaArrastrada3 === indice) ? pr.y : pr.y - pr.h * 0.06;
    image(pr.img, pr.x, posYPrenda, wImg, hImg);
    noTint();
  }
  pop();

  return estaSobre;
}

// ==========================================
// ESCENA 4: TEXTO GIGANTE DE CONFESIÓN (cancionpararomperlamparas.mp3)
// ==========================================
function dibujarEscena4_TextoConfesion() {
  background(10, 5, 8);
  noStroke();
  for (let r = max(width, height) * 0.85; r > 0; r -= 35) {
    fill(48, 8, 16, 12);
    ellipse(width / 2, height * 0.46, r * 1.4, r);
  }

  textFont(fuentePrincipal);
  let tamGigante = constrain(width * 0.095, 56, 125);
  textSize(tamGigante);
  textLeading(tamGigante * 1.08);

  let textoConfesion = "Haz tu confesión\nanónima";
  let posYTexto = height * 0.43;

  fill(0);
  text(textoConfesion, width / 2 + 5, posYTexto + 5, width * 0.88, height * 0.65);

  let brillo = map(sin(frameCount * 0.04), -1, 1, 220, 250);
  fill(brillo, brillo - 20, brillo - 55);
  text(textoConfesion, width / 2, posYTexto, width * 0.88, height * 0.65);

  let sobreBtn = mouseEnBoton(btnConfesar.x, btnConfesar.y, btnConfesar.w, btnConfesar.h);
  if (sobreBtn) {
    fill(170, 35, 35);
    stroke(235, 215, 175);
    cursorSobreInteractivo = true;
  } else {
    fill(90, 18, 25);
    stroke(165, 140, 100);
  }

  strokeWeight(2);
  rect(btnConfesar.x, btnConfesar.y, btnConfesar.w, btnConfesar.h, 12);

  noStroke();
  fill(245, 240, 230);
  textFont(fuenteSecundaria);
  textSize(28);
  text("CONTINUAR", btnConfesar.x, btnConfesar.y - 2);
}

// ==========================================
// ESCENA 5: FONDO DE CARTAS + PERGAMINO ILUSTRADO
// ==========================================
function dibujarEscena5_Pergamino() {
  background(8, 6, 10);

  if (imgEscena4 && imgEscena4.width > 0) {
    let escalaImg = min(width / imgEscena4.width, height / imgEscena4.height);
    let wImg = imgEscena4.width * escalaImg;
    let hImg = imgEscena4.height * escalaImg;
    image(imgEscena4, width / 2, height / 2, wImg, hImg);
  }

  if (!pergaminoVisible) {
    cursorSobreInteractivo = true;

    let alfa = map(sin(frameCount * 0.05), -1, 1, 180, 245);
    fill(12, 8, 10, 220);
    stroke(215, 180, 110, alfa);
    strokeWeight(2);
    rect(width / 2, height - 58, 430, 52, 25);

    noStroke();
    fill(240, 225, 190, alfa);
    textFont(fuenteSecundaria);
    textSize(21);
    text("Haz clic en la pantalla para abrir el pergamino", width / 2, height - 59);
    return;
  }

  fill(0, 0, 0, 155 * escalaPergamino);
  noStroke();
  rect(width / 2, height / 2, width, height);

  if (escalaPergamino < 1) {
    escalaPergamino = lerp(escalaPergamino, 1, 0.1);
    if (escalaPergamino > 0.99) escalaPergamino = 1;
  }

  dibujarPergaminoIlustrado(pergamino.x, pergamino.y, pergamino.w, pergamino.h, escalaPergamino);
}

function dibujarPergaminoIlustrado(px, py, pw, ph, escala) {
  push();
  translate(px, py);
  scale(escala);

  noStroke();
  fill(6, 3, 5, 185);
  beginShape();
  vertex(-pw / 2 + 12, -ph / 2 + 14);
  vertex(pw / 2 + 14, -ph / 2 + 10);
  vertex(pw / 2 + 10, ph / 2 + 16);
  vertex(-pw / 2 + 14, ph / 2 + 14);
  endShape(CLOSE);

  fill(228, 202, 154);
  noStroke();
  dibujarContornoIrregularPergamino(pw, ph, 0);

  fill(198, 164, 112, 130);
  dibujarContornoIrregularPergamino(pw - 18, ph - 16, 1.5);

  fill(238, 216, 172, 210);
  dibujarContornoIrregularPergamino(pw - 44, ph - 40, 3.0);

  if (capaTexturaPergamino) {
    push();
    tint(255, 220);
    image(capaTexturaPergamino, 0, 0, pw - 10, ph - 10);
    pop();
  }

  noFill();
  stroke(26, 14, 8);
  strokeWeight(3.5);
  dibujarContornoIrregularPergamino(pw, ph, 0);

  stroke(92, 54, 26, 190);
  strokeWeight(1.5);
  dibujarContornoIrregularPergamino(pw - 12, ph - 12, 2.2);

  stroke(110, 74, 38, 85);
  strokeWeight(1.2);
  let inicioLineas = -ph * 0.21;
  let finLineas = ph * 0.16;
  let idxLinea = 0;
  for (let y = inicioLineas; y <= finLineas; y += 30) {
    let xIzq = -pw * 0.37 + sin(idxLinea * 1.7) * 3;
    let xDer = pw * 0.37 + cos(idxLinea * 2.1) * 3;
    let yMid = y + sin(idxLinea * 3.1) * 1.2;
    noFill();
    beginShape();
    vertex(xIzq, y);
    vertex(0, yMid);
    vertex(xDer, y + cos(idxLinea) * 1.2);
    endShape();
    idxLinea++;
  }

  dibujarRolloPergaminoIlustrado(0, -ph / 2, pw + 42);
  dibujarRolloPergaminoIlustrado(0, ph / 2, pw + 42);

  noStroke();
  textFont(fuentePrincipal);
  fill(56, 26, 12);
  textSize(constrain(pw * 0.064, 28, 40));
  text("Tu Confesión Anónima", 0, -ph * 0.355);

  textFont(fuenteSecundaria);
  textSize(22);
  textLeading(30);

  let cursorParpadeo = (frameCount % 50 < 28) ? "|" : "";

  if (textoConfesionActual.length === 0) {
    fill(120, 84, 46, 195);
    text(
      "Empieza a escribir en tu teclado...\n" + cursorParpadeo,
      0,
      -ph * 0.03,
      pw * 0.72,
      ph * 0.44
    );
  } else {
    fill(36, 18, 8);
    text(
      textoConfesionActual + cursorParpadeo,
      0,
      -ph * 0.03,
      pw * 0.72,
      ph * 0.44
    );
  }

  let sobreBtnGuardar = mouseEnBoton(btnGuardar.x, btnGuardar.y, btnGuardar.w, btnGuardar.h);
  if (sobreBtnGuardar) {
    fill(150, 26, 32);
    stroke(28, 12, 8);
    cursorSobreInteractivo = true;
  } else {
    fill(96, 18, 24);
    stroke(34, 16, 10);
  }

  strokeWeight(2.5);
  rect(0, ph * 0.36, btnGuardar.w, btnGuardar.h, 10);

  noFill();
  stroke(215, 175, 110, 170);
  strokeWeight(1.2);
  rect(1, ph * 0.36 - 1, btnGuardar.w - 8, btnGuardar.h - 8, 8);

  noStroke();
  fill(245, 232, 205);
  textFont(fuenteSecundaria);
  textSize(24);
  text("GUARDAR CONFESIÓN", 0, ph * 0.36 - 2);

  pop();
}

function dibujarContornoIrregularPergamino(w, h, semilla) {
  let hw = w / 2;
  let hh = h / 2;
  let pasos = 14;

  beginShape();
  for (let i = 0; i <= pasos; i++) {
    let t = i / pasos;
    let x = lerp(-hw, hw, t);
    let y = -hh + sin(t * PI * 3 + semilla) * 2.5;
    vertex(x, y);
  }
  for (let i = 1; i <= pasos; i++) {
    let t = i / pasos;
    let x = hw + sin(t * PI * 4 + semilla * 1.4) * 3.5 - sin(t * PI) * 4;
    let y = lerp(-hh, hh, t);
    vertex(x, y);
  }
  for (let i = pasos - 1; i >= 0; i--) {
    let t = i / pasos;
    let x = lerp(-hw, hw, t);
    let y = hh + cos(t * PI * 3 + semilla) * 2.5;
    vertex(x, y);
  }
  for (let i = pasos - 1; i >= 1; i--) {
    let t = i / pasos;
    let x = -hw + cos(t * PI * 4 + semilla * 1.7) * 3.5 + sin(t * PI) * 4;
    let y = lerp(-hh, hh, t);
    vertex(x, y);
  }
  endShape(CLOSE);
}

function dibujarRolloPergaminoIlustrado(rx, ry, anchoRollo) {
  push();
  fill(214, 184, 130);
  stroke(26, 14, 8);
  strokeWeight(2.5);
  rect(rx, ry, anchoRollo, 26, 12);

  noStroke();
  fill(158, 122, 74, 165);
  rect(rx, ry + 5, anchoRollo - 8, 9, 6);

  stroke(75, 44, 20, 120);
  strokeWeight(1);
  for (let sx = -anchoRollo / 2 + 14; sx < anchoRollo / 2 - 14; sx += 16) {
    line(rx + sx, ry + 2, rx + sx - 5, ry + 10);
  }

  fill(74, 38, 18);
  stroke(22, 10, 5);
  strokeWeight(2.2);
  rect(rx - anchoRollo / 2 - 9, ry, 18, 34, 5);
  rect(rx + anchoRollo / 2 + 9, ry, 18, 34, 5);

  noFill();
  stroke(195, 155, 95, 180);
  strokeWeight(1.4);
  arc(rx - anchoRollo / 2 - 9, ry, 9, 14, 0, PI + HALF_PI);
  arc(rx + anchoRollo / 2 + 9, ry, 9, 14, HALF_PI, TWO_PI);
  pop();
}

// ==========================================
// ESCENA 6: ESCENARIO GIGANTE + PERSONAJES GRANDES + AUDIO PROGRESIVO 'toi.mp3'
// ==========================================
function dibujarEscena6_EscenarioBanda() {
  background(5, 3, 8);

  if (cancionToi && !bandaCompleta5 && !cancionToi.paused) {
    if (cancionToi.currentTime >= tiempoLimiteToi) {
      cancionToi.pause();
    }
  }

  let panelAncho = min(width * 0.145, 175);
  let areaEscenarioW = width - panelAncho;
  let escenarioCentroX = panelAncho + areaEscenarioW * 0.5;

  if (imgEscenario5 && imgEscenario5.width > 0) {
    let escalaEsc = max(areaEscenarioW / imgEscenario5.width, height / imgEscenario5.height);
    escalaEsc = min(escalaEsc, min((areaEscenarioW * 1.15) / imgEscenario5.width, (height * 1.08) / imgEscenario5.height));
    let wEsc = imgEscenario5.width * escalaEsc;
    let hEsc = imgEscenario5.height * escalaEsc;
    image(imgEscenario5, escenarioCentroX, height * 0.5, wEsc, hEsc);
  }

  fill(14, 10, 18, 240);
  stroke(130, 100, 65);
  strokeWeight(2);
  rect(panelAncho / 2, height / 2, panelAncho - 8, height - 12, 14);

  noStroke();
  textFont(fuentePrincipal);
  fill(235, 215, 175);
  textSize(22);
  text("La Banda", panelAncho / 2, 26);

  for (let i = 0; i < integrantes5.length; i++) {
    let p = integrantes5[i];
    let imgP = imgsPersonas5[i];

    if (!p.ubicado) {
      let cerca = dist(p.x, p.y, p.metaX, p.metaY) < 115;
      noFill();
      stroke(cerca ? color(245, 210, 110, 220) : color(220, 190, 140, 75));
      strokeWeight(cerca ? 2.5 : 1.5);
      ellipse(p.metaX, p.metaY + p.h * 0.44, p.w * 0.85, 28);
    }

    if (imgP && imgP.width > 0) {
      push();
      tint(0, 0, 0, 235);
      let anchoProporcional = (imgP.width / imgP.height) * p.h;
      image(imgP, p.metaX, p.metaY, anchoProporcional, p.h);
      pop();
    } else {
      fill(0, 0, 0, 220);
      noStroke();
      ellipse(p.metaX, p.metaY - p.h * 0.25, p.w * 0.35, p.w * 0.35);
      rect(p.metaX, p.metaY + p.h * 0.1, p.w * 0.5, p.h * 0.5, 16);
    }
  }

  for (let i = 0; i < integrantes5.length; i++) {
    if (i === integranteArrastrado) continue;
    if (dibujarPersonajeArrastrable(i)) cursorSobreInteractivo = true;
  }

  if (integranteArrastrado !== -1) {
    dibujarPersonajeArrastrable(integranteArrastrado);
    cursorSobreInteractivo = true;
  }

  if (!bandaCompleta5) {
    let ubicadosCount = integrantes5.filter(p => p.ubicado).length;
    fill(12, 8, 14, 215);
    stroke(185, 150, 85);
    strokeWeight(1.5);
    rect(escenarioCentroX, 34, 480, 42, 20);

    noStroke();
    fill(235, 215, 175);
    textFont(fuenteSecundaria);
    textSize(19);
    let prefix = (cancionToi && !cancionToi.paused) ? "♪ " : "";
    text(`${prefix}Arrastra a cada integrante a su silueta (${ubicadosCount}/5)`, escenarioCentroX, 33);
  } else {
    let sobreBtnSig = mouseEnBoton(btnSiguiente5.x, btnSiguiente5.y, btnSiguiente5.w, btnSiguiente5.h);
    if (sobreBtnSig) {
      fill(175, 38, 38);
      stroke(235, 215, 175);
      cursorSobreInteractivo = true;
    } else {
      fill(95, 20, 28);
      stroke(205, 170, 95);
    }
    strokeWeight(2);
    rect(btnSiguiente5.x, btnSiguiente5.y, btnSiguiente5.w, btnSiguiente5.h, 12);

    noStroke();
    fill(245, 240, 230);
    textFont(fuenteSecundaria);
    textSize(26);
    text("Finalizar Show", btnSiguiente5.x, btnSiguiente5.y - 2);
  }
}

function dibujarPersonajeArrastrable(indice) {
  let p = integrantes5[indice];
  let imgP = imgsPersonas5[indice];
  let hitboxW = p.ubicado ? p.w : min(p.w * 0.72, 145);
  let hitboxH = p.ubicado ? p.h : min(p.h * 0.56, 150);
  let estaSobre = !p.ubicado && mouseEnBoton(p.x, p.y, hitboxW, hitboxH);

  push();
  if (!p.ubicado && integranteArrastrado !== indice) {
    fill(24, 18, 30, 200);
    stroke(estaSobre ? color(235, 215, 175) : color(95, 75, 55));
    strokeWeight(estaSobre ? 2 : 1);
    rect(p.inicioX, p.inicioY, hitboxW * 0.92, hitboxH * 0.92, 10);
  }

  let escalaHover = (estaSobre || integranteArrastrado === indice) ? 1.08 : 1.0;
  let altoPanel = min(p.h * 0.50, height * 0.145);
  let altoDibujo = (p.ubicado || integranteArrastrado === indice) ? p.h : altoPanel * escalaHover;

  if (imgP && imgP.width > 0) {
    let anchoDibujo = (imgP.width / imgP.height) * altoDibujo;
    image(imgP, p.x, p.y, anchoDibujo, altoDibujo);
  } else {
    fill(140, 40, 50);
    noStroke();
    rect(p.x, p.y, p.w * 0.6, altoDibujo * 0.8, 10);
    fill(255);
    textFont(fuenteSecundaria);
    textSize(16);
    text("Persona " + p.id, p.x, p.y);
  }
  pop();

  return estaSobre;
}

// ==========================================
// ESCENA 7: PASE DE BACKSTAGE E INSTAGRAM OFICIAL (con toi.mp3 sonando)
// ==========================================
function dibujarEscena7_CierreInstagram() {
  background(9, 5, 10);

  // Halo atmosférico de cierre
  noStroke();
  for (let r = max(width, height) * 0.85; r > 0; r -= 32) {
    fill(52, 10, 22, 14);
    ellipse(width / 2, height * 0.46, r * 1.35, r);
  }

  let px = paseBackstage7.x;
  let py = paseBackstage7.y;
  let pw = paseBackstage7.w;
  let ph = paseBackstage7.h;

  push();
  translate(px, py);

  // Sombra proyectada del pase ilustrado
  noStroke();
  fill(4, 2, 4, 200);
  dibujarContornoIrregularPergamino(pw + 14, ph + 14, 0.5);

  // Base oscura tipo cartulina/pase artesanal
  fill(22, 12, 16);
  dibujarContornoIrregularPergamino(pw, ph, 0);

  // Textura ilustrada sutil encima
  if (capaTexturaPergamino) {
    push();
    tint(180, 120, 95, 55);
    image(capaTexturaPergamino, 0, 0, pw - 12, ph - 12);
    pop();
  }

  // Doble borde entintado dorado y carmesí
  noFill();
  stroke(205, 165, 95);
  strokeWeight(3);
  dibujarContornoIrregularPergamino(pw, ph, 0);

  stroke(145, 28, 46, 200);
  strokeWeight(1.5);
  dibujarContornoIrregularPergamino(pw - 14, ph - 14, 2.2);

  // Muescas laterales estilo ticket de concierto
  fill(9, 5, 10);
  stroke(205, 165, 95);
  strokeWeight(2);
  arc(-pw / 2, 0, 28, 28, -HALF_PI, HALF_PI);
  arc(pw / 2, 0, 28, 28, HALF_PI, PI + HALF_PI);

  // Línea punteada divisoria del talón izquierdo
  let xDivisor = -pw * 0.22;
  stroke(205, 165, 95, 110);
  strokeWeight(1.5);
  for (let ly = -ph * 0.42; ly < ph * 0.42; ly += 14) {
    line(xDivisor, ly, xDivisor, ly + 7);
  }

  // Ilustración de Nacho completo en el lado izquierdo del pase
  let imgCierre = imgsNachoEstados[4] || imgEscena1;
  if (imgCierre && imgCierre.width > 0) {
    let altoImg = ph * 0.78;
    let anchoImg = (imgCierre.width / imgCierre.height) * altoImg;
    image(imgCierre, -pw * 0.35, ph * 0.02, anchoImg, altoImg);
  }

  // Contenido lado derecho: Título principal con CloisterBlack.ttf
  let centroDerX = pw * 0.13;
  noStroke();
  textFont(fuentePrincipal);
  fill(238, 218, 178);
  textSize(constrain(pw * 0.054, 28, 42));
  text("Nacho y sus aguacates", centroDerX, -ph * 0.31);

  // Pequeña descripción de invitación a seguirlos con Agincourt.otf
  textFont(fuenteSecundaria);
  fill(225, 208, 182);
  textSize(constrain(pw * 0.025, 16, 21));
  textLeading(constrain(pw * 0.034, 22, 28));
  text(
    "La noche apenas comienza y el aquelarre sigue vivo.\n" +
    "Entérate de próximos toques, lanzamientos y secretos detrás del escenario.\n" +
    "¡Síguenos en Instagram y sé parte de esta historia!",
    centroDerX,
    -ph * 0.04,
    pw * 0.62,
    ph * 0.38
  );

  pop();

  // Botón interactivo de Instagram con Agincourt.otf
  let sobreBtnIg = mouseEnBoton(btnInstagram7.x, btnInstagram7.y, btnInstagram7.w, btnInstagram7.h);
  if (sobreBtnIg) {
    fill(178, 36, 46);
    stroke(245, 225, 180);
    cursorSobreInteractivo = true;
  } else {
    fill(105, 18, 30);
    stroke(205, 165, 95);
  }
  strokeWeight(2.2);
  rect(btnInstagram7.x, btnInstagram7.y, btnInstagram7.w, btnInstagram7.h, 12);

  noFill();
  stroke(235, 200, 130, 140);
  strokeWeight(1);
  rect(btnInstagram7.x + 1, btnInstagram7.y - 1, btnInstagram7.w - 8, btnInstagram7.h - 8, 10);

  noStroke();
  fill(248, 240, 225);
  textFont(fuenteSecundaria);
  textSize(constrain(btnInstagram7.w * 0.060, 18, 24));
  text("Seguir @nacho_y_sus_aguacates", btnInstagram7.x, btnInstagram7.y - 2);

  // Botón inferior para reiniciar y volver a la Escena 1 (donde se detiene toi.mp3)
  let sobreReiniciar = mouseEnBoton(btnReiniciar7.x, btnReiniciar7.y, btnReiniciar7.w, btnReiniciar7.h);
  if (sobreReiniciar) {
    fill(45, 22, 28);
    stroke(225, 195, 140);
    cursorSobreInteractivo = true;
  } else {
    fill(18, 12, 16);
    stroke(120, 98, 72);
  }
  strokeWeight(1.5);
  rect(btnReiniciar7.x, btnReiniciar7.y, btnReiniciar7.w, btnReiniciar7.h, 20);

  noStroke();
  fill(215, 198, 168);
  textFont(fuenteSecundaria);
  textSize(18);
  text("Volver al inicio", btnReiniciar7.x, btnReiniciar7.y - 1);
}

// ==========================================
// CONTROLES DE NAVEGACIÓN, MOUSE Y TECLADO
// ==========================================
function mousePressed() {
  window.focus();

  // Control global de volumen en todas las escenas
  if (mouseEnBoton(btnVolMenos.x, btnVolMenos.y, btnVolMenos.w, btnVolMenos.h)) {
    cambiarVolumenGlobal(-0.1);
    return;
  }
  if (mouseEnBoton(btnVolMas.x, btnVolMas.y, btnVolMas.w, btnVolMas.h)) {
    cambiarVolumenGlobal(0.1);
    return;
  }

  if (escenaActual === 1) {
    if (mouseEnBoton(btnAudioX, btnAudioY, btnAudioAncho, btnAudioAlto)) {
      alternarMusica();
      return;
    }

    if (mouseEnBoton(btnX, btnY, btnAncho, btnAlto)) {
      if (!musicaSonando) {
        alternarMusica();
      }
      cambiarEscena(2);
      return;
    }

    if (!musicaSonando) {
      alternarMusica();
    }
  } 
  else if (escenaActual === 2) {
    if (!telonAbierto) {
      telonAbierto = true;
      return;
    }

    if (telonAbierto && aperturaTelon > 0.7 && mouseEnBoton(btnShow.x, btnShow.y, btnShow.w, btnShow.h)) {
      cambiarEscena(3);
      return;
    }
  }
  else if (escenaActual === 3) {
    if (pasoVestuario3 === 4 && mouseEnBoton(btnSiguiente3.x, btnSiguiente3.y, btnSiguiente3.w, btnSiguiente3.h)) {
      cambiarEscena(4);
      return;
    }

    for (let i = prendas3.length - 1; i >= 0; i--) {
      let pr = prendas3[i];
      if (!pr.puesta && mouseEnBoton(pr.x, pr.y, pr.w, pr.h)) {
        prendaArrastrada3 = i;
        offsetPrenda3.x = pr.x - mouseX;
        offsetPrenda3.y = pr.y - mouseY;
        return;
      }
    }
  }
  else if (escenaActual === 4) {
    if (mouseEnBoton(btnConfesar.x, btnConfesar.y, btnConfesar.w, btnConfesar.h)) {
      cambiarEscena(5);
      return;
    }
  }
  else if (escenaActual === 5) {
    if (!pergaminoVisible) {
      pergaminoVisible = true;
      return;
    }

    if (escalaPergamino > 0.85 && mouseEnBoton(btnGuardar.x, btnGuardar.y, btnGuardar.w, btnGuardar.h)) {
      let textoLimpio = textoConfesionActual.trim();
      confesionGuardada = textoLimpio !== "" ? textoLimpio : "(Confesión silenciosa)";
      cambiarEscena(6);
      return;
    }
  }
  else if (escenaActual === 6) {
    if (bandaCompleta5 && mouseEnBoton(btnSiguiente5.x, btnSiguiente5.y, btnSiguiente5.w, btnSiguiente5.h)) {
      cambiarEscena(7);
      return;
    }

    for (let i = integrantes5.length - 1; i >= 0; i--) {
      let p = integrantes5[i];
      let hitboxW = min(p.w * 0.72, 145);
      let hitboxH = min(p.h * 0.56, 150);
      if (!p.ubicado && mouseEnBoton(p.x, p.y, hitboxW, hitboxH)) {
        integranteArrastrado = i;
        offsetArrastre.x = p.x - mouseX;
        offsetArrastre.y = p.y - mouseY;
        return;
      }
    }
  }
  else if (escenaActual === 7) {
    if (mouseEnBoton(btnInstagram7.x, btnInstagram7.y, btnInstagram7.w, btnInstagram7.h)) {
      window.open(urlInstagramBanda, '_blank', 'noopener,noreferrer');
      return;
    }

    if (mouseEnBoton(btnReiniciar7.x, btnReiniciar7.y, btnReiniciar7.w, btnReiniciar7.h)) {
      cambiarEscena(1);
      return;
    }
  }
}

function mouseDragged() {
  if (escenaActual === 3 && prendaArrastrada3 !== -1) {
    let pr = prendas3[prendaArrastrada3];
    pr.x = mouseX + offsetPrenda3.x;
    pr.y = mouseY + offsetPrenda3.y;
  } else if (escenaActual === 6 && integranteArrastrado !== -1) {
    let p = integrantes5[integranteArrastrado];
    p.x = mouseX + offsetArrastre.x;
    p.y = mouseY + offsetArrastre.y;
  }
}

function mouseReleased() {
  if (escenaActual === 3 && prendaArrastrada3 !== -1) {
    let pr = prendas3[prendaArrastrada3];
    let sobreNacho =
      abs(pr.x - nachoPos3.x) < nachoPos3.w * 0.65 &&
      abs(pr.y - nachoPos3.y) < nachoPos3.h * 0.52;

    if (sobreNacho) {
      if (prendaArrastrada3 === pasoVestuario3) {
        pr.puesta = true;
        pasoVestuario3++;
        mensajeOrden3 = "";
        timerMensajeOrden3 = 0;
      } else {
        let ordenNombres = ["la chaqueta", "el pantalón", "la máscara", "la guitarra"];
        mensajeOrden3 = `Primero debes ponerle ${ordenNombres[pasoVestuario3]}`;
        timerMensajeOrden3 = 140;
      }
    }

    pr.x = pr.inicioX;
    pr.y = pr.inicioY;
    prendaArrastrada3 = -1;
  }

  if (escenaActual === 6 && integranteArrastrado !== -1) {
    let p = integrantes5[integranteArrastrado];
    let distanciaASiluetas = dist(p.x, p.y, p.metaX, p.metaY);

    if (distanciaASiluetas < 115) {
      p.x = p.metaX;
      p.y = p.metaY;
      p.ubicado = true;

      let ubicadosCount = integrantes5.filter(item => item.ubicado).length;
      avanzarCancionToi(ubicadosCount);
    } else {
      p.x = p.inicioX;
      p.y = p.inicioY;
    }

    integranteArrastrado = -1;
  }
}

function keyTyped() {
  if (escenaActual === 5 && pergaminoVisible) {
    if (key !== 'Enter' && textoConfesionActual.length < 260) {
      textoConfesionActual += key;
    }
    return false;
  }
}

function keyPressed() {
  if (escenaActual === 5 && pergaminoVisible) {
    if (keyCode === BACKSPACE) {
      textoConfesionActual = textoConfesionActual.slice(0, -1);
      return false;
    }
    if (keyCode === ENTER || keyCode === RETURN) {
      if (textoConfesionActual.length < 250) {
        textoConfesionActual += "\n";
      }
      return false;
    }
    return;
  }

  if (keyCode === RIGHT_ARROW && escenaActual < totalEscenas) {
    cambiarEscena(escenaActual + 1);
  } else if (keyCode === LEFT_ARROW && escenaActual > 1) {
    cambiarEscena(escenaActual - 1);
  }
}

function mouseEnBoton(x, y, w, h) {
  return (
    mouseX > x - w / 2 &&
    mouseX < x + w / 2 &&
    mouseY > y - h / 2 &&
    mouseY < y + h / 2
  );
}