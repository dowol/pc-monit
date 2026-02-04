/**
 *
 * @param expr
 */
export default function mac(expr: string) : string {
    expr = expr.trim();
    if(/^([0-9a-f]{2}[:-]){5}([0-9a-f]{2})$/i.test(expr)) {
        return expr.replace('-', ':').toUpperCase();
    }
    else {
        const e = new SyntaxError('Invalid MAC address');
        // @ts-ignore
        e.input = expr;
        throw e;
    }

}
