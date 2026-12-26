# Vector Dominion 手機版

手機瀏覽器就能玩的噴射戰機遊戲。用 three.js（WebGL 2）繪圖，iPhone 需要 iOS 16.4 以上。

## 三個關卡

- 空戰：F-22、F-16、F-15E
- 空軍基地防衛：F-22、F-16、F-15E
- 航母打擊：F-35C、F/A-18E

彈藥只能回基地或航母補充，可由電腦降落或自己降落。F-22、F-35 發射飛彈時會打開彈艙；F-22 有向量噴嘴。

## 飛行物理

與電腦版 4.4 相同的能量機動模型：標準大氣、隨攻角變化的升阻力與失速、G 力與攻角保護、隨高度和速度變化的推力。急轉彎會掉速，要俯衝或開後燃才能把速度拿回來。預設的輔助操控會幫忙保留速度並自動避免撞地，設定中可改成專家操控。

## 資料夾

- 根目錄：發布用的網頁（`index.html`、`game.js`、`style.css`、`assets/`）
- `source/src`：遊戲程式
- `source/tools/bake.py`：從電腦版轉出手機用的模型、地形和音效
- `source/tools/gear.py`：把起落架、艙蓋拆開並算出鉸鏈（需要 scipy）
- `source/build.sh`：把 `source/src` 打包成 `game.js`（需要 three.js r188 放在 `source/vendor`，並在 `source/tools` 執行 `npm i esbuild`）

## 授權

免費遊戲，**不得用於商業用途**。3D 模型來自 Sketchfab，經過簡化、重新上色與調整大小。

| 模型 | 作者 | 授權 |
|---|---|---|
| [Lockheed Martin F-22A Raptor (09-4191)](https://sketchfab.com/3d-models/lockheed-martin-f-22a-raptor-09-4191-a2da04dadf534b5ebe0c31ca082241a4) | mgg8 | CC0 1.0 |
| [Fighter F22 Raptor](https://sketchfab.com/3d-models/fighter-f22-raptor-42ffa75b3e104930a17395dddf0be3df) | AndresHM99 | CC BY 4.0 |
| [F-16 Fighting Falcon](https://sketchfab.com/3d-models/f-16-fighting-falcon-fighter-jet-free-f0b00989e5634764848ef2c235c64db5) | bohmerang | CC BY-NC-SA 4.0 |
| [F-15E Strike Eagle](https://sketchfab.com/3d-models/f-15e-strike-eagle-fighter-jet-free-fff7d75490474e9b964d90cc031c8d01) | bohmerang | CC BY-NC-SA 4.0 |
| [F-35 Lightning II](https://sketchfab.com/3d-models/f-35-lightning-ii-fighter-jet-free-b1ab1c0090e34b0fbfe667e706023e6d) | bohmerang | CC BY-NC-SA 4.0 |
| [Boeing B-52 Stratofortress](https://sketchfab.com/3d-models/boeing-b-52-stratofortress-38b0c64bd552431394efa8625d7f5144) | bohmerang | CC BY 4.0 |
| [B1](https://sketchfab.com/3d-models/b1-59371234237e496da0f67cfcdc3acb20) | manilov.ap | CC BY 4.0 |
| [Lowpoly B2 Spirit bomber](https://sketchfab.com/3d-models/lowpoly-b2-spirit-bomber-2ab3be1422064393a70485ee26e84cbe) | SIpriv | CC BY 4.0 |
| [Type-055 Destroyer](https://sketchfab.com/3d-models/type-055-destroyer-f0a96b2475da407eb6ea2b430ba9ea85) | SB-129 | CC BY 4.0 |
| [Carrier Scene](https://sketchfab.com/3d-models/carrier-scene-63968ab3f89d4a0ea8e8bae4f91ab40e)（航母） | Usman Zia | CC BY 4.0 |
| [FA-18E with AGM-154A1 JSOW](https://sketchfab.com/3d-models/fa-18e-with-agm-154a1-jsow-fa556e5fd6e646429cf783de8d50f75a)（F/A-18E、AGM-154） | Jeyhun1985 | CC BY 4.0 |

轉換後的 F-16、F-15、F-35 模型以 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 分享。[CC BY 4.0 條款](https://creativecommons.org/licenses/by/4.0/)。three.js 為 MIT 授權，全文見 `THREE-LICENSE.txt`。

本遊戲與任何軍方或飛機製造商無關。

字型：Big Shoulders Stencil、B612（SIL OFL 1.1，見 `fonts/OFL.txt`）。封面圖片由電腦版的遊戲引擎算出。
