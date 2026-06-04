const express = require("express");
const router = express.Router();
const db = require("../db");

// Listar libros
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

router.get("/alta", (req, res) => {
  res.render("altaLibro");
});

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
// Editar libro
// Editar libro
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
// Eliminar libro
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

module.exports = router;
