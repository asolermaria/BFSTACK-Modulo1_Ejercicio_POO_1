// Crear la clase Persona, con propiedades nombre, edad y género, y el método obtDetalles(), que muestra por pantalla las propiedades de la persona.
class Persona {
  constructor(nombre, edad, genero) {
    this.nombre = nombre;
    this.edad = edad;
    this.genero = genero;
  }
  obtDetalles() {
    console.log(
      `Me llamo ${this.nombre}, tengo ${this.edad} años y soy ${this.genero}`,
    );
  }
}

// Crear la clase Estudiante, que hereda de Persona, e incluye las propiedades curso y grupo y el método registrar(), que muestre por pantalla el resultado.
class Estudiante extends Persona {
  constructor(nombre, edad, genero, curso, grupo) {
    super(nombre, edad, genero);

    this.curso = curso;
    this.grupo = grupo;
  }
  registrar() {
    this.obtDetalles();
    console.log(`Voy al curso ${this.curso} en el grupo ${this.grupo}`);
  }
}

// Crear la clase Profesor, que hereda de Persona, e incluye las propiedades asignatura y nivel y el método asignar(), que muestre por pantalla el resultado.
class Profesor extends Persona {
  constructor(nombre, edad, genero, asignatura, nivel) {
    super(nombre, edad, genero);

    this.asignatura = asignatura;
    this.nivel = nivel;
  }
  asignar() {
    this.obtDetalles();
    console.log(`Soy profesor de ${this.asignatura} de nivel ${this.nivel}`);
  }
}

// Crear los objetos y casos de prueba necesarios para comprobar el correcto funcionamiento de la jerarquía de clases.
let persona1 = new Persona("Antonio", 23, "hombre");
persona1.obtDetalles();

let estudiante1 = new Estudiante("Pablo", 23, "hombre", "2º", "A");
estudiante1.registrar();

let profesor1 = new Profesor("Julio", 43, "hombre", "matemáticas", 10);
profesor1.asignar();