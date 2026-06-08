# Development Guide

## 專案結構 / Project Structure

```
food-label-scanner/
├── app/                          # Expo Router screens
│   ├── _layout.tsx               # Root layout + React Query provider
│   ├── index.tsx                 # Home screen
│   ├── scan.tsx                  # Camera scan screen
│   ├── result.tsx                # Result display screen
│   └── history.tsx               # Scan history screen
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── CameraView.tsx
│   │   ├── ResultCard.tsx
│   │   └── IngredientList.tsx
│   ├── hooks/                    # Custom React hooks
│   │   └── useScanner.ts         # Scanner frame processor hook
│   ├── services/                 # Business logic services
│   │   ├── openFoodFacts.ts      # Open Food Facts API client
│   │   └── scanController.ts     # Dual-channel scan controller
│   ├── store/                    # Zustand state management
│   │   └── historyStore.ts       # Scan history store
│   ├── types/                    # TypeScript type definitions
│   │   └── product.ts
│   └── constants/                # App constants
│       └── version.ts
├── android/                      # Android native configuration
│   └── gradle.properties         # ML Kit models config
├── ios/                          # iOS native configuration
│   └── Podfile                   # ML Kit models config
├── app.config.ts                 # Expo app configuration
├── package.json
└── README.md
```

## 開發流程 / Development Workflow

### 1. 安裝依賴 / Install Dependencies

```bash
npm install
```

### 2. 啟動開發伺服器 / Start Development Server

⚠️ **重要：** 此專案使用 native modules（vision-camera + ML Kit），**無法使用 Expo Go**。必須使用 dev build。

```bash
npm start
```

### 3. 建置 dev build / Build Dev Client

#### iOS（需要 Mac + Xcode）

```bash
# Generate native iOS project
npx expo prebuild -p ios

# Install iOS dependencies
cd ios && pod install && cd ..

# Run on iOS simulator or device
npx expo run:ios
```

#### Android

```bash
# Generate native Android project
npx expo prebuild -p android

# Run on Android emulator or device
npx expo run:android
```

## 測試流程 / Testing Workflow

### 通道 A：條碼掃描測試 / Channel A: Barcode Test

1. 開啟掃描畫面
2. 對準一件有條碼嘅產品（例如 Nutella `3017624010701`）
3. 系統會自動偵測條碼並查詢 Open Food Facts
4. 成功後會顯示產品資料（名稱、品牌、營養成分、配料等）

### 通道 B：OCR 掃描測試 / Channel B: OCR Test

1. 開啟掃描畫面
2. 對準一個冇條碼或者條碼查唔到嘅產品嘅配料表
3. 系統會自動 fallback 去 OCR 模式
4. 辨識中英文配料文字並顯示結果

### 測試重點 / Test Points

- ✅ 相機權限請求
- ✅ 條碼掃描（EAN-13, UPC-A 等）
- ✅ OCR 文字辨識（中文 + 英文）
- ✅ Open Food Facts API 查詢
- ✅ 掃描歷史本地儲存
- ✅ 畫面導航
- ✅ 錯誤處理

## ML Kit 模型設定 / ML Kit Model Configuration

為咗控制 app size，我哋只啟用需要嘅 ML Kit 模型：

- ✅ Text Recognition (Latin + Chinese)
- ✅ Barcode Scanning
- ❌ Face Detection
- ❌ Pose Detection
- ❌ Object Detection

修改設定：
- Android: `android/gradle.properties`
- iOS: `ios/Podfile`

## API Rate Limits

### Open Food Facts API

- **Product lookup**: 15 req/min per IP
- **Search**: 10 req/min per IP
- 已實作 4 秒 throttle

## 已知限制 / Known Limitations

1. **必須使用 dev build**：Expo Go 不支援 native camera modules
2. **相機測試只能喺真機**：模擬器冇相機
3. **OCR 結果未經校正**：未連接 GPT-4o 後處理（留待 v0.2.0）
4. **未實作風險評分**：未有配料風險分析引擎（留待 v0.2.0）
5. **iOS 需要 Mac + Xcode**：唔可以喺 Windows/Linux build iOS

## Troubleshooting

### 相機權限問題 / Camera Permission Issues

檢查 `app.config.ts` 確保設定咗：
- iOS: `NSCameraUsageDescription`
- Android: `CAMERA` permission

### ML Kit 模型下載失敗 / ML Kit Model Download Failed

第一次啟動 app 時，Android 會自動下載 ML Kit models（如果設定 `ocrUseBundled: false`）。確保：
- 裝置有網絡連接
- 或者改用 bundled models（改 `gradle.properties`）

### Vision Camera 錯誤 / Vision Camera Errors

參考官方文檔：https://react-native-vision-camera.com/docs/guides/troubleshooting

## 下一步開發 / Next Steps (v0.2.0)

- [ ] 連接 GPT-4o API 做 OCR 後處理校正
- [ ] 實作配料風險評分引擎（參考 EWG 演算法）
- [ ] 加入個人健康檔案（過敏原、慢性病）
- [ ] 本地化數據庫（香港食安中心數據）
- [ ] 優化 OCR 圖像預處理
- [ ] 加入產品搜尋功能

## 版本歷史 / Version History

- **v0.1.0** (2026-06-08): MVP - 雙通道掃描（條碼 + OCR）
