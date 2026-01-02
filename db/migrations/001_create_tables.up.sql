CREATE TABLE sessions (
  id BIGSERIAL PRIMARY KEY,
  session_id TEXT NOT NULL UNIQUE,
  patient_name TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  hospital TEXT NOT NULL,
  doctor TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE messages (
  id BIGSERIAL PRIMARY KEY,
  session_id TEXT NOT NULL,
  sender TEXT NOT NULL, -- 'PASIEN' or 'ADMIN'
  message TEXT NOT NULL,
  file_url TEXT,
  file_type TEXT,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  room_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE admins (
  id BIGSERIAL PRIMARY KEY,
  hospital TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);

CREATE INDEX idx_messages_session_id ON messages(session_id);
CREATE INDEX idx_messages_published ON messages(room_published, published);
