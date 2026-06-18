# Food Label Scanner — 應用程式說明

> **最後更新**：2026-06-16（HKT）  
> **App 版本**：v0.7.5  
> **Windows Server 版本**：v2.2.1（`stitch_service.py` @ `:8084`）  
> **開發者**：Lucas · Jarvis Workspace  
> **平台**：iOS（實機為主）· Android（支援中）· Windows engine room（後端推論）

---

## 1. 專案概覽

**Food Label Scanner（食品標籤掃描器）** 係一款面向香港同全球消費者嘅智慧食品標籤掃描 App。核心價值係幫用戶喺超市等線下場景，**快速讀懂預包裝食品嘅配料表、致敏原同營養資料**，尤其針對香港多源進口、雙語黏貼標籤、圓柱／圓形包裝難以一次影晒等痛點。

### 1.1 產品定位

| 維度 | 說明 |
|------|------|
| **短期** | 實用工具 — 條碼查庫 + 多張 OCR + 本地 LLM 結構化輸出 |
| **中期** | 香港繁體雙語標籤解析平台 — 填補 OFF / 本地 DB 空白 |
| **長期** | 科學實證導向嘅智慧健康管家 — 暴露劑量估算、個人化過敏原預警、EWG 式風險評分（見 [`食品標籤掃描App開發指南.md`](./食品標籤掃描App開發指南.md)） |

### 1.2 目標用戶

- 關注食品添加劑、致敏原嘅香港消費者
- 需要讀懂中英文混合標籤嘅雙語用戶
- 掃描本地／小批量進口食品（OFF 無資料）嘅用戶
- 開發／測試階段：Lucas 本人 + 同 WiFi LAN 內 iPhone 實機

---

## 2. 系統架構

### 2.1 Mac ↔ Windows 雙機分工（Jarvis 標準架構）

```
┌─────────────────────┐         WiFi LAN          ┌──────────────────────────────┐
│  MacBook Pro (cockpit) │  Syncthing ~/Projects   │  Windows 11 Lucas_Win         │
│  · 寫 code / Git       │ ◄──────────────────────► │  · RTX 3060 GPU               │
│  · iPhone USB 實機測試 │                         │  · Metro :8082 (24/7)         │
│  · 唔日常跑 Metro      │   POST /analyze_json    │  · stitch_service :8084       │
└──────────┬──────────┘ ─────────────────────────► │  · Ollama 127.0.0.1:11434     │
           │                                         └──────────────────────────────┘
     iPhone App
     · 影相 / 條碼
     · 顯示結果
     · ML Kit fallback
```

