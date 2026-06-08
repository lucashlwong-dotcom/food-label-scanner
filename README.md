# Food Label Scanner

Version: **0.1.0**

智慧食品標籤掃描 App，支援條碼查詢同實時 OCR 解析中英文配料表。

## Features

- **通道 A（Barcode）**: 掃描 EAN-13 / UPC 條碼，查詢 Open Food Facts 資料庫
- **通道 B（OCR）**: 實時 ML Kit OCR，解析中英文配料表
- 掃描歷史本地儲存
- Cross-platform（iOS + Android）

## Tech Stack

- React Native + Expo SDK
- TypeScript + expo-router
- react-native-vision-camera + ML Kit
- @tanstack/react-query
- zustand + persist

## Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for iOS (requires Mac + Xcode)
npx expo prebuild -p ios
npx expo run:ios

# Build for Android
npx expo prebuild -p android
npx expo run:android
```

## Note

⚠️ 需要使用 **dev build**，Expo Go 無法運行 ML Kit native module。

## License

MIT
