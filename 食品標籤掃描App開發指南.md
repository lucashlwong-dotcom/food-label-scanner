# **建立基於機器視覺與大型語言模型之雙語食品安全標籤掃描平台：香港及全球市場可行性與特區政府資助策略研究報告**

隨著全球消費者對超加工食品（Ultra-Processed Foods, UPF）及化學添加劑的健康疑慮日益增加，市場上對於食品標籤透明度的需求已達歷史新高 1。現代消費者在選購預包裝食品時，普遍面臨化學名詞繁複、營養標籤難以解讀以及潛在致敏原標示不清等痛點 1。本報告針對開發一款創新的「智慧預警食品標籤掃描應用程式」進行系統性可行性研究，探討如何透過機器視覺與人工智慧技術，協助用戶即時辨識食品中的有害物質，並制定以香港為首選市場、逐步擴展至全球的商業路線，同時規劃合適的特區政府創業基金申請策略。

## **核心市場需求與商業定位：從香港走向全球**

在產品開發初期，選擇一個具備代表性且法規完善的測試市場，是確保科技初創企業生存與順利擴張的關鍵。香港作為一個高度國際化且食品進口依賴度極高的都市，正是最理想的起步點。

### **香港作為首選市場的戰略價值**

香港常住人口具備高收入與高健康意識的特徵，對食品安全與標籤透明度有著強烈的訴求 1。更重要的是，香港擁有獨特的食品市場結構：

* **高度依賴進口與多源化標籤：** 香港超過百分之九十五的食品供應源自進口，這意味著本港超市貨架上的預包裝食品來自世界各地（包括歐美、中國內地、日本及東南亞） 5。這導致食品標籤格式極其混亂，部分標籤使用來源國語言，部分則依據本地進口商的要求貼上雙語黏貼標籤 6。這種複雜的多國標籤環境，使消費者單憑肉眼難以辨識，極度需要智慧掃描工具的輔助 4。  
* **雙語環境與法律規範：** 香港《食物及藥物（成分組合及標籤）規例》（第132W章）強制要求預包裝食品若同時使用中文和英文，其食物名稱、配料清單及營養標籤必須雙語並列 6。這為開發基於多語言光學字符識別（OCR）與自然語言處理（NLP）的技術提供了高度標準化且豐富的雙語訓練語料 4。  
* **小批量豁免（SVE）之技術缺口：** 根據現行規例，每年在港銷售量低於三萬件且無營養聲稱的食品，進口商可申請「小批量豁免」而無需印製標準營養標籤 5。這導致許多利基、季節性或高檔進口食品在貨架上缺乏標準的營養數據 5。開發具備圖像識別配料表並即時估算營養成分的掃描應用，能精準填補這一監管真空 8。

### **全球擴張路線與法規調適**

當應用程式在香港市場完成技術驗證與數據積累後，項目將分階段向全球市場（特別是歐美及亞太主要地區）推進 1。全球擴張策略需在技術架構上實現「法規解耦與動態適配」：

* **第一階段：英美及大英國協市場。** 這些地區的食品標籤與香港一樣採用英文體系，且消費者對有機認證（如美國 USDA Organic）和清潔標籤（Clean Label）的接受度極高 1。  
* **第二階段：歐洲市場。** 歐洲消費者對添加劑的監管要求極為嚴格，應用程式需與歐盟委員會（European Commission）及歐洲食品安全局（EFSA）的最新安全再評估標準進行動態數據同步 13。  
* **第三階段：亞洲其他多語言市場。** 引入多語言 OCR 解析器，處理日文、韓文、泰文等非拉丁字母的配料清單 4。

## **全球與本地競爭對手深度剖析**

目前全球市場上已存在數款食品與化妝品掃描應用程式。深入分析這些競爭對手的優劣勢、評分機制及商業模式，有助於本項目確立獨特的技術護城河。

### **競爭對手矩陣分析**

下表詳細對比了目前主流的食品掃描應用程式：

| 競爭對手名稱 | 核心評分標準與機制 | 主導市場與用戶規模 | 主要技術與商業模式 | 核心缺陷與市場痛點 |
| :---- | :---- | :---- | :---- | :---- |
| **Yuka** | 60% 基於 Nutri-Score（營養質量）； 30% 基於食品添加劑安全風險； 10% 基於有機認證 1。 | 歐美市場（覆蓋12國，擁有逾5500萬用戶） 1。 | 條碼掃描（Barcode Lookup）； 基本免費，增值服務收費 1。 | 脫離劑量談毒性，對安全添加劑過度警告 15；偏好昂貴有機食品 15；缺乏劑量和攝入情境分析 15。 |
| **BobbyApproved** | 基於創辦人 Bobby Parrish 自訂的「清潔標籤」標準，排除人工香料、特定防腐劑等 16。 | 北美市場 16。 | 條碼掃描； 免費使用，但在推薦替代品時強烈植入特定品牌廣告 16。 | 評級標準主觀性強，缺乏主流監管機構支持 16；品牌推廣意圖過於明顯，影響中立性 16。 |
| **GoCoCo** | 根據世界衛生組織（WHO）營養標準，重點標記超加工食品（UPF）特徵 16。 | 歐洲及北美市場 16。 | 條碼掃描； 收取高昂的會員訂閱費 16。 | 條碼掃描精準度差，數據庫覆蓋率不足 16；付費門檻過高，阻礙用戶增長 16。 |
| **PureCheck** | 重點分析產品的 NOVA 評級（加工度分級）與特定的 E編碼添加劑風險 16。 | 全球市場 16。 | 條碼掃描； 免費 16。 | 缺乏詳細的營養剖析（Nutrition Section） 16；無法針對個人化健康需求（如慢性病）進行客製化 16。 |
| **Processed** | 將食品分類為超加工食品，並引入有趣的寵物食品掃描模式（Paw Mode） 16。 | 全球市場 16。 | 條碼與圖像識別； 付費下載 16。 | 整體掃描與數據匹配精度較差 16。 |
| **FoodSwitch HK** | 專注於宏量營養素（鹽、糖、脂肪）過濾，幫助用戶尋找健康的低鈉/低糖替代品 18。 | 香港市場 19。 | 條碼掃描； 由香港大學生物科學學院與喬治全球健康研究所聯合營運，免費公眾服務 19。 | 缺乏對化學添加劑、防腐劑和潛在致敏原的深度解析 19；非商業化運作，更新頻率受限。 |
| **Ryla (食物標籤掃描器)** | 提供本港市場的預包裝食品條碼與標籤掃描服務 20。 | 香港市場 20。 | OCR 掃描； 高頻次付費牆（每週訂閱費 HK$32，或終身買斷制） 20。 | 本地獨立開發，缺乏強大的科研機構或監管數據庫支持 20；用戶體驗欠佳，付費轉化率低。 |

### **現有競爭對手的核心痛點與本項目的顛覆性定位**

分析指出，現有的食品掃描工具在科學严谨性、數據中立性及本地化適配上存在三大致命硬傷：

1. **「脫離劑量談毒性」的極端恐懼行銷（Fear-mongering）：** Yuka 等主流應用程式對添加劑採取「零容忍」的危險評級，例如只要配料表出現卡拉膠（Carrageenan）或苯甲酸鈉（Sodium Benzoate），即直接給予「紅色極度危險」警告 8。這完全忽視了世界衛生組織（WHO）、美國 FDA 和歐盟 EFSA 制定的每日容許攝入量（ADI）及安全使用上限 13。這不僅導致消費者產生過度的膳食焦慮，亦常引起食品製造商的法律訴訟與公關反彈 15。  
2. **缺乏本地膳食暴露與情境關聯（Context-aware Exposure）：** 一種添加劑在特定食品基質（Food Matrix）中的實際暴露風險，取決於消費者的日常飲食習慣和攝入總量 13。例如，一個偶爾飲用低糖汽水的成人與一個每日大量食用含人工色素果凍的幼童，其面臨的致敏與健康風險截然不同 13。現有應用程式無法將掃描結果與用戶的「日常膳食暴露總合」及「個人生理檔案」進行智慧關聯 8。  
3. **香港市場的雙語數據庫真空：** 雖然 Yuka 和 BobbyApproved 擁有數千萬級的歐美資料庫，但由於其未在亞洲貼地營運，其條碼掃描功能在香港的超市中經常出現「查無此產品」的窘境，更無法解析中文手寫或繁體印刷的黏貼標籤 5。

