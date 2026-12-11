// Bloque 2 · Componentes y props — apartados 5 y 6 de la UD7.
// Un componente es una función con nombre en Mayúscula que recibe UN objeto (las props) y devuelve JSX.
// Se desestructura en la cabecera: function X({ a, b = 3 }) { … }. Las props son de SOLO LECTURA.

// 👀 Ejemplo resuelto: una etiqueta de color. color tiene un valor por defecto.
export function Etiqueta({ texto, color = "gris" }) {
  return <span className={`etiqueta etiqueta--${color}`}>{texto}</span>;
}

// 🪜 Autor({ nombre, anio }) → <p className="autor">Michael Ende (1973)</p>
export function Autor({ nombre, anio }) {
  return(
    <p className="autor"> {nombre} ({anio})</p>
  );
}

// ✍️ TarjetaLibro({ libro }) → recibe un libro entero (mira datos.js) y lo pinta USANDO los dos componentes de arriba:
//    <article className="tarjeta">
//      <h3>{título}</h3>
//      <Autor … />                                  ← con el nombre y el año del libro
//      <Etiqueta texto={género} color="azul" />
//      <p className="paginas">300 págs.</p>
//    </article>
export function TarjetaLibro({ libro }) {
  return(
  <article className="tarjeta">
    <h3>{libro.titulo}</h3>
    <Autor nombre={libro.autor} anio={libro.anio} />
    <Etiqueta texto={libro.genero} color="azul"/>
    <p className="paginas">{libro.paginas} págs.</p>
  </article>
  );
}

// ✍️ Valoracion({ estrellas = 0, max = 5 }) → <span className="valoracion" aria-label="3 de 5">★★★☆☆</span>
//    estrellas llenas «★» y el resto vacías «☆» hasta max. Si estrellas se pasa de max, como mucho max; si es
//    negativa, 0. Pista: "★".repeat(n)
export function Valoracion({ estrellas = 0, max = 5 }) {
  // Math.max(estrellas, 0) evita negativos
  // Math.min(..., max) evita pasarse por arriba
  const llenas = Math.min(Math.max(estrellas,0),max);
  // Las vacías son las que faltan hasta llegar a max
  const vacias = max - llenas;

  return(
    // aria-label= "3 de 5"
    <span className="valoracion" aria-label={`${llenas} de ${max}`}>
    {"★".repeat(llenas)}
    {"☆".repeat(vacias)}
    </span>
  );
}
