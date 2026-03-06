import TarjetaMascotas from "./TarjetaMascotas";
function App() {
  return (
    <div className="contenedor">
      <h1>🐾 Mascotas</h1>

      <TarjetaMascotas
        nombre="Luna"
        especie="Perro"
        raza="Golden Retriever"
        edad="3 años"
        peso="25 kg"
        vacunado={true}
        emoji="🐶"
      />

      <TarjetaMascotas
        nombre="Michi"
        especie="Gato"
        raza="Siames"
        edad="2 años"
        peso="5 kg"
        vacunado={false}
        emoji="🐱"
      />

      <TarjetaMascotas
        nombre="Piolín"
        especie="Ave"
        raza="Canario"
        edad="1 año"
        peso="200 g"
        vacunado={true}
        emoji="🐦"
      />

    </div>
  );
}

export default App;