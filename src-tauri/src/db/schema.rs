pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS rma_requests (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL,
    order_number TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    item_title TEXT NOT NULL,
    item_sku TEXT NOT NULL,
    return_reason TEXT NOT NULL,
    customer_photo_url TEXT,
    refund_amount REAL NOT NULL,
    carrier_tracking_number TEXT,
    shipping_label_pdf_path TEXT,
    status TEXT CHECK(status IN ('pending_review', 'label_issued', 'in_transit', 'received_restocked', 'refunded', 'rejected')) DEFAULT 'pending_review',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS label_purchases (
    id TEXT PRIMARY KEY,
    rma_id TEXT NOT NULL REFERENCES rma_requests(id) ON DELETE CASCADE,
    carrier TEXT NOT NULL,
    service_level TEXT NOT NULL,
    cost REAL NOT NULL,
    tracking_code TEXT NOT NULL UNIQUE,
    purchased_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_rma_status ON rma_requests(status, created_at DESC);
"#;
