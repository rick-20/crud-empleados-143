import { Request,response,Response } from "express";
import poolPromise from "../database/database";

class GamesController{
    //consultar todos los juegos
    public async getAll(req:Request, res:Response){
        try{
            const pool = await poolPromise;
            const [rows] = await pool.query("SELECT * FROM games");
            res.json(rows);
        }catch (error) {
            console.error(error);
            res.status(500).json({error: "Database error" });
        }
        
    } 

    public async getById(req: Request, res:Response){
        try{
            const {id} = req.params;
            const pool = await poolPromise;
            const [rows]: any = await pool.query('SELECT * FROM games WHERE id = ?', [id]);

            if (rows.length > 0){
                res.json(rows[0]);
            }else{
                res.status(404).json({ message: 'Registro no encontrado'});
            }
        }catch(error){
            console.error('Error al obtener registro:', error);
            res.status(505).json({error: 'Error al obtener registro'});
        }
    }

    
    
    
    public async create(req:Request, res:Response){
        try{
            const pool = await poolPromise;
            const newGame = req.body;
            await pool.query('INSERT INTO games SET ?', [newGame]);
            res.json({message: 'Juego guardado correctamente'});
        }catch (error){
            console.error('Error al crear juego:', error);
            res.status(505).json({ error: 'Error al crear juego'});
        }
    }


    public async delete(req:Request, res:Response){
        try{
            const {id} = req.params;
            const pool = await poolPromise;
            await pool.query('DELETE FROM games WHERE id = ?', [id]);
            res.json({message: 'Juego eliminado correctamente'});
        }catch (error){
            console.error('Error al eliminar el juego:', error);
            res.status(505).json({error: 'Error al eliminar juego'})
        }
    }


    public async update(req: Request, res:Response){
        try{
            const {id} = req.params;
            const pool = await poolPromise;
            await pool.query('UPDATE games SET ? WHERE id = ?', [req.body, id]);
            res.json({message: 'Juego actualizado correctamente'});

        }catch(error){
            console.error('Error al actualizar juego', error);
            res.status(505).json({error: 'Error al actualizar juego'})
        }
    }
}
export const gamesController = new GamesController();