| 元件 | 位置 | 端口 / 路徑 |
|------|------|-------------|
| Expo Metro | Windows `192.168.8.121` | `:8082` |
| Label Stitch + Analyze | Windows | `:8084` |
| Ollama（text LLM） | Windows 本機 | `127.0.0.1:11434` |
| Scheduled Task | Windows | `Jarvis-LabelStitch`（開機 + 180s 延遲） |
| Server logs | Windows | `C:\Users\lucas\Scripts\stitch-logs\` |

**重要決策**：iPhone **只負責影相同顯示**；拼接、OCR、LLM 結構化全部喺 Windows engine room 完成，避免 llava vision 讀字差、圓形包裝多張相 merge 失敗等問題。

### 2.2 雙通道掃描邏輯

| 通道 | 觸發方式 | 資料來源 | 典型延遲 |
|------|----------|----------|----------|
| **A — 條碼** | 撳「搵條碼」→ 對準 EAN/UPC | Open Food Facts → OFF 中國 → UPCitemdb | < 3 秒 |
| **B — OCR** | 影 1–6 張配料表 →「完成合併」 | Windows EasyOCR + Ollama two-pass LLM | GPU：~30s–2min；CPU：~3–5min |

條碼搵唔到產品時，UI 引導用戶轉用 OCR 通道。

---

## 3. 功能清單

### 3.1 已實現功能 ✅

#### 相機與掃描 UI

- [x] `react-native-vision-camera` 相機預覽（後置 wide / ultra-wide / telephoto）
- [x] Tap-to-focus 對焦
- [x] 手電筒（torch）開關
- [x] 掃描引導框同雙語按鈕（中英）
- [x] **多 shot OCR session**：最多 6 張，適用圓形／長條包裝分段拍攝
- [x] 分析中提示（~2–3 分鐘，視 CPU/GPU 而定）

#### 通道 A — 條碼查詢

- [x] EAN-13、EAN-8、UPC-A、UPC-E
- [x] **多源 fallback 鏈**：
  1. Open Food Facts（world）
  2. Open Food Facts China（690–699 前缀，資料不足時）
  3. UPCitemdb（美加条码，OFF 无产品名时）
- [x] 产品合并逻辑（取较丰富字段）
- [x] 显示 `data_sources` 来源标签
- [x] Nutri-Score、营养表、配料、致敏原
- [x] 5 秒条码搜索超时 + debounce 防重复

#### 通道 B — OCR + LLM

- [x] **Windows server-first pipeline**（`POST /analyze_json` + base64 JSON）
  - OpenCV 多图拼接（N>1）
  - EasyOCR（`ch_tra` + `en`）
  - 逐 shot OCR + panorama OCR merge + dedupe
  - Ollama `gemma4:e4b` **two-pass 纯文字 LLM**：
    - Pass 1：`product_name`, `ingredients`, `allergens`, `nutrition`
    - Pass 2：`ingredient_explanations`（逐项中文解释）
- [x] **强制香港繁体** LLM prompt
- [x] iOS base64 upload（修复 FormData multipart 静默失败）
- [x] **Fallback**：server 超时 / 连不到 → 逐张 ML Kit（`TextRecognitionScript.CHINESE`）merge
- [x] `serverAnalysisSkipped` 黄/红 banner 提示
- [x] OCR 原文 toggle（区分 OCR 漏 vs LLM 漏）
- [x] 合并 N 张 badge 显示

#### 结果与历史

- [x] 结果页：`ResultCard`（条码）、`OCRResultCard`（OCR + LLM 结构化）
- [x] 配料逐项解释列表
- [x] 扫描历史（Zustand + AsyncStorage，最多 100 条）
- [x] 首页最近 5 条快捷入口
- [x] Tab 导航：首页 / 扫描 / 历史

#### Windows 后端服务

- [x] FastAPI `stitch_service.py` v2.2.1
- [x] Endpoints：`GET /health`、`POST /stitch`、`POST /analyze`、`POST /analyze_json`
- [x] Scheduled Task `Jarvis-LabelStitch` 24/7
- [x] Firewall rule `LabelStitch-Port-8084`
- [x] **GPU EasyOCR**（2026-06-16：`torch 2.5.1+cu121`，RTX 3060，log 确认 `EasyOCR ready (GPU)`）

#### 权限与网络

- [x] iOS 相机、本地网络权限（`NSLocalNetworkUsageDescription`）
- [x] `NSAppTransportSecurity` 允许 LAN HTTP
- [x] 同 WiFi 连接 Windows `192.168.8.121`

### 3.2 未实现 / 计划中功能 ❌

| 功能 | 状态 | 目标版本 |
|------|------|----------|
| 配料风险评分（EWG 式算法） | 未开始 | v0.8+ |
| 个人健康档案（过敏原、慢性病） | 未开始 | v0.8+ |
| 香港食安中心本地化数据库 | 未开始 | v0.9+ |
| 图像预处理 pipeline（deskew、去反光） | 部分（server OpenCV resize） | v0.8+ |
| 产品搜索 | 未开始 | v0.8+ |
| 离线模式 / cached 产品 | 未开始 | v1.0 |
| App Store / Play 上架 | 未开始 | v1.0 |
| 政府创科基金申请配套 | 研究阶段 | 见开发指南 |
| Supabase 云端同步 | 未开始 | 未来 |
| Android 实机完整验证 | 部分 | 持续 |

---

## 4. 版本进度

### 4.1 版本时间线

| 版本 | 日期（约） | 里程碑 |
|------|------------|--------|
| **v0.1.0** | 2026-06-08 | MVP：双通道条码 + ML Kit OCR + OFF + 历史 |
| **v0.3.0** | 2026-06-09 | 本地 Ollama llava vision 实验 |
| **v0.5.0** | 2026-06-10 | 多 shot merge、微距镜头、圆包装 POC |
| **v0.7.0** | 2026-06-12 | Windows server pipeline（PaddleOCR → EasyOCR） |
| **v0.7.3** | 2026-06-12 | iOS base64 `/analyze_json` 修复 |
| **v0.7.5** | 2026-06-12 | two-pass LLM、timeout 300s、server skip banner |
| **Server 2.2.1** | 2026-06-12 | EasyOCR multi-shot、two-pass Ollama |
| **GPU deploy** | 2026-06-16 | CUDA torch + EasyOCR GPU（待实机 OCR 速度验证） |

### 4.2 当前开发状态

**整体**：Alpha / 内部实机测试阶段 — 核心 pipeline 已通，质量与速度仍在优化。

| 模块 | 进度 | 说明 |
|------|------|------|
| 条码查询 | 🟢 可用 | OFF + UPCitemdb；香港本地覆盖仍有限 |
| 多 shot OCR UI | 🟢 可用 | 最多 6 张，merge 流程完整 |
| Windows OCR | 🟡 优化中 | GPU 已启用；待 3 张 DNG 完整 verify |
| LLM 结构化输出 | 🟡 优化中 | two-pass 已 deploy；曾见英文/截断，待 v0.7.5 复测 |
| 营养成分抽取 | 🔴 弱 | Cup Noodles 仍显示「标签未有营养资料」 |
| 产品名准确度 | 🟡 待验证 | 曾出 `Nissin Stir Noodle`（英文/简化） |
| Git 版本管理 | 🔴 未 commit | v0.5.0–v0.7.5 大量本地改动未提交 |
| 单元 / E2E 测试 | 🔴 缺 | 依赖实机手动测试 |

### 4.3 最近测试结果（2026-06-12 hoc）

- iPhone 成功连 server：`192.168.8.135 POST /analyze_json 200`
- 测试相：`IMG_9727–9729.DNG`（4032×3024，3 张）
- OCR merged：**2587 chars**（资料有）
- CPU 时代：~50s/张 OCR + Ollama extract 曾 timeout 240–360s
- GPU 时代（2026-06-16）：EasyOCR init ~2.2s，完整 3 张 scan 待 Lucas 复测

---

## 5. 技术栈

### 5.1 移动端（Expo App）

| 类别 | 技术 |
|------|------|
| 框架 | React Native 0.85.3 · Expo SDK 56 · TypeScript 6.0 |
| 路由 | expo-router（file-based） |
| 相机 | react-native-vision-camera 4.7 |
| 设备 OCR | @react-native-ml-kit/text-recognition 2.0 |
| 状态 | zustand 5 + AsyncStorage persist |
| API 状态 | @tanstack/react-query 5 |

> ⚠️ **必须使用 dev build**，Expo Go 无法运行 ML Kit / Vision Camera native modules。

### 5.2 Windows 后端

| 类别 | 技术 |
|------|------|
| 服务 | FastAPI + uvicorn @ `:8084` |
| 图像 | OpenCV（拼接、resize） |
| OCR | EasyOCR（ch_tra + en）· PyTorch **2.5.1+cu121** · RTX 3060 |
| LLM | Ollama `gemma4:e4b` @ `127.0.0.1:11434`（纯文字，不用 vision） |
| 部署 | PowerShell scripts + Scheduled Task |
| venv | `C:\Users\lucas\venvs\label-stitch` |

**已放弃方案**：PaddleOCR（Windows oneDNN/PIR `NotImplementedError`）、llava vision（读字差）。

### 5.3 外部 API

| 服务 | 用途 | 限制 |
|------|------|------|
| Open Food Facts v2 | 条码产品资料 | ~15 req/min；香港覆盖偏低 |
| Open Food Facts CN | 中国条码补充 | 690–699 前缀 |
| UPCitemdb | 美加产品名/品牌 | Trial；无营养/配料 |

---

## 6. 数据流详解

### 6.1 OCR 完整 Pipeline

```mermaid
sequenceDiagram
    participant iPhone as iPhone App
    participant Win as Windows :8084
    participant OCR as EasyOCR GPU
    participant LLM as Ollama gemma4

    iPhone->>iPhone: 影 1–6 张配料表
    iPhone->>Win: POST /analyze_json (base64[])
    Win->>Win: OpenCV stitch (N>1)
    Win->>OCR: 逐 shot + panorama OCR
    OCR-->>Win: merged text (dedupe)
    Win->>LLM: Pass1 extract JSON
    LLM-->>Win: product_name, ingredients, allergens, nutrition
    Win->>LLM: Pass2 ingredient_explanations
    LLM-->>Win: 逐项中文解释
    Win-->>iPhone: ocr_text + structured + llm_error
    iPhone->>iPhone: OCRResultCard 显示
