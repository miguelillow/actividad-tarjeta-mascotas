function TarjetaMascotas({ nombre, especie, raza, edad, peso, vacunado, emoji }) {
  return (
    <div className="tarjeta">
      <h2>{emoji} {nombre}</h2>
      <p><strong>Especie:</strong> {especie}</p>
      <p><strong>Raza:</strong> {raza}</p>
      <p><strong>Edad:</strong> {edad}</p>
      <p><strong>Peso:</strong> {peso}</p>
      <p><strong>Vacunado:</strong> {vacunado ? "Sí" : "No"}</p>
    </div>
  );
}
export default TarjetaMascotas;