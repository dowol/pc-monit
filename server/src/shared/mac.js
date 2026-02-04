"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = mac;
/**
 *
 * @param expr
 */
function mac(expr) {
    expr = expr.trim();
    if (/^([0-9a-f]{2}[:-]){5}([0-9a-f]{2})$/i.test(expr)) {
        return expr.replace('-', ':');
    }
    else {
        const e = new SyntaxError('Invalid MAC address');
        // @ts-ignore
        e.input = expr;
        throw e;
    }
}
