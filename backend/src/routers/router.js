import pool from "../config/db.js"

export const obtenerTarea = async(req,res)=>{
    try{
        const obtenido =await pool.query("SELECT * FROM tareas")
        res.status(200).json(obtenido.rows)
    }catch(e){
        console.error(e)
        res.status(500).json({message:"error al obtener los usuarios"})
    }
}
export const añadirTarea = async(req,res)=>{
    const {titulo,descripcion}= req.body
    if(!titulo||!descripcion)return res.status(400).json({message:"datos requeridos"})
    try{
        const tituloAñadido=await pool.query("INSERT INTO tareas (titulo,descripcion) VALUES ($1,$2) RETURNING *",[titulo ,descripcion])
        if(!tituloAñadido)return res.status(500).json({message:"error en la peticion a la bases de datos al añadir"})
        res.status(200).json({message:"tarea añadido exitosamente",data : tituloAñadido.rows[0]})
    }catch(e){
        console.error(e)
        res.status(500).json({message:"error al añadir la tarea"})
    }
}

export const modificarTarea = async(req,res)=>{
    const {id} = req.params
    if(!id)return res.status(400).json({message:"id requerido"})
    const {titulo,descripcion}= req.body
    if(!titulo||!descripcion)return res.status(400).json({message:"datos requeridos"})
    try{
        const tareaModificado = await pool.query("UPDATE tareas SET titulo = $1,descripcion =$2 WHERE id = $3 RETURNING *",[titulo,descripcion,id])
        if(!tareaModificado)return res.status(404).json({message:"tarea no encontrado"})
            res.status(200).json({message:"tarea modificado exitosamente",data:tareaModificado.rows[0]})
        }catch(e){
    console.error(e)
    res.status(500).json({message:"error al modificar tarea"})
}
}
export const eliminarTarea = async(req,res)=>{
    const {id} = req.params
    if(!id)return res.status(400).json({message:"id requerido"})
    try{
        const tareaEliminado = await pool.query ( "DELETE FROM tareas WHERE id = $1 RETURNING *",[id])
        if(!tareaEliminado)return res.status(401).json({message:"tarea no encontrado"})
        res.status(200).json({message:"tarea eliminado exitosamente",data:tareaEliminado.rows[0]})
}catch(e){
    console.error(e)
    res.status(500).json({message:"error al eliminar el tarea"})
}
    
}

export const buscarTarea = async(req,res)=>{
    const {titulo}= req.body
    try{
        const tareaEncontrada =await pool.query("SELECT * FROM tareas WHERE titulo=$1 ",[titulo])
        if(!tareaEncontrada)return res.status(404).json({message:"tarea no encontrada"})
            res.status(200).json(tareaEncontrada.rows)
    }catch(e){
        console.error(e)
        res.status(500).json({message:"error al buscar la tarea"})
    }
}