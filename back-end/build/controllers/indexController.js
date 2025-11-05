"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.indexController = void 0;
class IndexController {
    saludo(req, res) {
        res.json({ text: 'Buen dia!' });
    }
}
exports.indexController = new IndexController();
//# sourceMappingURL=indexController.js.map