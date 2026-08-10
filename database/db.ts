import * as SQLite from 'expo-sqlite';

const database = await SQLite.openDatabaseAsync('memoapp.db');

await database.execAsync(`
    CREATE TABLE IF NOT EXISTS memos (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        title TEXT,
        content TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    INSERT INTO memos (title, content) VALUES ('Sample Memo', 'This is a sample memo content.');
`)