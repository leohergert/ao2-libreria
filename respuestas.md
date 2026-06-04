# 1. Diseño básico de la API

a) Propuesta de rutas para la API

La API de la librería seguirá un diseño REST, donde los recursos serán representados mediante rutas y las acciones estarán determinadas por el método HTTP utilizado.

| Método HTTP | Ruta        | Acción                                             |
| ----------- | ----------- | -------------------------------------------------- |
| GET         | /libros     | Obtener el listado completo de libros              |
| GET         | /libros/:id | Obtener un libro específico según su identificador |
| POST        | /libros     | Agregar un nuevo libro                             |
| PUT         | /libros/:id | Modificar los datos de un libro existente          |
| DELETE      | /libros/:id | Eliminar un libro de la base de datos              |

Estas rutas permiten implementar las operaciones básicas de un sistema CRUD (Create, Read, Update y Delete) utilizando las convenciones habituales de una API REST.

b) Diferencia entre /libros y /libros/:id

La ruta /libros representa la colección completa de libros almacenados en el sistema. Generalmente se utiliza para obtener un listado de todos los registros o para agregar nuevos libros mediante una petición POST.

Por otro lado, la ruta /libros/:id representa un recurso específico. El parámetro id identifica de forma única a un libro dentro de la base de datos. Esta ruta se utiliza para consultar, modificar o eliminar un libro determinado.

Por ejemplo:

```http
GET /libros
```

Obtiene todos los libros.

```http
GET /libros/5
```

Obtiene únicamente el libro cuyo identificador es 5.

c) Datos que debería tener un libro en la base de datos

Para administrar correctamente los libros de la librería, cada registro contiene los siguientes campos:

| Campo  | Tipo de dato  | Descripción                       |
| ------ | ------------- | --------------------------------- |
| id     | INT           | Identificador único del libro     |
| titulo | VARCHAR(100)  | Título del libro                  |
| autor  | VARCHAR(100)  | Autor del libro                   |
| genero | VARCHAR(50)   | Género o categoría                |
| precio | DECIMAL(10,2) | Precio de venta                   |
| stock  | INT           | Cantidad disponible en inventario |

Estos datos permiten identificar cada libro, clasificarlo y administrar tanto su precio como su disponibilidad dentro de la librería.

---

# 2. Express y Middleware

### a) ¿Para qué sirve Express en una aplicación backend?

Express es un framework para Node.js que facilita la creación de servidores web y APIs. Permite definir rutas de forma sencilla, manejar peticiones HTTP y organizar mejor el código de la aplicación.

Su principal ventaja es que evita tener que programar muchas cosas manualmente utilizando únicamente el módulo `http` de Node.js, haciendo el desarrollo más rápido y el código más fácil de mantener.

---

### b) ¿Qué ventaja aporta Nodemon durante el desarrollo?

Nodemon es una herramienta que reinicia automáticamente el servidor cada vez que detecta cambios en el código.

Esto resulta muy útil durante el desarrollo porque no es necesario detener y volver a ejecutar la aplicación manualmente después de cada modificación. De esta forma se agilizan las pruebas y el desarrollo del proyecto.

---

### c) Explicar con palabras simples qué es un middleware.

Un middleware es una función que se ejecuta entre la llegada de una petición al servidor y la ejecución de la ruta correspondiente.

Sirve para realizar tareas previas como validar datos, procesar formularios, interpretar información recibida o registrar datos sobre las peticiones realizadas.

En Express los middlewares ayudan a reutilizar lógica y mantener el código más ordenado.

---

### d) Mencionar 2 middlewares que podrían ser útiles en este proyecto y explicar por qué.

#### Morgan

Morgan es un middleware que registra las peticiones HTTP que recibe el servidor.

Es útil porque permite visualizar en la consola las solicitudes realizadas por los usuarios, facilitando la detección de errores y el seguimiento de la aplicación durante el desarrollo.

Ejemplo:

```js
app.use(morgan("dev"));
```

#### express.urlencoded()

Este middleware permite procesar los datos enviados desde formularios HTML tradicionales.

Es útil porque en este proyecto se utilizan formularios para agregar y modificar libros, por lo que los datos enviados quedan disponibles dentro de `req.body`.

Ejemplo:

```js
app.use(express.urlencoded({ extended: false }));
```

