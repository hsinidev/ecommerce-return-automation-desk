# E-Commerce Return Merchandise & Prepaid Label Desk (`37-ecommerce-return-automation-desk`)

**Application ID**: `37`  
**Domain**: E-Commerce Logistics, Reverse Logistics, Return Merchandise Authorization (RMA) & Shipping Labels  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Amber Logistics (Reverse Logistics & Return Studio)"
Designed to feel like a high-volume warehouse returns and customer support terminal, featuring industrial amber-yellow accents, dark iron surfaces, photo damage inspection zooms, and 1-click printable shipping label drawers.

- **Primary Color Palette**:
  - `bg-base`: `#06070a` (Deep Warehouse Obsidian)
  - `surface-logistics`: `#0e1017` (Dark Logistics Container)
  - `surface-card`: `#161a26` (Elevated RMA & Package Card)
  - `accent-amber`: `#d97706` (Primary Reverse Logistics Amber)
  - `accent-yellow`: `#eab308` (Inspection Required Caution)
  - `accent-emerald`: `#10b981` (Return Received & Refunded Green)
  - `accent-rose`: `#ef4444` (Fraudulent Return / Damaged by User Alert)
  - `border-logistics`: `#242c3f` (Subtle 1px Iron Grid Line)
  - `text-primary`: `#fefce8` (Clean Pale Amber White)
  - `text-secondary`: `#94a3b8` (Muted Steel Gray)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace Shipping Font: `JetBrains Mono` (for tracking numbers `9400111899562548`, RMA codes `RMA-2026-8819`, and refund dollar amounts `$184.50`)
  - Label Badges: Scannable barcode style badges with carrier logos (USPS, FedEx, UPS)

- **Window Layout & Structure (RMA Terminal & Label Station)**:
  - **Zone 1 (Top Returns Velocity & Cost Hero Bar - 72px fixed)**:
    - Reverse Logistics KPIs: Pending RMA Requests (`18`), Returns in Transit (`42`), Total Refunded Today (`$1,420.00`), Return Rate (`4.2% - Healthy < 6%`).
    - Quick Action: `➕ Create Manual RMA`, `⚡ Auto-Approve Eligible Returns & Buy Labels`.
  - **Zone 2 (Left Inbound Return Requests Stream - 460px fixed)**:
    - RMA Rows: Customer Name, Order #, Return Reason (`"Wrong Size Ordered"`, `"Defective on Arrival"`), Uploaded Customer Photo Thumbnail, Item Value, and Policy Compliance Pill (`Within 30-Day Window`).
  - **Zone 3 (Right Prepaid Shipping Label & Refund Studio - Fluid Flex-1)**:
    - Photo Inspection Zoom: High-res viewer to inspect customer damage photos with AI flaw detection.
    - 1-Click Shipping Label Generator: Auto-buys discounted USPS/UPS return label via EasyPost/ShipStation and renders printable PDF barcode.
    - 1-Click Refund & Restock: Executes refund on Shopify/Stripe and updates warehouse inventory levels.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
Processing e-commerce customer returns manually takes 10+ minutes per ticket. Support agents have to check purchase dates, verify photos, log into shipping portals (EasyPost/FedEx) to manually generate prepaid labels, and switch to Shopify to issue refunds.

### Operational Solution
A native desktop return desk that integrates with Shopify and WooCommerce, evaluates returns against corporate return policies in Rust, auto-purchases discounted return shipping labels via EasyPost/ShipStation, emails customers prepaid label PDFs, and issues refunds upon carrier scan.

```mermaid
graph TD
    A["Customer Return Request (Shopify / Webhook)"] --> B["Rust RMA Policy Validator"]
    B --> C{"Within 30-Day Return Window?"}
    C -->|"Yes"| D["Auto-Purchase Prepaid Return Label (EasyPost API)"]
    C -->|"No / Damaged Item"| E["Hold for Photo Inspection Review"]
    D --> F["Generate PDF Label & Barcode"]
    F --> G["Dispatch Return Label PDF to Customer via Email"]
    G --> H["Local SQLite RMA Store"]
    H --> I["React 19 Amber Logistics Deck"]
    I -->|"Warehouse Scans Return Barcode"| J["Execute Shopify Refund & Restock Inventory"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: returns_desk.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS rma_requests (
    id TEXT PRIMARY KEY,                       -- e.g. "RMA-2026-0881"
    order_id TEXT NOT NULL,                    -- Shopify Order ID
    order_number TEXT NOT NULL,                -- e.g. "#1042"
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    item_title TEXT NOT NULL,
    item_sku TEXT NOT NULL,
    return_reason TEXT NOT NULL,               -- e.g. "wrong_size", "defective", "not_as_described"
    customer_photo_url TEXT,
    refund_amount REAL NOT NULL,
    carrier_tracking_number TEXT,
    shipping_label_pdf_path TEXT,
    status TEXT CHECK(status IN ('pending_review', 'label_issued', 'in_transit', 'received_restocked', 'refunded', 'rejected')) DEFAULT 'pending_review',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS label_purchases (
    id TEXT PRIMARY KEY,                       -- EasyPost Shipment ID
    rma_id TEXT NOT NULL REFERENCES rma_requests(id) ON DELETE CASCADE,
    carrier TEXT NOT NULL,                     -- "USPS", "UPS", "FedEx"
    service_level TEXT NOT NULL,               -- "GroundAdvantage", "Priority"
    cost REAL NOT NULL,
    tracking_code TEXT NOT NULL UNIQUE,
    purchased_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_rma_status ON rma_requests(status, created_at DESC);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct RmaItemDTO {
    pub id: String,
    pub order_number: String,
    pub customer_name: String,
    pub item_title: String,
    pub reason: String,
    pub refund_amount: f64,
    pub tracking_number: Option<String>,
    pub status: String,
}

#[command]
pub async fn get_pending_returns() -> Result<Vec<RmaItemDTO>, String> {
    // Queries SQLite returning active return requests
    Ok(vec![])
}

#[command]
pub async fn generate_return_shipping_label(rma_id: String, carrier: String) -> Result<String, String> {
    // Purchases discounted label via EasyPost API and saves PDF to local storage
    Ok("C:/Labels/RMA_2026_0881_USPS.pdf".into())
}

#[command]
pub async fn execute_shopify_refund(rma_id: String, restock_item: bool) -> Result<bool, String> {
    // Issues refund via Shopify Admin API and marks item restocked
    Ok(true)
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface RmaItem {
  id: string;
  order_number: string;
  customer_name: string;
  item_title: string;
  reason: string;
  refund_amount: number;
  tracking_number: string | null;
  status: 'pending_review' | 'label_issued' | 'in_transit' | 'received_restocked' | 'refunded' | 'rejected';
}
```

