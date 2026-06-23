/* ══════════════════════════════════════
   EVENTOS BAUCAN — script.js
   ══════════════════════════════════════ */

// Objeto para guardar en qué imagen está cada carrusel de productos
const estadoCarruseles = {};

función carrusel motor(ID de pista, dirección) {
  const pista = documento.getElementById(ID de pista);
  si (!pista) retorno;
  
  // Inicializa el contador usando el operador de fusión nula (??)
  estadoCarruseles[ID de pista] = estadoCarruseles[ID de pista] ?? 0;
  
  const diapositivas = pista.Selector de consultasTodos('img');
  const totalSlides = diapositivas.longitud;
  
  // Suma o resta según la flecha tocada (1 para avanzar, -1 para retroceder)
  estadoCarruseles[ID de pista] += dirección;
  
  // Efecto loop: Si se pasa de la última foto, vale a la primera (y viceversa)
  si (estadoCarruseles[ID de pista] < 0) {
    estadoCarruseles[ID de pista] = totalSlides - 1;
  } de lo contrario si (estadoCarruseles[ID de pista] >= totalSlides) {
    estadoCarruseles[ID de pista] = 0;
  }
  
  // Desliza la tira de imágenes usando transformación CSS
  pista.estilo.transformar = `traducirX(-${estadoCarruseles[ID de pista] * 100}%)`;
}
