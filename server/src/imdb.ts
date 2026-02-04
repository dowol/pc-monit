import sqlite from 'node:sqlite';

const imdb = new sqlite.DatabaseSync(':memory:');