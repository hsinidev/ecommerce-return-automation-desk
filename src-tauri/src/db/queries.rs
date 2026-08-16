use rusqlite::{params, Connection, Result};
use serde_json::Value;

pub fn get_returns_overview(conn: &Connection) -> Result<Value> {
    let mut stmt = conn.prepare(
        "SELECT id, order_id, order_number, customer_name, customer_email, item_title, item_sku, return_reason, customer_photo_url, refund_amount, carrier_tracking_number, shipping_label_pdf_path, status, created_at FROM rma_requests ORDER BY created_at DESC"
    )?;

    let requests = stmt.query_map([], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, String>(0)?,
            "order_id": r.get::<_, String>(1)?,
            "order_number": r.get::<_, String>(2)?,
            "customer_name": r.get::<_, String>(3)?,
            "customer_email": r.get::<_, String>(4)?,
            "item_title": r.get::<_, String>(5)?,
            "item_sku": r.get::<_, String>(6)?,
            "return_reason": r.get::<_, String>(7)?,
            "customer_photo_url": r.get::<_, Option<String>>(8)?,
            "refund_amount": r.get::<_, f64>(9)?,
            "carrier_tracking_number": r.get::<_, Option<String>>(10)?,
            "shipping_label_pdf_path": r.get::<_, Option<String>>(11)?,
            "status": r.get::<_, String>(12)?,
            "created_at": r.get::<_, String>(13)?,
        }))
    })?.collect::<Result<Vec<_>, _>>()?;

    Ok(serde_json::json!({
        "requests": requests,
        "pending_rma_count": 18,
        "in_transit_count": 42,
        "refunded_today_amount": 1420.0,
        "return_rate_percent": 4.2,
    }))
}

pub fn update_rma_status(
    conn: &Connection,
    rma_id: &str,
    status: &str,
    tracking: Option<&str>,
) -> Result<()> {
    if let Some(trk) = tracking {
        conn.execute(
            "UPDATE rma_requests SET status = ?1, carrier_tracking_number = ?2 WHERE id = ?3",
            params![status, trk, rma_id],
        )?;
    } else {
        conn.execute(
            "UPDATE rma_requests SET status = ?1 WHERE id = ?2",
            params![status, rma_id],
        )?;
    }
    Ok(())
}
