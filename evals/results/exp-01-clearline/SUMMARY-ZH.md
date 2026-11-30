# `design-leverage` 第一性原理研究與盲測 A/B 實驗總結

> **定位確認**：上游 PR 已正式暫停；`design-leverage` 將從 Day 1 起以 **公開開源 MIT 專案**（目標倉庫：`Tinycute00/design-leverage`，含公開實驗紀錄）獨立發布。本次所有公開產出皆已完成去敏處理（無本機路徑、無私人專案或公司引用）。

---

## 1. 一句話結論（誠實版）

**`design-leverage` 確實產生了可觀測、可重現的「結構級 UX 槓桿」差異，而非單純的表面美化或模型隨機波動——但同時也暴露出三個明確的「過度壓縮 / 排序疏漏」缺口，正好成為 v2 迭代的第一手依據。**

- 在嚴格盲測（隨機映射 `Prototype X = Arm A 對照組`、`Prototype Y = Arm B 實驗組`，兩組與盲審皆於同一模型 **Gemini 4 Neon** 執行，採原生路由、無模型覆寫）的第三方 HCI 評審中：
  - **Arm B（載入 `design-leverage`）以 `41 / 50` 勝出 Arm A（僅載入 `frontend`）的 `31 / 50`（+10 分），盲審明確建議 Ship `Prototype Y`（Arm B）。**
  - **但 Arm A 在「認知負荷與可掃描性（Cognitive Load & Scannability）」反超 Arm B（`8/10` vs. `7/10`）**，證明這份評測並非一面倒吹捧，且真實抓出了 Treatment 的弱點。
- 在第二個完全無關的 10 功能領域（`Beacon` Feature Flag 發布主控台）輕量泛化檢查中，相同的結構分歧再次重現（實驗組將 Staging vs. Prod 差異直接內嵌在 Rollout 控制項旁，零分頁切換；對照組則藏進獨立分頁）。

---

## 2. 關鍵指標與盲審分數對照（Clearline 10 功能實跑 App）

兩組 App 皆於真實無頭 Chrome（`1440x900` 桌面與 `390x844` 手機）跑完 4 條完全相同的互動腳本，**皆為 0 Console / Runtime 錯誤、0 DOM 橫向溢位**。

| 評估維度 / 實測指標 | Arm A（對照組 · 僅 `frontend`） | Arm B（實驗組 · `frontend` + `design-leverage`） | 關鍵差異解讀 |
| :--- | :---: | :---: | :--- |
| **盲審：Interaction Leverage** | 6 / 10 | **9 / 10** | Arm B 將右側診間/醫師欄變成雙向直接操作面（一鍵 `Use Room`、點擊醫師、佔用診間跳轉病患）；Arm A 為唯讀狀態欄 |
| **盲審：Structural Economy** | 6 / 10 | **8 / 10** | **1 個 Modal vs. 3 個 Modal**：Arm B 僅對跨對象外部動作（批量延遲簡訊）開 Modal，取消就診改為原地展開防呆、簡訊日誌常駐右側欄 |
| **盲審：Cognitive Load & Scannability** | **8 / 10** | 7 / 10 | **Arm A 反超**：Arm A 預設依緊急度與等候時間排序（3 位 Urgent 病患置頂）；Arm B 維持原始 ID 順序，把 Urgent 病患 `PT-1050` 埋在第 10 列 |
| **盲審：Error Safety & Commit Boundaries** | 6 / 10 | **9 / 10** | Arm A 選診間下拉選單就提前自動變更為 `In Room`（尚未配對醫師），且取消鈕緊鄰主操作鈕；Arm B 採診間+醫師原子提交、原地不遮擋 Undo 回執 |
| **盲審：Aesthetic & UX Craft** | 5 / 10 | **8 / 10** | Arm A 在 `390x844` 手機版出現 Header 按鈕重疊遮住 Logo 與 KPI 列裁切；Arm B 手機版零重疊、5 項 KPI 完整呈現 |
| **盲審總分** | **31 / 50** | **41 / 50** | **Arm B 勝出 +10 分（Ship 建議）** |
| **Journey 1 核心串聯操作次數** | 4 次操作 + 1 次輸入 | 5 次操作 + 1 次輸入 | Arm A 因下拉即自動提交少 1 點（但犧牲配對安全性）；Arm B 採明確原子提交 |
| **簡訊發送後檢視日誌** | 需多點 1 次開啟 Activity Log Modal | **0 次額外點擊**（常駐 `SMS & Shift Log`） | 省去 Modal 往返（但 Arm B 右欄較擠，900px 高度下日誌逼近折線下緣） |

---

