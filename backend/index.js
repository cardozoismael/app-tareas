import app from "./src/server.js";

const PORT =4000

app.listen(PORT,()=>{
    console.log(`servidor corriendo en el puerto ${PORT}`)
})