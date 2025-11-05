import { Request, Response } from "express";
declare class GamesController {
    getAll(req: Request, res: Response): Promise<void>;
    getById(req: Request, res: Response): Promise<void>;
    create(req: Request, res: Response): Promise<void>;
    delete(req: Request, res: Response): Promise<void>;
    update(req: Request, res: Response): Promise<void>;
}
export declare const gamesController: GamesController;
export {};
//# sourceMappingURL=gamesController.d.ts.map