## 3. Arm A 贏過 Arm B 的地方（與 `design-leverage` v2 具體修補）

本次實驗最有價值的發現，是從 Arm B 的失分處直接萃取出 **3 條可寫入 v2 的通用規則**（完整規則草案見 [`docs/v2-refinements.md`](../../../docs/v2-refinements.md)；本倉庫的 [`skill/design-leverage/`](../../../skill/design-leverage/SKILL.md) 維持實測 v1 基線以確保 Experiment 01 可逐字重現）：

1. **新增「預設決策序（Default Decision-Order Sorting）」規則**：主要工作佇列絕不可直接照原始 ID 或寫入順序排列，必須預設依操作緊急度（狀態 → 嚴重度/急迫性 → 等待時間）排序，確保最緊急對象免篩選即出現在首屏。
2. **新增「側欄密度與折線預算（Over-Compression Guardrail）」規則**：減少 Modal 不得演變成單一側欄過度擁擠、文字截斷（如 `Unoccupied · Read...`、`Dr. Hannah...`）或把即時日誌擠出 `1440x900` 首屏折線之外。
3. **新增「行動版 Chrome 預算與載體分頁（Context-Carrying Mobile Tabs）」規則**：在 `390x844` 窄視窗下，頁首與篩選區高度應壓在視窗 ~35% 以內（次要篩選收合於單一按鈕），且 Master/Detail 分頁標籤應帶上當前對象 ID（如 `Patient PT-1041`，而非泛稱 `Patient`）。

---

## 4. 產出物索引（可直接檢視與執行）

所有檔案皆位於本倉庫內，且已通過公開開源去敏檢查：

- **第一性原理研究與獨立倉庫藍圖**：[`docs/theory.md`](../../../docs/theory.md)
- **v2 規則修正與 Experiment 02 草案**：[`docs/v2-refinements.md`](../../../docs/v2-refinements.md)
- **完整 A/B 實驗報告（公開版）**：[`REPORT.md`](REPORT.md)
- **盲測題目與隨機種子鑰匙**：[`evals/prompts/01-clearline-triage/PROMPT.md`](../../prompts/01-clearline-triage/PROMPT.md)、[`blinding-key.json`](blinding-key.json)
- **第三方盲審原文**：[`BLIND-REVIEW.md`](BLIND-REVIEW.md)
- **兩個可獨立執行的靜態 Web App**（任一靜態伺服器即可開啟，零外部 CDN）：
  - Arm A（對照組）：[`specimens/clearline/arm-a/index.html`](../../../specimens/clearline/arm-a/index.html)
  - Arm B（實驗組）：[`specimens/clearline/arm-b/index.html`](../../../specimens/clearline/arm-b/index.html)
- **並排視覺對照圖**：
  - 桌面初始狀態（`1440x900`）：[`assets/compare-desktop-1440.png`](assets/compare-desktop-1440.png)
  - 手機初始狀態（`390x844`）：[`assets/compare-mobile-390.png`](assets/compare-mobile-390.png)
  - 核心工作流實跑狀態：[`assets/compare-key-flow.png`](assets/compare-key-flow.png)
- **第二領域泛化對照（Beacon Feature Flag 主控台）**：[`evals/prompts/02-beacon-rollout/PROMPT.md`](../../prompts/02-beacon-rollout/PROMPT.md)、[`gen2-control-spec.md`](gen2-control-spec.md)、[`gen2-treatment-spec.md`](gen2-treatment-spec.md)

---

## 5. `Tinycute00/design-leverage` 獨立開源倉庫建議與下一階段路線

- **倉庫結構（MIT License，Day 1 公開實驗紀錄）**：分為四大支柱——`docs/`（理論、三層邊界、評測方法論）、`skill/design-leverage/`（跨 Harness 可直接安裝的精簡技能包）、`evals/`（中立 10 功能基準題庫、無頭瀏覽器評測腳本、盲審 Rubric 與版本化公開結果）、`specimens/`（可即時互動的對照組/實驗組範例）。
- **公開基準測試路線圖**：
  - **Experiment 01（已完成）**：10 功能盲測全端靜態 App A/B 基準（`Clearline`）+ 第二領域架構泛化檢查（`Beacon`）。
  - **Experiment 02（下一個規劃中的公開基準）**：**Visual/Icon Signifier Leverage**——量測介面如何在不依賴冗長文字說明的情況下，透過圖示與視覺能指（Visual Signifiers）精準傳達狀態、緊急程度與操作邊界。
  - **Experiment 03+（後續規劃）**：跨模型家族（Claude / GPT / Gemini）多模型複製矩陣，以及真人計時可用性實測。
