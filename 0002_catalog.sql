CREATE TABLE catalog (id INTEGER PRIMARY KEY, revision INTEGER NOT NULL, data TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE photos (id TEXT PRIMARY KEY, bytes BLOB NOT NULL);