```

### 6.2 Fallback 路径

若 `analyzeLabel()` 抛错（超时 300s、HTTP 错误、OCR 太短）：

1. App 改跑逐张 **ML Kit** OCR
2. `mergeOcrTexts` / `mergeOcrBlocks` 合并
3. 设置 `serverAnalysisSkipped: true`
4. 结果页显示黄色警告 banner

### 6.3 条码 Fallback 路径

1. OFF world → 2. OFF CN（690–699 且资料不足）→ 3. UPCitemdb（美加或无 identity）
2. 全无 → 错误提示，引导用户用 OCR

---

## 7. 项目结构

```
food-label-scanner/
├── app/                          # Expo Router 页面
│   ├── _layout.tsx               # Root layout + Tab 导航
│   ├── index.tsx                 # 首页（版本号、最近扫描）
│   ├── scan.tsx                  # 相机扫描（多 shot UI）
│   ├── result.tsx                # 结果展示
│   └── history.tsx               # 扫描历史
├── src/
│   ├── components/
│   │   ├── CameraView.tsx        # 相机 + tap-to-focus
│   │   ├── ResultCard.tsx        # 条码结果卡
│   │   ├── OCRResultCard.tsx     # OCR + LLM 结果卡
│   │   └── IngredientList.tsx
│   ├── hooks/
│   │   └── useScanner.ts         # 扫描核心 hook
│   ├── services/
│   │   ├── scanController.ts     # 双通道控制器
│   │   ├── barcodeLookup.ts      # 多源条码查询
│   │   ├── openFoodFacts.ts      # OFF API client
│   │   ├── upcItemDb.ts          # UPCitemdb client
│   │   ├── labelStitch.ts        # Windows /analyze_json client
│   │   └── ollamaVision.ts       # 旧 llava 路径（legacy）
│   ├── store/
│   │   └── historyStore.ts
│   ├── types/
│   │   └── product.ts
│   ├── utils/
│   │   ├── mergeOcrText.ts
│   │   └── productDisplay.ts
│   └── constants/
│       ├── version.ts            # APP_VERSION
│       ├── stitch.ts             # STITCH_BASE_URL, timeout
│       ├── ollama.ts             # legacy Ollama LAN
│       └── layout.ts
├── scripts/
│   ├── win/
│   │   ├── stitch_service.py     # FastAPI server v2.2.1
│   │   ├── run-stitch-service.ps1
│   │   ├── register-stitch-task.ps1
│   │   └── start-ollama-lan.ps1
│   └── poc/
│       └── stitch_poc.py
├── app.config.ts
├── package.json
├── APP_OVERVIEW.md               # 本文件
├── 食品標籤掃描App開發指南.md      # 商业 / 法规 / 竞品研究
├── PROJECT_SUMMARY.md            # v0.1.0 旧总结（已过时）
├── DEVELOPMENT.md
├── TESTING.md
└── VERIFICATION_GUIDE.md
```

---

## 8. 部署与运维

### 8.1 日常开发

```bash
# Mac：改 code → Syncthing 自动 sync 去 Windows

