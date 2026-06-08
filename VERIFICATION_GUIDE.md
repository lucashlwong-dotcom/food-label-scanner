# 驗證指引 / Verification Guide

## ✅ Prebuild 成功 / Prebuild Completed

Native 專案已經成功生成：
- ✅ `android/` - Android 專案
- ✅ `ios/` - iOS 專案（CocoaPods 已安裝）

## 下一步：建置同測試 / Next Steps: Build and Test

### 選項 1：iOS 測試（需要 Mac + Xcode）

```bash
# 1. 開啟 iOS 專案
cd food-label-scanner
open ios/foodlabelscanner.xcworkspace

# 或者直接執行
npx expo run:ios
```

**測試裝置選擇：**
- 模擬器：可以測試 UI，但**相機功能唔work**
- 實機：完整測試（推薦）

### 選項 2：Android 測試

```bash
# 1. 確保 Android Studio 同 Android SDK 已安裝
# 2. 啟動 Android 模擬器或連接實機

# 3. 執行
npx expo run:android
```

**測試裝置選擇：**
- 模擬器：可以測試 UI，但**相機功能唔work**
- 實機：完整測試（推薦）

## 驗證 Checklist

### 基本功能驗證 / Basic Functionality

- [ ] **App 啟動成功**
  - 冇 crash
  - 首頁正常顯示
  - Tab 導航正常

- [ ] **相機權限**
  - 首次進入掃描頁面會請求相機權限
  - 權限文案顯示中英文說明
  - 授予權限後相機正常啟動

- [ ] **UI 響應**
  - 所有按鈕可點擊
  - 頁面切換流暢
  - 冇明顯 lag

### 通道 A：條碼掃描驗證 / Channel A: Barcode Test

需要**實機**測試。

**測試步驟：**
1. 點擊「開始掃描 Start Scanning」
2. 對準 Nutella 包裝嘅條碼（`3017624010701`）
3. 等待 1-2 秒自動偵測

**預期結果：**
- [ ] 條碼成功偵測
- [ ] 顯示「處理中... Processing...」
- [ ] 跳轉去結果頁面
- [ ] 顯示產品名稱：Nutella
- [ ] 顯示品牌：Ferrero
- [ ] 顯示營養成分（如果 API 返回）
- [ ] 顯示配料清單
- [ ] 記錄保存到歷史

**如果失敗：**
- 檢查網絡連接（需要訪問 world.openfoodfacts.org）
- 檢查 console logs 查看錯誤
- 確認條碼清晰可見

### 通道 B：OCR 驗證 / Channel B: OCR Test

需要**實機**測試。

**測試步驟：**
1. 點擊「開始掃描 Start Scanning」
2. 對準一個有中英文配料表嘅產品（避開條碼區域）
3. 等待 2-3 秒 OCR 處理

**預期結果：**
- [ ] OCR 成功辨識文字
- [ ] 顯示「處理中... Processing...」
- [ ] 跳轉去結果頁面
- [ ] 顯示「OCR 辨識結果 OCR Result」
- [ ] 辨識到嘅文字清晰顯示
- [ ] 文字區塊列表正確顯示
- [ ] 記錄保存到歷史

**如果失敗：**
- 檢查光線是否充足
- 確保文字清晰、冇反光
- 檢查 console logs 查看 ML Kit 錯誤
- 嘗試另一個產品

### 掃描歷史驗證 / History Test

- [ ] 完成至少 2 次掃描（條碼 + OCR）
- [ ] 去到「歷史 History」tab
- [ ] 所有掃描記錄正確顯示
- [ ] 點擊記錄可以查看詳情
- [ ] 可以刪除單一記錄
- [ ] 可以清除全部記錄
- [ ] 關閉 app 後重啟，歷史仍然存在（持久化）

## 已知問題排查 / Troubleshooting

### 問題 1：相機黑屏 / Black Screen

**可能原因：**
- 權限未授予
- 裝置冇相機（模擬器）
- vision-camera 初始化失敗

**解決方法：**
1. 檢查相機權限
2. 用實機測試
3. 檢查 console logs

### 問題 2：條碼掃描唔work / Barcode Not Detected

**可能原因：**
- 條碼損壞或模糊
- ML Kit barcode scanner 未正確初始化
- Frame processor 錯誤

**解決方法：**
1. 嘗試其他產品嘅條碼
2. 檢查 console logs
3. 確認 `android/gradle.properties` 同 `ios/Podfile` 有設定 `barcodeScanning: true`

### 問題 3：OCR 辨識失敗 / OCR Not Working

**可能原因：**
- ML Kit text recognition 未正確初始化
- 文字太細或模糊
- 光線不足

**解決方法：**
1. 確保光線充足
2. 嘗試較大字體嘅文字
3. 檢查 console logs
4. 確認 `android/gradle.properties` 同 `ios/Podfile` 有設定 `textRecognition: true, textRecognitionChinese: true`

### 問題 4：API 查詢失敗 / API Query Failed

**可能原因：**
- 冇網絡連接
- Open Food Facts 服務暫時不可用
- Rate limit 限制

**解決方法：**
1. 檢查網絡連接
2. 等待幾秒後重試
3. 檢查 console 嘅 API 錯誤訊息

### 問題 5：App Crash

**解決方法：**
1. 檢查 crash logs（Xcode / Android Studio）
2. 確認所有依賴版本兼容
3. 嘗試清理 build：
```bash
cd ios && rm -rf Pods Podfile.lock && pod install && cd ..
cd android && ./gradlew clean && cd ..
```

## Console Logs 檢查 / Check Console Logs

**iOS（Xcode）：**
- 開啟 Xcode
- Window → Devices and Simulators
- 選擇裝置
- 查看 Console

**Android：**
```bash
adb logcat | grep -i "foodlabelscanner"
```

**Metro Bundler：**
```bash
# 終端會顯示所有 console.log / console.error
```

## 成功標準 / Success Criteria

MVP (v0.1.0) 通過條件：

✅ **必須全部通過：**
1. App 正常啟動，冇 crash
2. 相機權限正常請求同授予
3. 至少一次條碼掃描成功（例如 Nutella）
4. 至少一次 OCR 掃描成功（中文或英文配料表）
5. 掃描歷史正常保存同讀取
6. 所有主要 UI 畫面正常顯示
7. Tab 導航正常

## 驗證完成後 / After Verification

如果所有測試通過：

1. 更新 README.md 加入測試結果
2. 截圖保存測試畫面
3. 記錄測試裝置資訊：
   - 裝置型號
   - OS 版本
   - App 版本（v0.1.0）
   - 測試日期

4. 如果有發現 bug：
   - 記錄詳細重現步驟
   - 保存 logs
   - 記錄到 GitHub Issues（如果有）

## 下一步開發 / Next Development Phase

驗證完成後，可以開始 v0.2.0 開發：
- [ ] GPT-4o 後處理校正
- [ ] 風險評分引擎
- [ ] 個人健康檔案
- [ ] 更多測試覆蓋

---

**App Version**: v0.1.0  
**Build Date**: 2026-06-08  
**Min iOS**: 15.1  
**Min Android**: API 26
