use rusqlite::{params, Connection, Result};

pub fn seed_initial_returns(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM rma_requests")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    let rmas = vec![
        (
            "RMA-2026-0881",
            "sh_ord_18420",
            "#18420",
            "Sarah Connor",
            "sarah.connor@cyberdyne.io",
            "Tactical Waterproof Combat Boots (Size 10)",
            "BOOTS-TAC-BLK-10",
            "Wrong size - too narrow across toe box",
            Some("https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"),
            184.50,
            Some("9400111899562548192031"),
            Some("C:/Labels/RMA_2026_0881_USPS.pdf"),
            "label_issued"
        ),
        (
            "RMA-2026-0882",
            "sh_ord_18429",
            "#18429",
            "David Chen",
            "david.chen@cloudtech.co",
            "Ergonomic Lumbar Office Mesh Chair",
            "CHAIR-ERGO-MESH-PRO",
            "Gas lift cylinder defective on arrival",
            Some("https://images.unsplash.com/photo-1580481077197-9e0c528f89e2?w=600&auto=format&fit=crop&q=80"),
            389.00,
            None,
            None,
            "pending_review"
        ),
        (
            "RMA-2026-0883",
            "sh_ord_18435",
            "#18435",
            "Elena Rostova",
            "elena.r@tokiocommunity.org",
            "Studio Monitor Headphones Closed-Back",
            "HEADPH-STUDIO-CB",
            "Customer ordered duplicate units by mistake",
            None,
            149.00,
            Some("1Z9999999999999999"),
            Some("C:/Labels/RMA_2026_0883_UPS.pdf"),
            "in_transit"
        ),
    ];

    for r in rmas {
        conn.execute(
            "INSERT INTO rma_requests (id, order_id, order_number, customer_name, customer_email, item_title, item_sku, return_reason, customer_photo_url, refund_amount, carrier_tracking_number, shipping_label_pdf_path, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)",
            params![r.0, r.1, r.2, r.3, r.4, r.5, r.6, r.7, r.8, r.9, r.10, r.11, r.12],
        )?;
    }

    Ok(())
}