本項目將定位為 **「科學實證導向、雙語適配、具備暴露劑量估算功能的智慧健康管家」**。

## **本地與國際食品安全法規及化學監管標準**

為確保掃描預警結果具備無可爭議的科學權威性，並規避因「錯誤指控食品含有害物質」而導致的誹謗法律風險，本平台的有害物質判定邏輯必須與香港本地及國際權威監管機構的法規及科學數據庫進行硬核對接。

### **香港本地監管法規與高風險物質警告**

本平台在香港營運時，應優先引入食物安全中心（CFS）及相關法規的具體標準 23：

* **《防腐劑在食物中的規例》（第132BD章）：** 本規例採用「正面清單（Positive List）」制，僅允許在特定食品種類中添加指定濃度的防腐劑或抗氧化劑 23。應用程式在掃描到此類化學物質時，不應一概判定為有害，而應比對其功能分類是否符合規例 6。  
* **鋁殘留風險預警（Aluminium-containing Additives）：** 食安中心與消委會的多項風險評估研究指出，香港市民日常食用的預包裝及非預包裝食品（如雞蛋仔、格仔餅、烘焙鬆餅、蒸包、蒸糕及即食海蜇）中，常被檢出極高濃度的鋁（部分高達 400 mg/kg 至 800 mg/kg） 25。鋁具有發育毒性（Developmental Toxicity），可能導致發育遲緩及損害腎臟功能 25。應用程式將對含鋁膨脹劑（如酸性磷酸鋁鈉 E541）的烘焙與蒸製預包裝食品，向特定人群（如孕婦、嬰幼兒家長）發出精準預警與日常攝入量上限提示 25。  
* **塑化劑（Plasticisers）高暴露預警：** 鑑於2011年鄰苯二甲酸二(2-乙基己基)酯（DEHP）等致癌塑化劑污染食品事件，國際癌症研究機構（IARC）已將 DEHP 列為可能對人類致癌（Group 2B）的物質，禁止將其作為添加劑直接加入食品 27。應用程式將對曾有不合格回收記錄的食品類別，或是來自特定產地的油脂與飲料，提示潛在的塑化劑遷移與暴露風險 27。  
* **《有害物質在食物中的規例》（第132AF章）及金屬雜質規範：** 涵蓋黃曲霉毒素、金屬污染物（如鎘，蔬菜中最高准許限量 0.1 ppm）等 23。

### **國際主流監管機構標準對接**

當應用程式擴展至全球或處理進口食品時，判定模組需對接：

* **美國食品及藥物管理局（FDA）：** 參考其《聯邦法規第21卷》（21 CFR）中關於間接食品添加劑及一般公認安全（GRAS）物質清單 29。  
* **歐洲食品安全局（EFSA）：** 嚴格落實 Regulation (EU) No 257/2010 框架，對 E編碼（E-numbers）進行再評估 13。例如，EFSA 對甜味劑阿斯巴甜（E951）、安賽蜜（E950）、紐甜（E961）的最新每日攝入上限（ADI），將作為算法引擎判定暴露超標的關鍵變數 13。

### **借鑑美國環境工作組（EWG）的權威評分演算法**

為了將多維度的風險指標簡化為單一的直觀評分，本項目將借鑑並改良 EWG Healthy Living 的評分邏輯 30。其綜合評分演算法結構如下：  
![][image1]  
在該演算法模型中：

1. **營養評分（Nutrition Score）：** 權重最高，作為基礎得分（區間為 1.0 至 10.0） 30。  
2. **配料隱憂評分（Ingredient Concern Score）：** 當化學添加劑或污染物的隱憂評分 ![][image2] 時，其乘數權重 ![][image3] 將從 ![][image4] 線性遞增至 ![][image5]，以確保高風險添加劑能顯著拉低產品的最終整體評級 31。  
3. **加工度評分（Processing Score）：** 反映食品偏離天然完整形態的程度，權重 ![][image6] 30。  
4. **常規非有機食品懲罰分（![][image7]）：** 非有機認證食品自動施加 ![][image8] 分的懲罰，若產品含有至少 70% 有機認證成分，則該懲罰分降低至 ![][image4] 31。

下表總結了本地與國際食品安全法規對添加劑與化學物質的監管態度對比：

| 物質類別 / 化學成分 | 香港食物安全中心 (CFS) 規範 | 美國食品及藥物管理局 (FDA) 規範 | 歐洲食品安全局 (EFSA) 規範 | 本項目智慧應用程式之評級與警告邏輯 |
| :---- | :---- | :---- | :---- | :---- |
| **卡拉膠 (Carrageenan / E407)** | 允許在多種食品中按良好製造規範（GMP）使用 23。 | 判定為 safe（安全），可在食品中作為增稠穩定劑使用 15。 | 2018年再評估確認無致癌性或基因毒性顧慮，維持核准 13。 | 拒絕跟隨 Yuka 的不實「致癌」紅色預警 15。僅針對患有潰瘍性結腸炎或胃腸道敏感之特定用戶，給予「弱致敏/消化道不適」溫和提示 8。 |
| **酸性磷酸鋁鈉 (E541) 等含鋁添加劑** | 允許使用，但自2011年起成立工作小組頒布《降低食物中鋁含量的業界指引》 25。 | 列入核准添加劑清單，限制特定產品之使用濃度 29。 | 鑑於其發育毒性，嚴格降低每周可容許攝入量（PTWI），對多類食品設定超低上限 25。 | **高危警告。** 掃描到本地中式蒸糕、雞蛋仔及即食海蜇時，系統自動警示潛在鋁暴露風險，並針對嬰幼兒家長給予每日攝入總量警告 25。 |
| **阿斯巴甜 (Aspartame / E951)** | 屬於《甜味劑在食物中的規例》（第132U章）核准之甜味劑 24。 | 屬於 GRAS 核准物質，廣泛用於無糖碳酸飲料 16。 | 經過多次科學再評估，確認在現行 ADI（40 mg/kg bw/day）下對人體安全 13。 | 針對普通人群，標註為「低風險/零糖」，並清晰顯示科學 ADI 對照。唯獨針對**苯丙酮尿症（PKU）**患者，強制觸發「紅色致命致敏原」極高危警報。 |
| **鄰苯二甲酸二(2-乙基己基)酯 (DEHP)** | 嚴禁添加於食品中。針對受台灣塑化劑污染之進口運動飲料進行專項 surveillance 並強制 recall 27。 | 嚴格管制食品接觸包裝材料中的塑化劑遷移量 27。 | 嚴格限制在食品接觸材料中的使用上限，設定極低的每日耐受量（TDI） 13。 | **致癌預警。** 交叉比對食安中心歷史不合格回收批次 27。若用戶掃描到曾有塑化劑超標歷史之特定進口調味糖漿或瓶裝飲料，發出「產品回收/潛在致癌雜質」警告 27。 |

## **系統技術架構：OCR、LLM 與混合資料庫設計**

為了在零售超市等線下情境中提供流暢、精準的掃描體驗，本應用程式必須設計一套「條碼查詢優先、動態邊緣運算補償、雲端大型語言模型校正」的混合技術架構。

### **雙通道技術流水線（Hybrid Pipeline）**

當用戶啟動相機對準包裝袋時，系統將採取以下雙通道識別策略：

* **通道 A（條碼匹配通路）：** 系統優先捕捉 13 位的 EAN 或 12 位的 UPC 條碼，並發起超低延遲的資料庫查詢 8。若該產品已存在於本地資料庫或 Open Food Facts 的 400 萬件全球數據庫中，則直接提取結構化的配料與營養數據 8。此過程在 300 毫秒內即可完成。  
* **通道 B（實時 OCR 解析通路）：** 若條碼在庫中缺失（如遇到豁免標準營養標籤的小批量進口食品），系統將無縫切換至相機實時成分表 OCR 掃描模式 8。

