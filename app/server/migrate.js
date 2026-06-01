import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'zona_segura.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = OFF');

db.exec(`
  -- Renombrar tabla vieja
  ALTER TABLE health_cards RENAME TO health_cards_old;

  -- Recrear con CHECK constraint actualizado
  CREATE TABLE health_cards (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    test_name TEXT NOT NULL,
    test_type TEXT NOT NULL CHECK(test_type IN ('vih', 'sifilis', 'hepatitis', 'clamidia', 'general')),
    result TEXT NOT NULL CHECK(result IN ('negative', 'positive', 'pending')),
    date TEXT NOT NULL,
    institution TEXT NOT NULL,
    is_encrypted INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  -- Migrar datos existentes
  INSERT INTO health_cards SELECT * FROM health_cards_old;

  -- Eliminar tabla vieja
  DROP TABLE health_cards_old;
`);

db.pragma('foreign_keys = ON');
db.close();

console.log('✅ Migración completada: test_type ahora acepta clamidia y general');
