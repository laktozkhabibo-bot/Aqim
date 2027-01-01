-- One row for each report. `reason` is the position in the app's list (reportReasons).
-- To act on one, set `action` to 'delete', 'remove' or 'close'; the server does it within ten minutes.
CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY,
  at TEXT NOT NULL,
  code TEXT NOT NULL,
  session TEXT NOT NULL,
  reporter TEXT NOT NULL,
  member TEXT NOT NULL,
  name TEXT NOT NULL,
  message INTEGER,
  text TEXT,
  reason INTEGER NOT NULL,
  action TEXT CHECK (action IN ('delete', 'remove', 'close')),
  done_at TEXT
);
