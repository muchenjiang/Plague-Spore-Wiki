# <img src="icons/plague_core.png" width="52" align="middle" alt=""> 瘟疫孢子 · Plague Spore

《饥荒联机版》模组中文玩家 Wiki　·　作者 **沐小白**　·　适用 **v3.0.1**

**[阅读 GitHub Wiki](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki)**　｜　**[搜索玩家手册](https://muchenjiang.github.io/Plague-Spore-Wiki/)**

从[Steam 创意工坊](https://steamcommunity.com/sharedfiles/filedetails/?id=3861576128)获取模组。3.0.1 新增[游戏内手册](https://muchenjiang.github.io/Plague-Spore-Wiki/#guide)，修复空壳兵脚本加载问题。按 **Esc → 瘟疫孢子 · 手册** 或在聊天框输入 `/plaguehelp`，即可用简中或英文查阅 11 章操作说明。

进阶玩家可查看[菌丝母体战](https://muchenjiang.github.io/Plague-Spore-Wiki/#boss)。房主可在[房主指南](https://muchenjiang.github.io/Plague-Spore-Wiki/#server)对照数值预设和母体难度。

第一次发现紫色地皮？先在边缘找毒棘孢虫，拿到孢子微粒和荧光毒棘后，回炼金引擎做一面防毒护盾。想体验菌丝建筑与高阶武器，记得保留天然核心。

| 主题 | 入口 |
| --- | --- |
| 起步与路线 | [新手入门](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/新手入门) · [核心与共生](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/核心与共生) |
| 物品与掉落 | [33 条配方](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/配方图鉴) · [生物与材料](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/生物与材料) |
| 战斗 | [菌丝母体](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/菌丝母体) · [装备与修补](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/装备与修补) · [弹药与爆燃](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/弹药与爆燃) |
| 领地经营 | [菌丝建筑](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/菌丝建筑) · [投喂与空壳兵](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/投喂与空壳兵) · [洞穴与蘑菇树](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/洞穴与蘑菇树) |
| 服务器 | [世界设置、控制台与卸载](https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/房主指南) |

内容依据模组 3.0.1 的配方、数值和行为脚本整理。图标来自模组。此仓库提供玩家文档和网页阅读器，不包含模组安装包。

## 离线阅读和维护

下载本仓库并解压，双击 `index.html` 即可离线查询。浏览器中的搜索在本地进行。

正文由 GitHub Wiki 独立管理。维护者编辑并保存 Wiki 后，可在本仓库根目录运行以下命令，更新网页阅读器的内容。需要 Node.js 20 或更新版本。已有 Wiki 副本时，先在该副本中运行 `git pull --ff-only`，跳过克隆步骤。

```sh
git clone https://github.com/muchenjiang/Plague-Spore-Wiki.wiki.git ../wiki-source
npm install --no-save --ignore-scripts marked@16
node build.mjs ../wiki-source
```

先在本地打开 `index.html` 检查改动，再把生成的 `pages.js` 提交到主分支。添加新篇目时同步更新 `build.mjs` 中的导航条目和 Wiki 侧栏。
