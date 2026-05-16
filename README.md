# 🌌 Cosmic Streams: Full-Stack Stellar Payment Streaming

Cosmic Streams is a production-grade, decentralized payment streaming platform built on the Stellar network. It utilizes Soroban smart contracts for trustless value flow and a modern React frontend for real-time visualization.

## 🚀 Features

- **Soroban Smart Contracts**: Rust-based contracts for secure, on-chain stream management.
- **Real-Time Visualization**: High-performance Canvas-based "Stardust" flow engine.
- **Express Backend**: Off-chain metadata layer for stream tracking and user profiles.
- **Wallet Integration**: Native support for Freighter wallet and Soroban RPC.
- **Docker Ready**: Easy deployment with Docker Compose.

## 📁 Project Structure

```text
cosmic-streams/
├── contracts/          # Soroban Rust contracts
│   └── stream_contract/src/lib.rs
├── backend/            # Express.js API
│   ├── server.js
│   └── Dockerfile
├── frontend/           # Vite + React App
│   ├── src/components/ # Visualizer, StreamCard, Layout
│   ├── src/utils/      # Stellar & Soroban helpers
│   └── Dockerfile
├── docker-compose.yml  # Orchestration
└── README.md           # This file
```

## 🛠️ Quick Start

### Using Docker (Recommended)
```bash
docker-compose up --build
```

### Manual Setup

#### 1. Backend
```bash
cd backend && npm install && npm start
```

#### 2. Frontend
```bash
cd frontend && npm install && npm run dev
```

#### 3. Smart Contract
```bash
cd contracts/stream_contract
cargo build --target wasm32-unknown-unknown --release
```

## 📜 Smart Contract API

- `create_stream(sender, recipient, token, amount, duration)`: Initiates a new cosmic flow.
- `withdraw(stream_id)`: Claims accrued tokens for the recipient.
- `get_stream(stream_id)`: Returns the current state of a stream.

---

*Part of the Stellar Drips Wave Initiative.*
