import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('diario_missoes.db');

const runSql = (sql, params = []) => Promise.resolve().then(() => db.runSync(sql, params));

const getAllSql = (sql, params = []) => Promise.resolve().then(() => db.getAllSync(sql, params));

export const initDatabase = () =>
  runSql(`
    CREATE TABLE IF NOT EXISTS missoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      xp INTEGER NOT NULL
    );
  `);

export const saveMissao = (titulo, xp) =>
  runSql('INSERT INTO missoes (titulo, xp) VALUES (?, ?);', [titulo, xp])
    .then((result) => result.lastInsertRowId ?? result.insertId);

export const listMissoes = () =>
  getAllSql('SELECT id, titulo, xp FROM missoes ORDER BY id DESC;'); // Traz as mais recentes primeiro

export const updateMissao = (id, titulo, xp) =>
  runSql('UPDATE missoes SET titulo = ?, xp = ? WHERE id = ?;', [titulo, xp, id]);

export const deleteMissao = (id) =>
  runSql('DELETE FROM missoes WHERE id = ?;', [id]);