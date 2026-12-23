---
title: 開始使用
description: 安裝 Atlas 與第一個地圖包。
---

Atlas 是地圖瀏覽器，本身不含地圖。因此至少要安裝兩樣東西：Atlas，以及一個以上的地圖包。

## 安裝

1. 安裝 [Atlas](https://www.curseforge.com/wow/addons/atlas)。
2. 選擇一個以上的[地圖包](../map-packs/)。
3. 在各下載頁面選擇符合您遊戲版本的檔案。
4. 如果魔獸世界正在執行，請重新啟動遊戲。
5. 在角色的插件列表裡，確認 Atlas 與地圖包都已啟用。
6. 在遊戲中輸入 `/atlas` 就能開啟。

舉例來說，想看《燃燒的遠征》的副本，就要同時安裝 **Atlas** 與 **Atlas 燃燒的遠征**。

## 手動安裝

把插件資料夾解壓縮到您所玩版本的 `Interface/AddOns` 裡。

World of Warcraft 資料夾裡，每個版本都有自己的資料夾：

| WoW 版本 | 資料夾 |
| --- | --- |
| 正式服 | `_retail_` |
| WoW Forever | `_forever_` |
| 《魔獸世界》經典版：經典時期、專家模式、探索賽季 | `_classic_era_` |
| 《燃燒的遠征》週年紀念 | `_anniversary_` |
| 《潘達利亞之謎》經典版 | `_classic_` |

請留意 `_classic_`：它是《潘達利亞之謎》經典版的資料夾。等級上限 60 的《魔獸世界》經典版在 `_classic_era_`。

每個插件資料夾都要直接放在 `AddOns` 底下，裡面要有對應的 `.toc` 檔。如果解壓縮時多包了一層資料夾，請把插件資料夾移出來。

從很舊的版本升級時，請移除不再使用的 Atlas 資料夾。
