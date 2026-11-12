# Whatajong

![whatajong](https://github.com/masylum/whatajong/blob/main/img.png?raw=true)

This is the code of the roguelike, Mahjong Solitaire, https://whatajong.com.

The game is located under `/src/renderer`, and can be run with `pnpm run dev`.

Tests are run using `pnpm run test`.

Enjoy!


不要直接改 wx 里的游戏代码。wx/game.js、wx/package-assets 和 wx/fonts 都是打包生成的，下次执行 pnpm run build:minigame 会被盖掉。

改这些地方：

玩法、界面、按钮：src/minigame/main.ts
原有规则和数据：src/renderer 里对应的文件
图片、音效：src/renderer/assets，仍然放原来的 webp 和 mp3
改完后在项目根目录运行：


pnpm run build:minigame
然后在微信开发者工具里重新编译。