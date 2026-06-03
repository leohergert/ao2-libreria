const mysql = require("mysql2");

const conexion = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "tu_contraseña",
  database: "libreria",
});

conexion.connect((error) => {
  if (error) {
    console.log("Error al conectar con MySQL");
    return;
  }

  console.log("Conexión exitosa a MySQL");
});

module.exports = conexion;