Gracias a estos middlewares, la aplicación puede recibir correctamente los datos ingresados por el usuario y facilitar las tareas de desarrollo y depuración.

# 3. Base de Datos y Seguridad

### a) ¿Por qué es importante validar datos antes de guardarlos?

Validar los datos antes de guardarlos es importante para asegurar que la información almacenada en la base de datos sea correcta.

Si no se realizan validaciones, podrían guardarse registros incompletos o valores inválidos, lo que puede generar errores en la aplicación y dificultar el manejo de la información.

Además, las validaciones ayudan a mantener la calidad de los datos almacenados.

---

### b) ¿Qué controles básicos implementaría antes de insertar un libro en MySQL?

Antes de guardar un libro en la base de datos implementaría los siguientes controles:

- Verificar que los campos obligatorios estén completos.
- Comprobar que el precio sea un número válido y mayor o igual a cero.
- Verificar que el stock sea un número entero y no negativo.
- Controlar que el título y el autor no superen la longitud permitida.
- Eliminar espacios innecesarios al inicio y al final de los textos.

Por ejemplo, no debería permitirse guardar un libro sin título o con un precio compuesto por letras.

---

### c) ¿Qué podría pasar si una aplicación no maneja errores de base de datos?

Si la aplicación no controla los errores de la base de datos pueden ocurrir distintos problemas:

- El usuario podría recibir mensajes poco claros o ninguna respuesta.
- Algunas operaciones podrían no completarse correctamente.
- Sería más difícil detectar y corregir fallos.
- La aplicación podría comportarse de forma inesperada.

Por ese motivo es importante manejar los errores y mostrar mensajes adecuados cuando ocurre algún problema.

---

### d) ¿Qué riesgos puede tener construir consultas SQL concatenando texto manualmente?

Construir consultas SQL concatenando texto directamente puede generar problemas de seguridad y errores en las consultas.

Uno de los principales riesgos es la SQL Injection, donde un usuario podría ingresar datos especialmente preparados para alterar el funcionamiento de la consulta.

Por ejemplo:

```js
const sql = "INSERT INTO libros (titulo) VALUES ('" + titulo + "')";
```

Para evitar este problema es recomendable utilizar consultas parametrizadas.

Por ejemplo:

```js
const sql = "INSERT INTO libros (titulo) VALUES (?)";

connection.query(sql, [titulo]);
```

De esta manera MySQL interpreta el valor recibido como un dato y no como parte de la consulta.

# 4. Análisis de Código Generado por IA

Se presenta el siguiente código:

```js
app.post("/libros", (req, res) => {
  const titulo = req.body.titulo;

  connection.query("INSERT INTO libros (titulo) VALUES ('" + titulo + "')");

  res.send("Libro agregado");
});
```

### a) Identificar al menos 3 problemas o riesgos del código.

Este código presenta varios problemas:

- Existe riesgo de SQL Injection porque la consulta se construye concatenando texto directamente.
- No se valida si el campo `titulo` fue enviado o si está vacío.
- No se controlan posibles errores de la base de datos.
- Se envía una respuesta al usuario sin verificar que la inserción se haya realizado correctamente.

---

### b) Explicar qué podría fallar, qué faltaría validar y qué mejoraría.

**¿Qué podría fallar?**

La consulta podría fallar por problemas de conexión, errores en la base de datos o datos inválidos.

**¿Qué faltaría validar?**

Antes de guardar el libro se debería verificar que el título exista, que no esté vacío y que cumpla con la longitud permitida.

**¿Qué mejoraría?**

Utilizaría consultas parametrizadas, agregaría validaciones y controlaría los posibles errores antes de enviar una respuesta al usuario.

---

### c) Proponer una versión mejorada o describir cómo la corregiría.

Una posible corrección sería la siguiente:

```js
app.post("/libros", (req, res) => {
  const { titulo } = req.body;

  if (!titulo || titulo.trim() === "") {
    return res.send("El título es obligatorio");
  }

  connection.query(
    "INSERT INTO libros (titulo) VALUES (?)",
    [titulo],
    (error, resultado) => {
      if (error) {
        return res.send("Error al guardar el libro");
      }

      res.send("Libro agregado correctamente");
    },
  );
});
```

Esta versión valida los datos recibidos, utiliza consultas parametrizadas y controla los errores que puedan ocurrir durante la operación.
