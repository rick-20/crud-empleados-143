"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.gamesController = void 0;
const database_1 = __importDefault(require("../database/database"));
class GamesController {
    //consultar todos los juegos
    getAll(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const pool = yield database_1.default;
                const [rows] = yield pool.query("SELECT * FROM games");
                res.json(rows);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: "Database error" });
            }
        });
    }
    getById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const pool = yield database_1.default;
                const [rows] = yield pool.query('SELECT * FROM games WHERE id = ?', [id]);
                if (rows.length > 0) {
                    res.json(rows[0]);
                }
                else {
                    res.status(404).json({ message: 'Registro no encontrado' });
                }
            }
            catch (error) {
                console.error('Error al obtener registro:', error);
                res.status(505).json({ error: 'Error al obtener registro' });
            }
        });
    }
    create(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const pool = yield database_1.default;
                const newGame = req.body;
                yield pool.query('INSERT INTO games SET ?', [newGame]);
                res.json({ message: 'Juego guardado correctamente' });
            }
            catch (error) {
                console.error('Error al crear juego:', error);
                res.status(505).json({ error: 'Error al crear juego' });
            }
        });
    }
    delete(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const pool = yield database_1.default;
                yield pool.query('DELETE FROM games WHERE id = ?', [id]);
                res.json({ message: 'Juego eliminado correctamente' });
            }
            catch (error) {
                console.error('Error al eliminar el juego:', error);
                res.status(505).json({ error: 'Error al eliminar juego' });
            }
        });
    }
    update(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const pool = yield database_1.default;
                yield pool.query('UPDATE games SET ? WHERE id = ?', [req.body, id]);
                res.json({ message: 'Juego actualizado correctamente' });
            }
            catch (error) {
                console.error('Error al actualizar juego', error);
                res.status(505).json({ error: 'Error al actualizar juego' });
            }
        });
    }
}
exports.gamesController = new GamesController();
//# sourceMappingURL=gamesController.js.map