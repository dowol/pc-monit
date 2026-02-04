import sqlite from 'node:sqlite';
import path from "path";

const db = new sqlite.DatabaseSync(path.resolve(process.cwd(), './pc-monit.db'));

// db.exec(`DROP TABLE IF EXISTS main.devices; CREATE TABLE devices(id TEXT NOT NULL PRIMARY KEY , description TEXT, mac TEXT NOT NULL)`)

const stmt = db.prepare('SELECT EXISTS(SELECT 1 FROM devices WHERE mac=?) AS has');
console.log(stmt.get('12:34:56:78:90:ab'));

db.close();