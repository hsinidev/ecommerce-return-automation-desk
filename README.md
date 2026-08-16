# RMA Coral — E-Commerce Return & Refund Automation Desk

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-37-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Reverse logistics operations command center that automates customer return requests, generates prepaid return labels, validates return reasons, and streamlines restock decisions.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/37-ecommerce-return-automation-desk/issues)

</div>

---

## ⚡ Overview

**RMA Coral — E-Commerce Return & Refund Automation Desk (`37-ecommerce-return-automation-desk`)** is an enterprise-grade desktop automation application designed for **E-Commerce Logistics, Reverse Supply Chain, Return Merchandise Authorization (RMA)**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: RMA Coral (Return Package Arrow & Refund Gauge)
- **Base Canvas (`bg-base`)**: `#0a0405` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#14080b` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#f43f5e` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- 📦 Automated RMA Label Generation: Generates PDF return shipping labels with tracking barcodes in sub-100ms.
- 🔍 Fraud & Abuse Heuristic: Identifies habitual returners, wardrobing patterns, and empty-box claim risks.
- 🔄 Warehouse Restock Workflow: 1-click inspection routing to Restock, Refurbish, Liquidate, or Recycle.
- 💰 Instant Refund Dispatch: Integrates with Stripe/Shopify to release customer funds upon carrier first-scan.
- 📦 Standalone Offline Workspace: Local SQLite tracking ensuring uninterrupted warehouse operations.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `return_requests` | RMA IDs, customer emails, order numbers, return reasons, and current logistics statuses |
| `return_items` | Item SKUs, product names, quantities, condition assessments, and disposition decisions |
| `shipping_labels` | Tracking numbers, shipping carrier codes, label PDF paths, and transit statuses |
| `refund_transactions` | Refund amounts, payment processors, gateway transaction IDs, and settlement logs |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_rma_queue` | Loads pending return requests, inspection pipeline, and transit telemetry |
| `approve_return_request` | Authorizes return merchandise and generates shipping label |
| `process_warehouse_inspection` | Records physical item inspection and triggers refund payout |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/37-ecommerce-return-automation-desk/dist/
├── desktop/
│   └── 37-ecommerce-return-automation-desk.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/37-ecommerce-return-automation-desk dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/37-ecommerce-return-automation-desk tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/37-ecommerce-return-automation-desk build
# Output will be located in apps/37-ecommerce-return-automation-desk/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/37-ecommerce-return-automation-desk exec tauri build --no-bundle
# Output standalone executable will be located in apps/37-ecommerce-return-automation-desk/dist/desktop/37-ecommerce-return-automation-desk.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/37-ecommerce-return-automation-desk](https://github.com/hsinidev/37-ecommerce-return-automation-desk)
- **License**: MIT License — Free for commercial and private use.
