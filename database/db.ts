import * as SQLite from 'expo-sqlite';

export async function setupDatabase() {
  const db = await SQLite.openDatabaseAsync('memoapp.db');
  
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS memos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      content TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    INSERT INTO memos (title, content) VALUES ('Sample Memo', 'This is a sample memo content.');
  `);
  return db;
}