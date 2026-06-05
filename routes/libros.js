const express = require("express");
const router = express.Router();
const db = require("../db");

// Esto es para mostrar el listado de libros
router.get("/", (req, res) => {
  db.query("SELECT * FROM libros", (error, filas) => {
    if (error) {
      console.log(error);
      return res.send("Error al listar libros");
    }

    res.render("listadoLibros", {
      libros: filas,
    });
  });
});

// Esto es para mostrar el formulario de alta de libro y para procesar el formulario de alta de libro
router.get("/alta", (req, res) => {
  res.render("altaLibro");
});
// Esto es para procesar el formulario de alta de libro y guardar el libro en la base de datos.
router.post("/alta", (req, res) => {
  const libro = {
    titulo: req.body.titulo,
    autor: req.body.autor,
    genero: req.body.genero,
    precio: req.body.precio,
    stock: req.body.stock,
  };

  db.query("INSERT INTO libros SET ?", libro, (error, resultado) => {
    if (error) {
      console.log(error);
      return res.send("Error al guardar el libro");
    }

    res.redirect("/libros");
  });
});

// Esto es para mostrar el formulario de edición de libro y para procesar el formulario de edición de libro y modificar el libro en la base de datos.

router.get("/editar/:id", (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM libros WHERE id = ?", [id], (error, filas) => {
    if (error) {
      console.log(error);
      return res.send("Error al buscar libro");
    }

    if (filas.length === 0) {
      return res.send("Libro no encontrado");
    }

    res.render("editarLibro", {
      libro: filas[0],
    });
  });
});

router.post("/editar/:id", (req, res) => {
  const id = req.params.id;

  const { titulo, autor, genero, precio, stock } = req.body;

  const libro = {
    titulo,
    autor,
    genero,
    precio,
    stock,
  };

  db.query(
    "UPDATE libros SET ? WHERE id = ?",
    [libro, id],
    (error, resultado) => {
      if (error) {
        console.log(error);
        return res.send("Error al modificar el libro");
      }

      res.redirect("/libros");
    },
  );
});
// Esto es para eliminar un libro de la base de datos.
router.get("/eliminar/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM libros WHERE id = ?", [id], (error, resultado) => {
    if (error) {
      console.log(error);
      return res.send("Error al eliminar libro");
    }

    res.redirect("/libros");
  });
});

// Con esto se exporta el router para que pueda ser utilizado en el archivo app.js
module.exports = router;