### **邊緣圖像預處理與 OCR 引擎對比**

在真實採購場景中，包裝袋常伴隨反光、手震模糊、表面彎曲及低光對比等物理干擾 8。學術界的研究表明，圖像預處理是決定真實世界中預包裝標籤 OCR 成功率的支配性因素（Dominant Factor），其影響力甚至超越了 OCR 引擎本身的選擇 8。因此，在邊緣端（手機本地）必須實施五步預處理流水線：灰度轉換、自適應對比度增強、去傾斜（Deskewing）、雙邊濾波去噪，以及利用卷積神經網路（CNN）進行成分表邊框定位（Bounding Box Detection），從而將雜亂的包裝圖樣過濾 8。  
在預處理完成後，系統將調用底層的 OCR 識別模組。不同的 OCR 引擎在性能上各有側重：

* **Tesseract OCR：** 作為歷史悠久的開源基線，其在光照均勻、字體規整的平面紙質文檔上，字元識別準確率可達 99% 8。然而，當面對反光塑料薄膜、鋁箔材質或冷藏櫃取出的凝結水珠包裝時，其字元誤碼率將呈指數級上升，難以應對複雜的零售場景 8。  
* **PaddleOCR / EasyOCR：** 基於深度學習架構，對非線性彎曲文本（如易拉罐表面、圓柱體瓶身）及特殊印刷字體具有極佳的魯棒性，是移動端本地部署的首選 8。  
* **TrOCR（Transformer OCR）：** 由微軟研究團隊開發，採用 Vision Transformer 架構。對噪點極多、低解析度、部分破損的包裝文字具備強大的上下文推理與字元重建能力，但其對硬件算力要求極高，適合部署在雲端進行深度解析 8。

### **雲端大型語言模型（LLM）的後處理校正**

OCR 引擎輸出的原始文字段落通常是碎片化且包含錯別字的「噪聲文本」（例如將「苯甲酸鈉 Sodium Benzoate」識別為「苯甲酸鈉 Sodium Beηzoate」） 8。為了將其轉化為 100% 精準的結構化配料數據，系統會將原始文本傳輸至雲端，由輕量化的 LLM 進行上下文語義校正與同義詞對照（Synonym Mapping） 8。  
實證分析表明，各類大型語言模型在處理多語言預包裝食品標籤數據提取時，經過精準的後處理技術（Post-processing Techniques）優化，其提取準確率與 Jaccard 相似度均可得到顯著提升：

| 評估模型 | 後處理前字元提取正確率 | 後處理後字元提取正確率 | 後處理前遺漏率 | 後處理後遺漏率 | Jaccard 相似度指數 |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **GPT-4V (Multimodal)** | 88.0% 9 | 90.1% 9 | 12.0% 9 | 9.9% 9 | 0.836 9 |
| **GPT-4o (Omni)** | 93.7% 9 | **99.7%** 9 | 6.3% 9 | **0.3%** 9 | **0.994** 9 |
| **Gemini (Pro)** | 83.5% 9 | 96.1% 9 | 16.5% 9 | 3.9% 9 | 0.956 9 |

實驗數據證實，**GPT-4o** 在配料表數據的自動化清洗與多語言重建任務中表現最為優異，其後處理正確率高達 99.7%，能將人工數據錄入的繁重工作量降至最低，非常適合集成於本平台的雲端 API 中 9。

## **香港特區政府創業基金與孵化計劃申請策略**

在香港啟動科技初創項目，最大的優勢在於特區政府為創科生態圈提供了極為慷慨、覆蓋項目全生命週期的公營資助計劃 35。本項目可按研發階段，採取分步式（Sequenced）的基金申請藍圖。

### **香港創科基金地圖**

下表展示了適合本項目申請的港府官方創業資助及孵化計劃對比：

| 資助計劃名稱 | 負責主辦機構 | 最高資助額度 / 福利 | 核心申請資格限制 | 核心評審標準與權重 | 撥款發放里程碑與機制 |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **數碼港創意微型基金 (CCMF)** | 香港數碼港 37 | **HKD 100,000** 現金資助 35。 | 年滿18歲之香港永久居民，或在港註冊成立少於7年的初創企業 38；項目須處於概念或早期開發階段 38。 | 1\. 項目管理團隊 (30%)； 2\. 商業模式與市場推出時間 (30%)； 3\. 創意及創新性 (30%)； 4\. 社會責任 (10%) 41。 | **分三期撥款（項目期6個月）：** 1\. 簽署合約後撥付 **HKD 10,000**； 2\. 通過中期報告審查撥付 **HKD 45,000**； 3\. 通過最終報告並完成結案撥付 **HKD 45,000** 42。 |
| **數碼港培育計劃 (CIP)** | 香港數碼港 44 | **HKD 500,000** 財務資助 \+ **HKD 200,000** 辦公室租金津貼 42。 | 在港註冊的數碼科技限制性公司，成立少於7年 39；創辦人團隊須集體持有不少於 51% 股權 39。 | 1\. 業務計劃可行性與研發成果 (30%)； 2\. 項目管理團隊 (20%)； 3\. 商業可行性與市場潛力 (20%)； 4\. 創意及創新性 (20%)； 5\. 數碼港戰略集群貢獻 (10%) 42。 | **分階段里程碑撥款（項目期24個月）：** 1\. 入組即發 **HKD 100,000** 啟動資金 42； 2\. 每6個月進行進度審查（第6及12個月各發放 **HKD 50,000**；第18個月發放 **HKD 100,000**；第24個月考核表現增發最高 **HKD 200,000**） 42。畢業時須審計合資格支出不低於40萬港元 44。 |
| **香港科技園 Ideation (前期培育)** | 香港科技園公司 (HKSTP) 45 | **HKD 100,000** 種子基金 \+ 共享辦公空間 45。 | 年滿18歲之香港居民，或在港註冊不足2年的科技初創公司 45。 | 著重概念驗證、技術可行性及創辦人的研發熱忱 45。 | **分三期里程碑撥款（項目期1年）：** 須通過三次進度評估發放，且必須百分之百完成科技園規定的強制性創業培訓課程，否則將被扣減或終止撥款 45。 |
| **科技園 Incu-App (網頁/移動應用培育)** | 香港科技園公司 (HKSTP) 35 | **HKD 860,000** 綜合研發與業務發展資助 35。 | 專注移動/網頁應用的在港註冊公司，成立少於2年 46；須僱用至少1名本地全職員工，且創始研發團隊須共同持有不低於 10% 的公司權益，創辦人持股不少於 51% 47。 | 評審極度側重於技術的原創性、軟體工程研發團隊的技術背景及商業落地速度 47。 | **分階段報銷及里程碑撥款（項目期24個月）：** 資助主要用於研發人員薪酬、市場推廣及專利申請報銷，每半年進行一次嚴格的技術進度稽核 35。 |
| **科技園 Incu-Tech (科技培育計劃)** | 香港科技園公司 (HKSTP) 35 | **HKD 1,290,000** 綜合研發與業務發展資助 35。 | 專注硬科技、物聯網、人工智慧演算法在港註冊公司，成立少於2年 46；須僱用至少2名本地全職員工，其中 50% 人員必須直接從事 R\&D 工作 46。 | 對 R\&D 設施投入、演算法專利保護及技術壁壘有著極高的實質評審要求 35。 | **分階段里程碑撥款（項目期36個月）：** 針對辦公室租金、研發設備及行銷推廣支出給予高比例補貼報銷 35。 |
| **大學科技初創企業資助計劃 (TSSSU)** | 創新科技署 (ITC) 36 | 每年最高 **HKD 1,500,000**（最長可連續資助 3 年，累計達 **HKD 4.5M**） 51。 | 香港大學（HKU）、香港科技大學（HKUST）等六所指定本地大學的在讀學生、教職員或校友創辦的科技初創 36；大學成員在申請主體中的股權佔比通常須不低於 10% 至 20% 53。 | 側重於科研成果的轉化與商業化潛力，鼓勵大學專利技術（IP）的授權引進 51。 | **年度報銷撥款制：** 資助可用於聘用高水平研究員（如博士後）、購買研發設備及租用辦公場所。通常在政府財政年度結束後實報實銷，但大學可代為申請高達 25% 的預付款 36。 |
| **企業支援計劃 (ITF ESS)** | 創新科技署 (ITC) 55 | 最高 **HKD 10,000,000** (採取 **1:1 資金對等配對** 模式) 55。 | 在港註冊成立並持有商業登記證的非政府資助企業 55；對員工人數無硬性限制，但設有針對中小企（僱員少於100人）的專項綠色通道 55。 | 1\. 商業可行性及研發成果落地 (30%)； 2\. 創科元素與核心技術指標 (25%)； 3\. 團隊管理與技術研發能力 (20%)； 4\. 財務合理性與預算控制 (15%)； 5\. 是否符合社會整體利益及港府創科政策 (10%) 56。 | **按項目進度里程碑發放（項目期不超過2年）：** 初創企業必須將對等配對資金存入指定的託管銀行帳戶後，政府方發放同等數額的資助。所有研發產生的智慧財產權（IP）歸初創企業百分之百擁有，無需利潤分成或還款 55。 |