# Windows Metro（24/7，Lucas 唔使喺 Mac 开）
# 端口 :8082 — 见 Jarvis skill

# iPhone 实机：连 Windows Metro bundler
# Safari 验证：http://192.168.8.121:8084/health
```

### 8.2 Windows Stitch Service

```powershell
# 手动启动（idempotent）
powershell -ExecutionPolicy Bypass -File C:\Projects\Jarvis_Workspace\food-label-scanner\scripts\win\run-stitch-service.ps1

# 注册开机 Task
powershell -ExecutionPolicy Bypass -File C:\Projects\Jarvis_Workspace\food-label-scanner\scripts\win\register-stitch-task.ps1

# 装 / 更新 CUDA torch（recreate venv 后需重做）
C:\Users\lucas\venvs\label-stitch\Scripts\pip.exe install torch torchvision --index-url https://download.pytorch.org/whl/cu121
```

### 8.3 日志位置

| 日志 | 路径 |
|------|------|
| Server stderr | `C:\Users\lucas\Scripts\stitch-logs\stitch.err.log` |
| Server stdout | `C:\Users\lucas\Scripts\stitch-logs\stitch.out.log` |

关键 log 行：`EasyOCR ready (GPU)` · `ollama extract ok` · `explain ok`

### 8.4 iPhone 联机 checklist

- [ ] iPhone 同 Windows 同一 WiFi
- [ ] 设定 → 私隐 → 本地网络 → App 已开启
- [ ] Safari 开 `http://192.168.8.121:8084/health` 见 `{"status":"ok"}`
- [ ] Reload App（纯 JS 改动唔使 Xcode rebuild）

---

## 9. 已知问题与风险

| 问题 | 影响 | 缓解 / 下一步 |
|------|------|---------------|
| 分析时间长 | 用户等待 | GPU 已启用；UI 提示 2–3 分钟 |
| Ollama extract timeout | JSON 不完整 | two-pass 已做；可缩 `prioritize_ocr_for_llm` max_chars |
| 营养表抽不到 | 结果缺 nutrition | 改进 prompt / OCR 区域定位 |
| 产品名非繁体 | 显示英文或简化字 | 加强 LLM 繁体 prompt + 后处理 |
| OFF 香港覆盖低 | 条码常查不到 | OCR fallback + 未来本地 DB |
| `run-stitch-service.ps1` 只装 easyocr | recreate venv 会拉回 CPU torch | 文档化 CUDA install 步骤（见 §8.2） |
| 大量改动未 git commit | 版本追溯风险 | Lucas 确认后 commit v0.7.5 |
| PaddleOCR 已放弃 | — | 用 EasyOCR 代替 |

