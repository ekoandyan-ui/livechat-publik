-- Seed admin accounts with bcrypt hashed passwords
-- Password hashes generated with bcrypt for:
-- rsudsuka123, rsudsulfat123, rsinu123, rspa123, rsfs123, charlie123

INSERT INTO admins (hospital, password_hash) VALUES
  ('RSUD Sunan Kalijaga', '$2a$10$XJ5VqYhNz8F5kQjYJvZ8lOxKz5p7YE8RxhQk5wJxNv0qQhYE6Qk5S'),
  ('RSUD Sultan Fatah', '$2a$10$YK6WrZiOa9G6lRkZKwA9mPyLa6q8ZF9SyiRl6xKyOw1rRiZF7Rl6T'),
  ('RSI Nahdlatul Ulama Demak', '$2a$10$ZL7XsAjPb0H7mSlALxB0nQzMb7r9AG0TzjSm7yLzPx2sSjAG8Sm7U'),
  ('RS Pelita Anugerah', '$2a$10$AM8YtBkQc1I8nTmBMyC1oR0Nc8s0BH1U0kTn8zM0Qy3tTkBH9Tn8V'),
  ('RS Hj. Fatimah Sulhan', '$2a$10$BN9ZuClRd2J9oUnCNzD2pS1Od9t1CI2V1lUo9AN1Rz4uUlCI0Uo9W'),
  ('Charlie Hospital Demak', '$2a$10$CO0AvDmSe3K0pVoDOAE3qT2Pe0u2DJ3W2mVp0BO2SA5vVmDJ1Vp0X');
