---
title: Getting started
description: Install Atlas and your first map pack.
---

Atlas is a map browser. It does not include maps, so you always install at least two things: Atlas, and one or more map packs.

## Install

1. Install [Atlas](https://www.curseforge.com/wow/addons/atlas).
2. Choose one or more [map packs](../map-packs/).
3. On each download page, select a file for your WoW client and game version.
4. If WoW is running, restart the game.
5. In your character's AddOns list, make sure Atlas and the map packs are enabled.
6. Type `/atlas` in the game to open it.

For example, to browse Burning Crusade dungeons, install both **Atlas** and **Atlas Burning Crusade**.

## Install by hand

Extract the addon folders into `Interface/AddOns` for the WoW client you play.

Inside your World of Warcraft folder, each version has its own folder:

| WoW version | Folder |
| --- | --- |
| Retail | `_retail_` |
| WoW Forever | `_forever_` |
| Classic Era | `_classic_era_` |
| Burning Crusade Classic Anniversary | `_anniversary_` |
| Mists of Pandaria Classic | `_classic_` |

Watch out for `_classic_`: it holds Mists of Pandaria Classic. The original level 60 game is in `_classic_era_`.

Each addon folder must sit directly inside `AddOns` and contain its `.toc` file. If your ZIP program created an extra folder around it, move the addon folder out.

When you upgrade from a much older version, remove Atlas folders you no longer use.
