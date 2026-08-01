//Se le está diciendo a Sequelize que se conecte a la BD clientes_db, con mi usuario postgres y mi contraseña admin_123, que está en mi pc, por eso se usa localhost, y es con postgres.
//Sequelize: Permite trabajar con SQL (tablas, insertar registros, etc.).
//Cors: Permite (o no) que una página pueda conectarse a mi servidor. Es a modo de seguridad.
import express from "express";
import cors from "cors";
import { Sequelize, DataTypes } from "sequelize";


//sequalize trabaja con: host y dialect (*por eso al utilizar type en vez de dialect me arrojó error, no lo reconoce)
const sequelize = new Sequelize("clientes_db", "postgres", "admin_123", {
  host: 'localhost',
  dialect: 'postgres'
});

//sequelize.define: Está diciendo que cliente va a recibir un nombre y un correo electrónico.
//INT en vez de INTEGER arroja error. En SQL se puede abreviar, no en sequelize.
const Cliente = sequelize.define('Cliente', { id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
}, { tableName: 'clientes', timestamps: false });

//Crea el servidor - Lo hace arrancar.
const app = express();
//habilitar cors, de lo contrario, por seguridad nos va a "bloquear" el acceso de ingreso al servidor.
app.use(cors());
app.use(express.json());

//get: método de HTTP. Ee usa para pedir u obtener información de un servidor. Como se está solicitando   info., esta debe "viajar" por eso *utilizamos async y await.
//async (req, res) => { ... } Es la función que responde. 
//req es lo que llega (la petición), res es lo que vamos a devolver (la respuesta).
//Cliente.findAll(): Le pide a Sequelize que le traiga todos los clientes que existan en la tabla.
app.get("/clientes", async (req, res) => {
  const clientes = await Cliente.findAll();
  res.json(clientes);
});

//Cliente.create({ nombre, email });: Crea al cliente en la BD. // res.json(nuevo) → devuelve el cliente recién creado como respuesta.
//Colocamos el nombre y email ya que al "moldear" lo que íbamos a creamos, mencionamos que tendría estos elementos.
app.post("/clientes", async (req, res) => {
  const { nombre, email } = req.body;
  const nuevo = await Cliente.create({ nombre, email });
  res.json(nuevo);
});



sequelize.sync()
  .then(() => {
    app.listen(3000, () => {
      console.log('Servidor corriendo en http://localhost:3000');
    });
  })
  .catch((error) => {
    console.log("Error al conectarse");
  });








  //con commonjs se utiliza required, con module se utiliza import.