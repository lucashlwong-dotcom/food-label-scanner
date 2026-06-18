# Food Label Scanner

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**Version: 0.7.5**

智慧食品標籤掃描 App — 支援條碼多源查詢、多張標籤 OCR 合併，以及 Windows 本地 LLM 結構化輸出（香港繁體）。

Cross-platform React Native / Expo app (iOS + Android).

## Features

- **Channel A (Barcode)**: EAN-13 / UPC scan → Open Food Facts (+ CN fallback) → UPCitemdb
- **Channel B (OCR)**: Multi-shot label capture (up to 6 photos) → Windows stitch + EasyOCR + Ollama LLM
- On-device ML Kit fallback when the analysis server is unreachable
- Scan history (local persist, up to 100 records)
- Bilingual UI (Traditional Chinese / English)

## Documentation

| File | Description |
|------|-------------|
| [APP_OVERVIEW.md](./APP_OVERVIEW.md) | Full feature list, architecture, progress & roadmap |
| [DEVELOPMENT.md](./DEVELOPMENT.md) | Dev environment setup |
| [TESTING.md](./TESTING.md) | Testing guide |
| [VERIFICATION_GUIDE.md](./VERIFICATION_GUIDE.md) | Device verification steps |
| [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | Original MVP summary (v0.1.0 era) |

## Tech Stack

- React Native 0.85 · Expo SDK 56 · TypeScript
- expo-router · react-native-vision-camera · ML Kit Text Recognition
- @tanstack/react-query · zustand + AsyncStorage
- Windows backend (optional): FastAPI + EasyOCR + Ollama @ `:8084`

## Quick Start

```bash
npm install
npm start          # Metro on :8082

# iOS dev build (requires Mac + Xcode)
npx expo run:ios

# Android dev build
npx expo run:android
```

> ⚠️ Requires a **development build** — Expo Go cannot run ML Kit / Vision Camera native modules.

### Optional: Windows OCR Server

See [APP_OVERVIEW.md § Deployment](./APP_OVERVIEW.md#8-部署与运维) for `stitch_service.py` setup on a LAN GPU machine (`:8084`).

## License

MIT — see [LICENSE](./LICENSE).
