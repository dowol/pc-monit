import sqlite from 'node:sqlite';
import path from "path";
import {DeviceInfo} from "shared/data";

const db = new sqlite.DatabaseSync(path.resolve(process.cwd(), 'pc-monit.db'));

const model = {
    devices: {
        list: (): DeviceInfo[] => {
            const stmt = db.prepare('SELECT * FROM devices');
            return stmt.all() as unknown[] as DeviceInfo[];
        },
        get: (mac: string): DeviceInfo | null => {
            const stmt = db.prepare('SELECT * FROM devices WHERE mac=?');
            return stmt.get(mac) as unknown as DeviceInfo;

        },
        has: (mac: string): boolean => {
            const stmt = db.prepare('SELECT EXISTS(SELECT 1 FROM devices WHERE mac=?) AS has');
            return Boolean(stmt.get(mac)?.has);
        },
        create: (device: DeviceInfo) => {
            const stmt = db.prepare('INSERT INTO devices VALUES(?, ?, ?)');
            stmt.run(device.mac, device.name ?? null, device.description ?? null);
        },
        update: (mac: string, replacement: DeviceInfo): number | bigint => {
            const stmt = db.prepare('UPDATE devices SET id=?, description=?, mac=? WHERE mac=?');
            return stmt.run(replacement.mac, replacement.name ?? null, replacement.description ?? null , mac)
                .changes;
        },
        remove: (mac: string): number | bigint => {
            const stmt = db.prepare('DELETE FROM devices WHERE mac=?');
            return stmt.run(mac).changes;
        }
    }
};

export default Object.freeze(model);