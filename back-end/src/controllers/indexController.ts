import { Request,response,Response } from "express";

class IndexController{
    public saludo(req:Request, res:Response){
        res.json({text:'Buen dia!'});
    } 
}
export const indexController = new IndexController();
