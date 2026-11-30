CREATE TABLE IF NOT EXISTS subscriptions (
  id TEXT PRIMARY KEY NOT NULL,
  endpoint TEXT NOT NULL,
  subscription_json TEXT NOT NULL,
  time_zone TEXT NOT NULL,
  language TEXT NOT NULL,
  send_time TEXT NOT NULL,
  next_send_at INTEGER NOT NULL,
  last_sent_date TEXT,
  retry_count INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS subscriptions_due_idx ON subscriptions(next_send_at);