---

## 🌐 5. External APIs, Shipping Carriers & E-Commerce Gateways

| Service | Protocol | Endpoint | Auth Mechanism |
| :--- | :--- | :--- | :--- |
| **EasyPost Shipping API** | HTTPS REST | `POST https://api.easypost.com/v2/shipments` | `Basic {EASYPOST_API_KEY}` |
| **ShipStation API v1** | HTTPS REST | `POST https://ssapi.shipstation.com/shipments/createlabel` | `Basic {SS_KEY}:{SS_SECRET}` |
| **Shopify Refunds API** | HTTPS GraphQL | `POST /admin/api/2024-04/graphql.json` (refundCreate) | `Bearer {SHOPIFY_TOKEN}` |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [EasyPost Create Return Label](https://www.easypost.com/docs/api#shipments) - *Generating return labels*
- [Shopify GraphQL Refund API](https://shopify.dev/docs/api/admin-graphql/latest/mutations/refundCreate) - *Issuing refunds & restocking*
- [ShipStation API Reference](https://www.shipstation.com/docs/api/) - *Reverse logistics endpoints*

### Reference GitHub Repositories
- [EasyPost/easypost-node](https://github.com/EasyPost/easypost-node) - *EasyPost API patterns*
- [Shopify/shopify-api-node](https://github.com/Shopify/shopify-api-node) - *Shopify Admin SDK*

### Realistic Return Merchandise Mock Payload (`test_data/rma_request.json`)
```json
{
  "rma_id": "RMA-2026-0881",
  "order_number": "#18420",
  "customer": {
    "name": "Sarah Connor",
    "email": "sarah.connor@cyberdyne.io",
    "shipping_address": "123 Cyber Way, Los Angeles, CA 90001"
  },
  "item": {
    "title": "Tactical Waterproof Combat Boots (Size 10)",
    "sku": "BOOTS-TAC-BLK-10",
    "price": 184.50
  },
  "return_details": {
    "reason": "Wrong size - too narrow across toe box",
    "within_policy": true,
    "photo_attached": true
  },
  "label_details": {
    "carrier": "USPS Ground Advantage Return",
    "tracking_number": "9400111899562548192031",
    "cost": 4.82,
    "label_pdf_url": "C:/Labels/RMA_2026_0881_USPS.pdf"
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Multi-Carrier Shipping Engine in Rust**:
  - Connect to EasyPost and ShipStation APIs to calculate rates and buy return labels.
  - Download and cache printable 4x6 thermal PDF shipping labels.
- [ ] **Phase 2: Automated RMA Policy Evaluator**:
  - Verify purchase dates against standard 30-day return policy windows in SQLite.
  - Auto-approve eligible standard returns without requiring human intervention.
- [ ] **Phase 3: Amber Logistics React 19 Frontend**:
  - Build reverse logistics deck with photo inspection modal and return status filters.
  - Implement 1-click printable label drawer with barcode rendering.
- [ ] **Phase 4: Direct Shopify / WooCommerce Refund Trigger**:
  - Execute API refund transactions and update inventory restock counts with 1 click.
- [ ] **Phase 5: Automated Customer Email Dispatcher**:
  - Email prepaid return label PDF and return instructions to customer via SMTP.
- [ ] **Phase 6: Reverse Logistics Analytics**:
  - Track return rate percentages and identify frequently returned defective SKUs.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Label Generation Speed**: USPS/UPS return label purchased and rendered in `< 1.8 seconds`.
- **Memory Footprint**: `< 46 MB` RAM in active return processing mode.
- **Refund Safety**: 100% confirmation modal preventing duplicate refund API calls.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/37-ecommerce-return-automation-desk/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`37-ecommerce-return-automation-desk.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