---

## 10. 目标与 Roadmap

### 10.1 即时目标（当前 Sprint）

1. **v0.7.5 实机完整验证** — Reload → 3 张 Cup Noodles → 确认配料完整繁体 + explanations 数量
2. **GPU OCR 速度 benchmark** — 3 张 DNG 由 ~3min 降到预期 ~15–30s
3. **Ollama two-pass 完整 verify** — 查 log `extract ok` / `explain ok`
4. **git commit** — v0.7.5 + server 2.2.1 一次性提交

### 10.2 短期（v0.8.x，约 2–4 周）

- [ ] 营养成分表抽取改善
- [ ] 产品名繁体后处理
- [ ] `run-stitch-service.ps1` 加入 CUDA torch 安装步骤
- [ ] OCR 原文 vs LLM 差异 debug 工具
- [ ] 基础配料风险标注（参考 EWG，非 fear-mongering）

### 10.3 中期（v0.9–v1.0，约 1–3 个月）

- [ ] 个人过敏原档案 + 红色预警
- [ ] 香港食安中心数据对接研究
- [ ] 图像预处理（deskew、反光抑制）
- [ ] EAS Build + TestFlight 内测
- [ ] Android 实机完整测试

### 10.4 长期愿景（v1.0+）

参考 [`食品標籤掃描App開發指南.md`](./食品標籤掃描App開發指南.md)：

- **科学实证导向** — ADI 剂量、情境关联，拒绝 Yuka 式脱离剂量谈毒性
- **双语适配** — 香港繁体 + 英文 OCR 翻译
- **暴露剂量估算** — 结合用户日常膳食
- **全球扩展** — 法规解耦、动态适配（FDA / EFSA / CFS）
- **商业化** — App Store 上架、政府 CCMF → CIP 资助路径

---

## 11. 竞品差异（摘要）

| 竞品 | 弱点 | 本项目差异 |
|------|------|------------|
| Yuka | 香港条码覆盖低；添加剂 fear-mongering | 本地 OCR + 科学剂量逻辑 |
| FoodSwitch HK | 缺添加剂深度解析 | LLM 逐项解释 + 未来风险评分 |
| Ryla | 高频付费墙 | 本地 LLM，无 cloud API 费用（自用阶段） |
| 纯条码 App | 小批量豁免无营养标 | OCR 即时解析配料 |

---

## 12. 相关文档索引

| 文件 | 内容 |
|------|------|
| [`APP_OVERVIEW.md`](./APP_OVERVIEW.md) | **本文件** — 功能、进度、目标总览 |
| [`食品標籤掃描App開發指南.md`](./食品標籤掃描App開發指南.md) | 市场研究、法规、竞品、技术架构长报告 |
| [`DEVELOPMENT.md`](./DEVELOPMENT.md) | 开发环境 setup |
| [`TESTING.md`](./TESTING.md) | 测试说明 |
| [`VERIFICATION_GUIDE.md`](./VERIFICATION_GUIDE.md) | 实机验证步骤 |
| [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md) | v0.1.0 旧总结（**已过时**，以本文件为准） |
| `~/Projects/Jarvis_Workspace/_Handover/food-label-scanner/` | Agent 交接 hoc 档案 |
| `~/.cursor/skills/mac-windows-jarvis/SKILL.md` | Mac ↔ Windows 开发架构 |

---

## 13. 配置常量速查

| 常量 | 值 | 文件 |
|------|-----|------|
| `APP_VERSION` | `0.7.5` | `src/constants/version.ts` |
| `STITCH_BASE_URL` | `http://192.168.8.121:8084` | `src/constants/stitch.ts` |
| `STITCH_TIMEOUT_MS` | `300_000`（5 分钟） | `src/constants/stitch.ts` |
| `MAX_OCR_SHOTS` | `6` | `src/hooks/useScanner.ts` |
| `SERVICE_VERSION` | `2.2.1` | `scripts/win/stitch_service.py` |
| `OLLAMA_MODEL` | `gemma4:e4b`（server 内硬编码） | `stitch_service.py` |
| Metro port | `8082` | `package.json` |

---

*本文档随项目进展更新。如有冲突，以 `_Handover/food-label-scanner/` 最新 `hoc` 及 `src/constants/version.ts` 为准。*
