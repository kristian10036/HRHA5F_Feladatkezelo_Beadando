-- PostgreSQL séma a Feladatkezelő alkalmazáshoz
-- A backend fejlesztői módban automatikusan létrehozza a táblákat,
-- de a beadandó követelmény miatt külön SQL sémafájl is jár a projekthez.

CREATE TYPE taskstatus AS ENUM ('teendo', 'folyamatban', 'kesz');
CREATE TYPE taskpriority AS ENUM ('alacsony', 'kozepes', 'magas');

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    status taskstatus NOT NULL DEFAULT 'teendo',
    priority taskpriority NOT NULL DEFAULT 'kozepes',
    due_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);
