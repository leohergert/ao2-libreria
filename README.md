# Sistema de Gestión de Librería

Aplicación web desarrollada para la materia Programación de Aplicaciones Web II utilizando Node.js, Express, Handlebars y MySQL.

## Descripción

El sistema permite administrar una colección de libros mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar).

Funcionalidades:

- Alta de libros
- Listado de libros
- Modificación de libros
- Eliminación de libros

La información se almacena en una base de datos MySQL.

---

## Tecnologías utilizadas

- Node.js
- Express
- Express Generator
- Handlebars (HBS)
- MySQL
- mysql2

---

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/leohergert/ao2-libreria.git
```

### 2. Ingresar al directorio del proyecto

```bash
cd libreria
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Crear la base de datos

Ejecutar el archivo:

```text
libreria.sql
```

en MySQL Workbench o en su cliente MySQL preferido.

### 5. Configurar la conexión a MySQL

Editar el archivo `db.js` con los datos correspondientes a su instalación:

```javascript
const mysql = require("mysql2");

const conexion = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "tu_contraseña",
  database: "libreria",
});
```

### 6. Iniciar la aplicación

```bash
npm start
```

### 7. Abrir en el navegador

```text
http://localhost:3000
```

---

## Estructura del proyecto

```text
libreria/
│
├── routes/
│   ├── index.js
│   ├── users.js
│   └── libros.js
│
├── views/
│   ├── altaLibro.hbs
│   ├── editarLibro.hbs
│   ├── error.hbs
│   ├── index.hbs
│   ├── layout.hbs
│   └── listadoLibros.hbs
│
├── public/
│
├── db.js
├── app.js
├── package.json
├── package-lock.json
├── libreria.sql
├── respuestas.md
└── README.md
```

---

## Funcionalidades implementadas

### Alta de libros

Permite registrar un nuevo libro en la base de datos.

### Listado de libros

Muestra todos los libros almacenados en una tabla.

### Modificación de libros

Permite actualizar los datos de un libro existente.

### Eliminación de libros

Permite eliminar un libro mediante confirmación previa.

---

## Validaciones

- Campos obligatorios mediante el atributo `required`.
- Precio con valor mínimo de `0`.
- Stock con valor mínimo de `0`.

---

## Autor

Leonel Hergert
