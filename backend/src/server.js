import express from "express"
import router from "./controllers/controller.js"
import cors from "cors"
const app = express()
app.use(cors("http://localhost:3000/?"))
app.use(express.json())
app.use(("/api"),router)
export default app