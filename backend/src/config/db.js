import { Pool } from "pg";

const pool = new Pool ({
    user:"postgres",
    host:"localhost",
    port:5432,
    database:"db_nuevas_tareas",
    password:"ismaeluzumaki123"
})

export default pool