### **基金申請之策略性Sequence指南**

對於本「食品安全標籤智慧掃描應用」而言，港府基金的最佳申請路徑應採取「孵化器起步、大學科研借力、中後期配對放大」的組合策略：

#### **第一步：概念期與原型驗證（0 至 6 個月）**

* **首選通道：** 數碼港創意微型基金（CCMF） 35。由於該基金評審極度看重「社會責任（10%）」 41，本應用程式作為一款旨在提升全民食品安全認知、幫助市民規避高鋁及有害化學物質暴露的純公眾健康福祉項目，天然契合其「具有社會焦點的進步科技及倫理決策」之偏好 38。此階段獲得的 10 萬港元無償種子資金，足以完成基礎 OCR 解析模組及首個 iOS/Android 概念驗證（PoC）開發 35。  
* **若創始團隊有大學科研背景（如港大、科大）：** 應同步爭取加入大學內部的創業種子計劃（如 HKU SEED 計劃，可免篩選直接推薦進入科技園 Ideation 機制） 54，並在九至十月份的黃金期遞交 TSSSU 申請，爭取每年 150 萬港元的研發薪酬與軟硬體資助 36。

#### **第二步：產品商業化與本地市場發布（6 至 24 個月）**

* **首選通道：** 數碼港培育計劃（CIP） 44。成功完成 CCMF 結案的項目，在 CIP 的評審中會獲得極大的加分與優先录取機會 37。CIP 提供的 50 萬港元財政資助和 20 萬港元辦公租金補貼，將主要用於支付雲端 GPT-4o 圖像後處理 API 費用、本地食品條碼數據庫的建立以及前期的社群獲客推廣 9。  
* **為什麼選擇數碼港而非科技園培育？** 分析指出，數碼港是香港「智慧生活（Smart Living）」與「零售科技/電子商務（RetailTech/E-commerce）」數碼生態的官方核心集群 44。本應用屬於純軟體、演算法與移動端應用的融合，不涉及硬體製造或重型實驗室研發，非常貼合數碼港的集群生態 35。相較之下，科技園的 Incu-Tech 等計劃對辦公場所內直接從事硬科技 R\&D、實驗室設備佔用率及工程師學術資歷有著較硬性的物理指標要求，更適合涉及生物檢測硬件或晶片開發的食品安全項目 35。

#### **第三步：產品全面升級與國際化市場擴張（24 個月以上）**

* **首選通道：** 創新科技署企業支援計劃（ITF ESS） 55。當應用程式在香港累積了數十萬用戶，並形成穩定的廣告、訂閱或去中心化佣金收入後，項目可申請 ESS 的 SME 專項綠色通道（尋求不高於 280 萬港元的對等配對資助） 55。這筆資金能直接支持團隊開展下一代「結合穿戴設備生理指標的個人化膳食暴露預測演算法」等深度 R\&D 研發，加速其向歐美市場的擴張 17。  
* **試用與落地：** 結合數碼港及科技園的「公營機構試用計劃」（PSTS），申請最高 100 萬港元資助，將該食品標籤掃描平台無償提供給本港政府部門、社福機構或非政府組織（NGO）下的長者中心、幼稚教育機構進行膳食安全預防試用，快速積累公信力與本地用戶基數 61。

## **戰略建議與結論**

綜合以上研究，開發一個掃描預包裝食品標籤以提示有害物質的智慧平台，在技術、監管及資金鏈條上均具備極高的可行性。為了在激烈的市場競爭中脫穎而出，初創團隊在執行層面應恪守以下五大核心戰略建議：

1. **摒棄極端恐懼行銷，確立「劑量敏感」的科學定位：** 避免重蹈 Yuka 被主流營養學界批評的覆轍 15。平台不應僅憑「含有某成分」就將產品一刀切判定為紅色的「極度有害」 15。判定引擎應基於用戶的個人身體檔案（如體重、年齡、過敏史、慢性病史），動態計算其掃描食品在日常合理食用份量下的預估暴露量，與 FDA、EFSA 及香港食安中心的科學 ADI 進行比對，給出具備科學實證支持、溫和且客觀的量化健康風險提示 8。  
2. **深度挖掘本地「痛點食品」與特色數據：** 香港市場對於含鋁膨脹劑（雞蛋仔、蒸包）、致癌塑化劑（進口糖漿飲料）及中西式醬料中高鈉/高糖暴露有著強烈且獨特的本土防禦訴求 25。應用程式應深度挖掘食安中心（CFS）的公開不合格回收數據、NIIS 營養系統數據以及消委會的定期食品安全測評報告，構建具備高度本地保護價值的特色預警功能 25。  
3. **優化邊緣預處理與雲端 LLM 協同架構：** 零售現場的複雜光線與瓶身彎曲是 OCR 識別的天然敵人 8。必須在客戶端實施嚴格的神經網路圖像定位、 deskewing 和去噪預處理，過濾包裝上的行銷文字 8。在雲端，應調用在配料提取正確率上高達 99.7% 的 GPT-4o 接口進行多語言成分規範化與錯字校正，並引進龐大的化學成分與添加劑 E編碼同義詞映射字典，確保不漏判任何「化名隱藏」的有害物質 8。  
4. **精準對接數碼港公營資助體系：** 鑑於本項目純數位化、輕資產及高社會公益價值的特性，團隊應立刻在港註冊限制性有限公司，首先以「社會責任與公眾健康」為核心賣點，遞交數碼港創意微型基金（CCMF）申請，爭取 10 萬港元啟動資金 35；並在 6 個月內產出 MVP 後，順理成章遞交數碼港培育計劃（CIP），解鎖 50 萬港元現金及 20 萬港元免費辦公資源 42。  
5. **探索非侵入式、中立的多元化商業變現：** 避免採用「品牌付費推薦替代品」的利益輸送模式，以維持獨立客觀的公信力形象 16。可考慮引入「無糖/無特定添加劑之純素或特種膳食電商去中心化導流佣金」、針對特定慢性病或多敏人群的「個人化膳食成分追蹤與周度膳食暴露報告（高級訂閱會員制）」，以及針對寵物食品配料掃描的「Paw Mode」付費解鎖等中立變現渠道 16。

#### **引用的著作**

1. The Yuka App \- Food & Cosmetic Scanner Review by Experts \- GreenChoice, 存取日期：5月 20, 2026， [https://about.greenchoicenow.com/resources/yuka-app](https://about.greenchoicenow.com/resources/yuka-app)  
2. EWG's Food Scores, 存取日期：5月 20, 2026， [https://www.ewg.org/foodscores/](https://www.ewg.org/foodscores/)  
3. How To Develop Food Scanner App Like Yuka: Features, Cost and Development Process, 存取日期：5月 20, 2026， [https://www.octalsoftware.com/blog/develop-food-scanner-app-like-yuka](https://www.octalsoftware.com/blog/develop-food-scanner-app-like-yuka)  
4. NutriLens: An AI-Powered Smart Food Label Scanner for Real-Time Ingredient Transparency and Regulatory Compliance \- IJIRT, 存取日期：5月 20, 2026， [https://ijirt.org/publishedpaper/IJIRT200063\_PAPER.pdf](https://ijirt.org/publishedpaper/IJIRT200063_PAPER.pdf)  
5. Update on Hong Kong's Nutrition Labeling Regulation \- USDA/FAS, 存取日期：5月 20, 2026， [https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Update+on+Hong+Kong%E2%80%99s+Nutrition+Labeling+Regulation\_Hong+Kong\_Hong+Kong\_4-28-2011.pdf](https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Update+on+Hong+Kong%E2%80%99s+Nutrition+Labeling+Regulation_Hong+Kong_Hong+Kong_4-28-2011.pdf)  
6. Food Labelling, 存取日期：5月 20, 2026， [https://www.cfs.gov.hk/english/faq/faq\_03.html](https://www.cfs.gov.hk/english/faq/faq_03.html)  
7. Labeling/Marking Requirements-Hong Kong & Macau \- International Trade Administration, 存取日期：5月 20, 2026， [https://www.trade.gov/country-commercial-guides/labelingmarking-requirements-hong-kong-macau](https://www.trade.gov/country-commercial-guides/labelingmarking-requirements-hong-kong-macau)  
8. The Science of Food Scanning: How OCR Technology Protects Your Gut \- IngrediCheck, 存取日期：5月 20, 2026， [https://www.ingredicheck.app/blog/the-science-of-food-scanning-how-ocr-technology-protects-your-gut](https://www.ingredicheck.app/blog/the-science-of-food-scanning-how-ocr-technology-protects-your-gut)  
9. Extract Nutritional Information from Bilingual Food Labels Using Large Language Models, 存取日期：5月 20, 2026， [https://pmc.ncbi.nlm.nih.gov/articles/PMC12387780/](https://pmc.ncbi.nlm.nih.gov/articles/PMC12387780/)  
10. Nutrition Labelling \- Centre for Food Safety, 存取日期：5月 20, 2026， [https://www.cfs.gov.hk/english/faq/faq\_14.html](https://www.cfs.gov.hk/english/faq/faq_14.html)  
11. Food \- Datasets | DATA.GOV.HK, 存取日期：5月 20, 2026， [https://data.gov.hk/en-datasets/category/food](https://data.gov.hk/en-datasets/category/food)  
12. In which countries is Yuka available?, 存取日期：5月 20, 2026， [https://help.yuka.io/l/en/article/v7vndx8ivc-availability-countries](https://help.yuka.io/l/en/article/v7vndx8ivc-availability-countries)  
13. Food additives \- EFSA \- European Union, 存取日期：5月 20, 2026， [https://www.efsa.europa.eu/en/topics/topic/food-additives](https://www.efsa.europa.eu/en/topics/topic/food-additives)  
14. FoodCheck | One-Step Search for Food Information | ChemLinked, 存取日期：5月 20, 2026， [https://food.chemlinked.com/foodcheck/ingredient](https://food.chemlinked.com/foodcheck/ingredient)  
15. That app scoring your groceries? We checked its homework. | by Dr. Jess Steier | Medium, 存取日期：5月 20, 2026， [https://medium.com/@jsteier\_29203/that-app-scoring-your-groceries-we-checked-its-homework-649e33d5c627](https://medium.com/@jsteier_29203/that-app-scoring-your-groceries-we-checked-its-homework-649e33d5c627)  
16. Which Food Scanner App is Best? Yuka vs. GoCoCo vs. BobbyApproved \- Lemon8, 存取日期：5月 20, 2026， [https://www.lemon8-app.com/@saltandstitchco/7476916212917060142?region=us](https://www.lemon8-app.com/@saltandstitchco/7476916212917060142?region=us)  
17. Can anyone help me understand if Yuka app reviews are reliable? \- Ditchnet Forum, 存取日期：5月 20, 2026， [https://ditchnet.org/t/can-anyone-help-me-understand-if-yuka-app-reviews-are-reliable/2139](https://ditchnet.org/t/can-anyone-help-me-understand-if-yuka-app-reviews-are-reliable/2139)  
18. A quick and witty review of the grocery world developments, with a special focus on the United Kingdom. | Page 3 \- Supermarkets in your pocket., 存取日期：5月 20, 2026， [https://supermarketsinyourpocket.com/page/3/](https://supermarketsinyourpocket.com/page/3/)  
19. 存取日期：5月 20, 2026， [https://health.mingpao.com/%E6%B8%AF%E5%A4%A7%E6%96%B0app-%E6%8E%83%E4%B8%80%E6%8E%83%E9%81%B8%E5%81%A5%E5%BA%B7%E9%A3%9F%E5%93%81-%E7%82%BA%E7%87%9F%E9%A4%8A%E8%A9%95%E5%88%86-%E5%85%BC%E6%AF%94%E8%BC%83%E5%90%8C%E9%A1%9E/\#:\~:text=%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8%E7%94%9F%E7%89%A9%E7%A7%91%E5%AD%B8%E5%AD%B8%E9%99%A2,%E5%8F%AF%E8%88%87%E5%90%8C%E9%A1%9E%E7%94%A2%E5%93%81%E6%AF%94%E8%BC%83%E3%80%82](https://health.mingpao.com/%E6%B8%AF%E5%A4%A7%E6%96%B0app-%E6%8E%83%E4%B8%80%E6%8E%83%E9%81%B8%E5%81%A5%E5%BA%B7%E9%A3%9F%E5%93%81-%E7%82%BA%E7%87%9F%E9%A4%8A%E8%A9%95%E5%88%86-%E5%85%BC%E6%AF%94%E8%BC%83%E5%90%8C%E9%A1%9E/#:~:text=%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8%E7%94%9F%E7%89%A9%E7%A7%91%E5%AD%B8%E5%AD%B8%E9%99%A2,%E5%8F%AF%E8%88%87%E5%90%8C%E9%A1%9E%E7%94%A2%E5%93%81%E6%AF%94%E8%BC%83%E3%80%82)  
20. 食物標籤掃描器: Ryla \- App Store, 存取日期：5月 20, 2026， [https://apps.apple.com/hk/app/%E9%A3%9F%E7%89%A9%E6%A8%99%E7%B1%A4%E6%8E%83%E6%8F%8F%E5%99%A8-ryla/id6749587214](https://apps.apple.com/hk/app/%E9%A3%9F%E7%89%A9%E6%A8%99%E7%B1%A4%E6%8E%83%E6%8F%8F%E5%99%A8-ryla/id6749587214)  
21. an on-device AI application for real-time science-based consumer education on food additives using retrieval \- RSC Publishing, 存取日期：5月 20, 2026， [https://pubs.rsc.org/en/content/articlepdf/2026/dd/d5dd00444f](https://pubs.rsc.org/en/content/articlepdf/2026/dd/d5dd00444f)  
22. Food Consumption Survey, 存取日期：5月 20, 2026， [https://www.cfs.gov.hk/english/programme/programme\_firm/programme\_fcs.html](https://www.cfs.gov.hk/english/programme/programme_firm/programme_fcs.html)  
23. FAIRS Country Report Food and Agricultural Import Regulations and Standards \- Narrative Hong Kong \- USDA/FAS, 存取日期：5月 20, 2026， [https://apps.fas.usda.gov/newgainapi/api/report/downloadreportbyfilename?filename=Food%20and%20Agricultural%20Import%20Regulations%20and%20Standards%20-%20Narrative\_Hong%20Kong\_Hong%20Kong\_12-14-2017.pdf](https://apps.fas.usda.gov/newgainapi/api/report/downloadreportbyfilename?filename=Food+and+Agricultural+Import+Regulations+and+Standards+-+Narrative_Hong+Kong_Hong+Kong_12-14-2017.pdf)  
24. Food Additives / Contaminants \- Centre for Food Safety, 存取日期：5月 20, 2026， [https://www.cfs.gov.hk/english/faq/faq\_02.html](https://www.cfs.gov.hk/english/faq/faq_02.html)  
25. LCQ9: Regulating food safety, 存取日期：5月 20, 2026， [https://www.info.gov.hk/gia/general/201701/11/P2017011100648p.htm](https://www.info.gov.hk/gia/general/201701/11/P2017011100648p.htm)  
26. CFS announces follow-up risk assessment results on aluminium in food | Consumer Council, 存取日期：5月 20, 2026， [https://www.consumer.org.hk/ws\_en/consumer\_alerts/recalls\_and\_alerts/20161118.html](https://www.consumer.org.hk/ws_en/consumer_alerts/recalls_and_alerts/20161118.html)  
27. LCQ17: Food additives \- Hong Kong, 存取日期：5月 20, 2026， [https://www.info.gov.hk/gia/general/201106/15/P201106150182.htm](https://www.info.gov.hk/gia/general/201106/15/P201106150182.htm)  
28. Hong Kong Food and Agricultural Import Regulations and Standards Report FAIRS Annual Country Report \- APEDA Agri Exchange, 存取日期：5月 20, 2026， [https://agriexchange.apeda.gov.in/ImportRegulations/FoodandAgriculturalImportRegulationsandStandardsReportHongKongHongKong11292018.pdf](https://agriexchange.apeda.gov.in/ImportRegulations/FoodandAgriculturalImportRegulationsandStandardsReportHongKongHongKong11292018.pdf)  
29. Inventory of Food Contact Substances Listed in 21 CFR \- FDA, 存取日期：5月 20, 2026， [https://www.fda.gov/food/packaging-food-contact-substances-fcs/inventory-food-contact-substances-listed-21-cfr](https://www.fda.gov/food/packaging-food-contact-substances-fcs/inventory-food-contact-substances-listed-21-cfr)  
30. EWG's Food Scores | Methodology, 存取日期：5月 20, 2026， [https://www.ewg.org/foodscores/content/methodology/](https://www.ewg.org/foodscores/content/methodology/)  
31. Overall Product Score Methodology \- EWG's Food Scores, 存取日期：5月 20, 2026， [https://www.ewg.org/foodscores/content/methodology-overall/](https://www.ewg.org/foodscores/content/methodology-overall/)  
32. Centre for Food Safety \- Datasets | DATA.GOV.HK, 存取日期：5月 20, 2026， [https://data.gov.hk/en-datasets/provider/cfs](https://data.gov.hk/en-datasets/provider/cfs)  
33. Open Food Facts \- Kaggle, 存取日期：5月 20, 2026， [https://www.kaggle.com/datasets/openfoodfacts/world-food-facts](https://www.kaggle.com/datasets/openfoodfacts/world-food-facts)  
34. Open Food Facts \- GitHub, 存取日期：5月 20, 2026， [https://github.com/openfoodfacts](https://github.com/openfoodfacts)  
35. RMD HK The Role of Cyberport and Hong Kong Science Park ..., 存取日期：5月 20, 2026， [https://rmd-hk.com/blog/the-role-of-cyberport-and-hong-kong-science-park-funding-in-driving-innovation-for-hong-kong-startups](https://rmd-hk.com/blog/the-role-of-cyberport-and-hong-kong-science-park-funding-in-driving-innovation-for-hong-kong-startups)  
36. Technology Start-up Support Scheme for Universities (TSSSU), 存取日期：5月 20, 2026， [https://www.itf.gov.hk/en/support-measures/tsssu/index.html](https://www.itf.gov.hk/en/support-measures/tsssu/index.html)  
37. Cyberport Creative Micro Fund \- SME Link, 存取日期：5月 20, 2026， [https://www.smelink.gov.hk/en/web/sme-portal/w/cyberport-creative-micro-fund.html](https://www.smelink.gov.hk/en/web/sme-portal/w/cyberport-creative-micro-fund.html)  
38. Cyberport Creative Micro Fund (“CCMF”) \- Hong Kong Programme Guides and Notes for Applicants, 存取日期：5月 20, 2026， [https://www.cyberport.hk/wp-content/uploads/ENC.RF\_.015a-GN\_for\_Applicants-CCMF-HK\_Programme.pdf](https://www.cyberport.hk/wp-content/uploads/ENC.RF_.015a-GN_for_Applicants-CCMF-HK_Programme.pdf)  
39. Cyberport Incubation Programme \- SME Link, 存取日期：5月 20, 2026， [https://www.smelink.gov.hk/en/web/sme-portal/w/cyberport-incubation-programme.html](https://www.smelink.gov.hk/en/web/sme-portal/w/cyberport-incubation-programme.html)  
40. Cyberport Creative Micro Fund (“CCMF”) – Cyberport University Partnership Programme (“CUPP”) Guides and Notes for the Applicants, 存取日期：5月 20, 2026， [https://www.cyberport.hk/wp-content/uploads/ENC.RF\_.015c-GN\_for\_Applicants-CUPPENG.pdf](https://www.cyberport.hk/wp-content/uploads/ENC.RF_.015c-GN_for_Applicants-CUPPENG.pdf)  
41. Cyberport Creative Micro Fund (CCMF) (Hong Kong Programme), 存取日期：5月 20, 2026， [https://www.cyberport.hk/en/entrepreneurship/hong\_kong\_programme/](https://www.cyberport.hk/en/entrepreneurship/hong_kong_programme/)  
42. cyberport \- HKUST Entrepreneurship Center, 存取日期：5月 20, 2026， [https://ec.hkust.edu.hk/sites/default/files/2023-06/CIP%20CCMF%20programme%20leaflet.pdf](https://ec.hkust.edu.hk/sites/default/files/2023-06/CIP%20CCMF%20programme%20leaflet.pdf)  
43. Cyberport Creative Micro Fund (CCMF) (Hong Kong Programme) \- FundFluent, 存取日期：5月 20, 2026， [https://www.fundfluent.io/funding-programs/hk-cyberport-creative-micro-fund](https://www.fundfluent.io/funding-programs/hk-cyberport-creative-micro-fund)  
44. Cyberport Incubation Programme \- Hong Kong Cyberport ..., 存取日期：5月 20, 2026， [https://www.cyberport.hk/en/entrepreneurship/cyberport\_incubation\_programme/](https://www.cyberport.hk/en/entrepreneurship/cyberport_incubation_programme/)  
45. Ideation Programme: Seed Funding & Startup Support | HKSTP \- Hong Kong Science & Technology Parks Corporation, 存取日期：5月 20, 2026， [https://www.hkstp.org/programmes/ideation](https://www.hkstp.org/programmes/ideation)  
46. Incu-Tech Programme, 存取日期：5月 20, 2026， [https://www.hkpc.org/images/stories/2019/smeone/pdf/start\_tech\_en.pdf](https://www.hkpc.org/images/stories/2019/smeone/pdf/start_tech_en.pdf)  
47. Incu-App Programme, 存取日期：5月 20, 2026， [https://www.hkpc.org/images/stories/2019/smeone/pdf/start\_app\_en.pdf](https://www.hkpc.org/images/stories/2019/smeone/pdf/start_app_en.pdf)  
48. HKSTP Incu-Bio Programme \- SME Link, 存取日期：5月 20, 2026， [https://www.smelink.gov.hk/en/web/sme-portal/w/hkstp-incu-bio-programme.html](https://www.smelink.gov.hk/en/web/sme-portal/w/hkstp-incu-bio-programme.html)  
49. HKSTP-incubation \- Hong Kong Science & Technology Parks Corporation, 存取日期：5月 20, 2026， [https://www.hkstp.org/en/programmes/incubation/incubation-programme](https://www.hkstp.org/en/programmes/incubation/incubation-programme)  
50. Eligibility Criteria1 \- Hong Kong Science & Technology Parks Corporation, 存取日期：5月 20, 2026， [https://www.hkstp.org/-/media/corpsite/assets/programmes/incubation/eligibility\_criteria\_ipg\_v12.pdf?rev=9d29a766caf845909abf2662df338fa2\&hash=D0019C0CCE9203F25857F830CEFC90D7](https://www.hkstp.org/-/media/corpsite/assets/programmes/incubation/eligibility_criteria_ipg_v12.pdf?rev=9d29a766caf845909abf2662df338fa2&hash=D0019C0CCE9203F25857F830CEFC90D7)  
51. TSSSU@HKU \- HKU TEC \- Techno-Entrepreneurship Core, 存取日期：5月 20, 2026， [https://tec.hku.hk/hkutsssu/](https://tec.hku.hk/hkutsssu/)  
52. TSSSU@HKU \- Funding \- HKU Technology Transfer Office / Versitech Ltd., 存取日期：5月 20, 2026， [https://www.tto.hku.hk/funding/tsssu](https://www.tto.hku.hk/funding/tsssu)  
53. Grants & Investment \- HKU TEC \- Techno-Entrepreneurship Core, 存取日期：5月 20, 2026， [https://tec.hku.hk/grants-investment/](https://tec.hku.hk/grants-investment/)  
54. Startup Funding in Hong Kong: University Programmes for Student Founders and Early-Stage Startups \- Ventureport, 存取日期：5月 20, 2026， [https://www.ventureport.com/news/hong-kong-university-programmes-startups-students-founders](https://www.ventureport.com/news/hong-kong-university-programmes-startups-students-founders)  
55. Enterprise Support Scheme \- SME Link, 存取日期：5月 20, 2026， [https://www.smelink.gov.hk/en/web/sme-portal/w/enterprise-support-scheme.html](https://www.smelink.gov.hk/en/web/sme-portal/w/enterprise-support-scheme.html)  
56. ESS FAQ-EN \- Innovation and Technology Fund, 存取日期：5月 20, 2026， [https://www.itf.gov.hk/filemanager/en/content\_30/FAQ-EN\_20230324.pdf](https://www.itf.gov.hk/filemanager/en/content_30/FAQ-EN_20230324.pdf)  
57. Enterprise Support Scheme (ESS) \- Guide to Filling in the Application Form (ITF Form 7.2) \- Innovation and Technology Fund, 存取日期：5月 20, 2026， [https://www.itf.gov.hk/filemanager/publication/en/upload/1150/ess-guide-e\_201903.pdf](https://www.itf.gov.hk/filemanager/publication/en/upload/1150/ess-guide-e_201903.pdf)  
58. Enterprise Support Scheme (ESS) \- Real Inbound Consulting, 存取日期：5月 20, 2026， [https://www.realinboundconsulting.com/enterprise-support-scheme-ess.html](https://www.realinboundconsulting.com/enterprise-support-scheme-ess.html)  
59. Cyberport Creative Micro Fund (CCMF) \- StartmeupHK, 存取日期：5月 20, 2026， [https://www.startmeup.hk/resources/lorrem-ipsum-8/](https://www.startmeup.hk/resources/lorrem-ipsum-8/)  
60. Note for submitting the online application form of Cyberport Creative Micro Fund (CCMF), 存取日期：5月 20, 2026， [https://sa.hkbu.edu.hk/content/dam/sa-assets/cc-assets/document/Att-Note%20for%20submitting%20the%20online%20application%20form%20of%20Cyberport%20Creative%20Micro%20Fund.pdf](https://sa.hkbu.edu.hk/content/dam/sa-assets/cc-assets/document/Att-Note%20for%20submitting%20the%20online%20application%20form%20of%20Cyberport%20Creative%20Micro%20Fund.pdf)  
61. Public Sector Trial Scheme for Incubatees & Graduate Tenants of Hong Kong Science & Technology Parks Corporation and Hong Kong Cyberport Management Company Limited \- FundFluent, 存取日期：5月 20, 2026， [https://www.fundfluent.io/funding-programs/hk-public-sector-trial-scheme-hkstp-cyberport](https://www.fundfluent.io/funding-programs/hk-public-sector-trial-scheme-hkstp-cyberport)  
62. Press Releases \- CFS announces test results of targeted surveillance on nutrition labelling of prepackaged sauce \- Food and Environmental Hygiene Department, 存取日期：5月 20, 2026， [https://www.fehd.gov.hk/english/news/details/20250731\_11729.html](https://www.fehd.gov.hk/english/news/details/20250731_11729.html)  
63. Publications and Other Documents Including Press Release on Nutrition Labelling, 存取日期：5月 20, 2026， [https://www.cfs.gov.hk/english/programme/programme\_nifl/programme\_nifl\_Joint\_Feature\_Articles.html](https://www.cfs.gov.hk/english/programme/programme_nifl/programme_nifl_Joint_Feature_Articles.html)  
64. Nutrient Information Inquiry \- Centre for Food Safety, 存取日期：5月 20, 2026， [https://www.cfs.gov.hk/english/nutrient/index.php](https://www.cfs.gov.hk/english/nutrient/index.php)

[image1]: <data:image/png;base64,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afe+da2NX8+hARuB/b36zD0gGMXxJPSNhcrIeSd9/2FtXCvko6f7wvP6enooszZOMGrrLka2ve/YngTPRVeyvX09o7r3tddDZbsLfNBDYrstXI/sk928/nUQOGmyhUMDthrkXiwjWcNorGtZZNDLmmt+M5LPLnrbe3U026tgVzyf4JdAvLct5NePe9++XdA3bORY9Lu7az6aAKgP8hP6+q5oO2+72Ddg28XfRPundgBZbpZbnwiWeT75GVQDC8VHxsmLbhG5ncDRyyETAAHWk/vMPWAlW4/egJVo73hFRnBk2O+kEfTwBxsngc6OgqZdcJx7iF2cZnrbo2+jXaDbIuzorY3906MdXZ8Eu+trAeG+8O7l10ULWtk9ff6cTwB+NsYB229N6VVxYQtkEZFP8LrYf2Wd5GqWIxLSU2J5J0dkF/wl4FuiHZPVl8qfHZfuX+MnWBsdsd0a6W2PI8rbg+0RFPE+2ejoHl4fh/uxC4WdY3SYI1l0mCDwe6MFjLxi9PvR3iP86Wh6zo7klbH87w0iIheMO2NyS9Mf2x0bgjb1/LbJbWX3VERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERETkVs//A+08+DtdmS+8AAAAAElFTkSuQmCC>

[image2]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAAbCAYAAAApvkyGAAABmElEQVR4Xu2VzSsGURSHj1C+pZSElLBQpJSFZCHZSFmzVOxslf9ASWItK0mUJLGwUBaUko2lko2yYMNK4ffrzMt9r4/5upPSferpnXfumeme6dxzRDwej8eTLZPwBl4Hv6dwFZZ/hjinHk7BtuC6WXQf3WaQS2rhFdyHJdZaFvTAZ/hmOA+LzSCX9MMXOGsvfMMg7IOF9kIMmOAWHIPDsDp/2T3Togky0TCY2Ag8EC2rJKXMBFfsm1lRBLdFS5SlGpUC2AU3RcuLZykqTJDnfBzuwgXYmBfhkAbR5rIuuukkNMFluCHR3sGPcST6gQjL/hb2fkQ4ZAi+ipZpWqrgIRyQ3xNlmZcZ/yvhCdyRDJrcnGhHY9mkhQnuSXiCraKNKhdTAY9FR1VdcM8J/FocDeewxlqLQ5wSZVNieT7CzuBeLsG0+/hCC7yDaxK+MZukTYbPLcGJ4Jpw4N9LtDEViXZ4AR9Eh+wTvIQdZtAPuBgT7JjsnjOiiZ7BRVhqBv0VHM7semkGPeHzPPej4vjceTwej8fj+Se8A3PpPiR4w7cnAAAAAElFTkSuQmCC>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAZCAYAAABZ5IzrAAABQElEQVR4Xu2UsUoDURBFR1BQjDaKIWCbwkokZfwCQVCL6HdEEjsbTZFWCEIqLbQSGyvBIp2F32BhLWJlJaj3Mu/h7JAqu0uad+DA7rzAzs7crEgikZgeB/AX7rp6A37BE1c/hU1XKxQ2Mq4hNvoDe67OhmZcrVC24Tdsm9oavBed0LWpz8F1c18KfjV8+y7ch2+SbWjPXJfGBvyAF+F+Cx7DFfgCR7AiOrV++E3kCA6DHTifPZ6MmvxPgis5F10LmxgFl0Wnxml6+CI++LmIDd3BluiqyCJ8gq9wR3RqPsxL8FE0h4URJ8EHX8IFc8apfcJb0ZV5uO5nWPUHeYgNMdh+JWyIf/1DV4/w08DJzvqDPHANN/AsXFuYjQfJTs3C/NjPRWFsimbGU4ervhgoJT+TwuxcwXc4kPH5SiQSCcsfnsoz2Sa1N8sAAAAASUVORK5CYII=>

[image4]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAYCAYAAACfpi8JAAABPklEQVR4Xu2UTStGQRSAj1CEJPKVxfsDFKXsZGFrZ/n+AQtrfoEFpbBRUljIgi1ZWJClIgtZ+wVKWVjxnOZMd+70Uvdj9TZPPc2dc+Z2z9z5EEkk2oRhXMRJ7IhyMZpv4BKOWr8WnnHMnnvxGlezdI4dcTn/8QX8xt0gVgp9+RK7gtg+3mJfEPPc4SfOWH8IH/EVRyxWigE8jWIb+I4TUVxp4hYOWl/ff5AaCtGPtSoknPV/TOOH1LA0fxXyhXNRPKYbj8UtzVSUK0zZQnT263iP41GuFEX3iGcFzyS/VzqzdHF0ZlfYE8SOxJ2O/iAWMo97kp0qLWLb2kq8SP4eucE16+vav+GFuGJn8QlP8NDUP6Ntpc2qHOC5uBOgR1Of/S/3hegYvWv0fvlp4aaNr4TOpIHL1laeWSKRaEt+AdvbNVlBCyieAAAAAElFTkSuQmCC>

[image5]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAYCAYAAACfpi8JAAABMElEQVR4Xu2UIUsEQRiGP8FwonJBUBSDwSicIGi0GPVPmAyGa5cNBqsIwt2BmAwaLIrBsM0oJqMIYrEJFkH0edlZnB3vhF1WDmQeeLiZb3Zv39nZGbNI5J8wgas4g0PB2G/M4iYOhwNluMUp1x7BS9z6Hu7LBr5jgmP5oeJo9meWn9E+XuOoVwvRmzjAc6soyDgeB7UWPuJ0UM9Q6F1ctvTexCoIoof1CvKKjaCeoSVpWvo2/zzIGy4FdTFp6dLVXX9gQXZwxetXFqToN6Id1sG28wFf8AgXvesKo3W+wJpX61r/WWqbK6Ccxxun2v5/lOLO8ufIFW67vrbpPZ7azwcpaOLsFbowh3iCC7jn2tnHmAXRNf5ZowPvGT/xA59wzRsvhZZnDtfdr/qRSCQS8gXatDU2YbOtygAAAABJRU5ErkJggg==>

[image6]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF0AAAAcCAYAAAADdbMKAAACjUlEQVR4Xu2YQYhNURjH/2KUMBZkUopEKCWxM1lJKMICKSuFNEmEzMJmxoKlFGFjgZJslCTlxVJZKBulsFEKJVYK/3/fOe555907Gbn3vZm+X/3q3XPuNOd89zvfOfcCjuM4juM4k4Hp9Cp9Rd/T1/Qu7adD9GVoj31P6MLwd9foF/qWPqNL0Tsspxdgc9tHZ7R3V6L79tPFWXst7KK/6LasfS39Hjyd9U2hZ+n6rL3bbKQvYEkwlZ6hV2hfelPGAfqIfoTNVfOuHQW7LOh6GD+D57K+NbCgK/i9gjL1IR1O2rQy39DNSVvObNgD0vwbC/og/UGPJ23z6T0UmX4j6VPWjMIm1Euspl/RnjyzaIteTNqqaDTosYzEEqLsPUV30nfBNOg76N7kulfYgs4VG4OuvWpa0l5Go0FfST+hyAaVjhN0Ln0ebMEmoBVwHp2b0wbYxhU9Ahu8lu1YqBS0xuFBVFNWJmPQpX6PRaNBX4Aim9PSkQ5Y6lSjFVA1KD20uFr0UO7Qw0V37UzIoGsJ7oaVFTGTPg5qM9oKWwFlm6cm9AC2PwjdcxOdG3Cd6OSiTb8s6BpL2bhTPOj/wIQKehyYAnsZ7fVaJUfqRegWrKaXsYQ+pQPhegXsYS36c0c5/7Omawwf6KGkbR7s5e9vHn5Xgl72D2PQlUF7sr6U7bDJ6ewuT8L2gCbR6eQ2vYQiq1fBkinOS8dKrepj4Tql0aDHUjASfqdoY5T30XliSVEm5W+t3UArS6eto7Dg6dPFEIp56WT2GXYCi2iz16eOb7CNWP3x84dKVm0oA1TDc5YFtUyr0ErRa3StAxwHOoGto5vonKxvUqA6eh2WHfrGUVXzHcdxHMdxHMdxus5vGkKjuDsxNPQAAAAASUVORK5CYII=>

[image7]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAaCAYAAAAaAmTUAAABqUlEQVR4Xu3VTyilURjH8WcayhQplKaxEMkMYsoOWVmwZiFir7GciZSysZOFjYUpSVkYolBWko2ShY0IxQaZsrRhYb4/59y815VSt+tec3716b3nuef+Oe953+c1CwkJCflfUoU93OIef3GEQ/xB+ePUzEgWFrCPIl/75GsHKPG1jMgXnGEaHyL1UXO71RappX2acIfuSE07s44rVEbqaZ8BXONbpNaOG/Rb/G6ldXKwhhP0oAOL2EazZdBClDJcYgqfvdy4GRmUCUu8xKKpxSx+Y8ncYksxhl+Y9ONGcy1eTWPQf6bPXHdUi1e7H8ZX7KDQkhztwKb33G6oJW+gAvn4aa4ZrKLGz9FRY72ve08LzkY9ls19r5rJClrNPQZ+PHwySdEP6GxdmGu9emAeoyE6ibRY4lnUn9QOaIcUHTVWXYuZicyLLUbpxBzqzC0q5dGlpz+q+0opQLW5nYxdljpqXGwvL0bvb2Hcv0551Ml6MW/uzOry0OWkh6gahjqfjhp/xy5O0WXuHjvHkLmOqYx4b5qPyHtS00JVe03r1v0iISEhISHvI/8AOCdJqLLZHG4AAAAASUVORK5CYII=>

[image8]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAYCAYAAACfpi8JAAABQUlEQVR4Xu2UOy9EQRiGP0FC3BKEEIVIFBKJwg/QqfgV2yg0JKJWaikkolEpiM6lUGxUOlS0FFQaid7zZmayZyeO7GWqzTzJk53zzdmcd+Z8Z8wymQ5hDFdwGruiuSK9OB7VRnA4qrXEI076cT9e40Ztuo5l/MR3fMU9SxRCq7/AnkLtAO9woFALKMhhXEzBEJ5GtV18w6moLkIQLWDU3KtKgh72V5BvXIrqYgHv8RKP8QF3LEGgsiA/5lYfM2GuL8KD5/DDynuqYZoNEjOIVa/GLdNsj6zjltV2JAQpu79h1HRX2FeonVj5Cqv4Za5XRLIdEc9Wf47c4qa/nsEXPDcXVv2x6ufEvLlzpe0eEUd4hou478c6LUUIont01mj7b3AbK/jk/9P2VyP0emZxzf/q+j+6zTWy+iXsZCaT6Xx+AfW1MpKzPpnJAAAAAElFTkSuQmCC>