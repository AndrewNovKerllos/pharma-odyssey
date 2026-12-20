# 药途：制药人生模拟器

[在线体验《命运交织》](https://andrewnovkerllos.github.io/pharma-odyssey/)

如果一笔投资能让项目活下去，却会让你失去公司的控制权，你会接受吗？

在 14 次四选一决策中，玩家带领一家虚构制药企业从立项走到上市后监测。项目资金、时间、安全、声誉和公益会影响结局。游戏包含 12 种身份、30 项天赋、6 位伙伴、180 道题和 36 个结局。选择「今日同局」或交换挑战码，可以比较不同决策的结果。

## 运行

推荐在线游玩。如果要离线使用，请按下方步骤生成单文件版。直接双击源码目录中的分文件入口时，浏览器的本地文件限制可能阻止 PNG 导出。无需服务器、登录或 API 密钥。游戏进度保存在本机浏览器，跨设备不自动同步。游戏不会将玩家输入的公司名上传到服务器。

## 开发与验证

使用 Node.js 22 或更新版本。以下命令均在仓库根目录执行，无需安装 npm 依赖。

| 命令 | 用途 |
| --- | --- |
| `node test05.cjs` | 用固定种子模拟 10 万局，更新结局频次及本地图鉴 |
| `node build05.cjs` | 把脚本和图片嵌入 `dist/index.html`，生成单文件离线版 |
| `node check05.cjs` | 构建后执行模拟界面流程测试 |

GitHub Pages 从 main 分支根目录发布。网页直接使用源文件，离线版只需在需要时本地生成。

## 主要文件

- `assets/base.js`、`world.js`、`fate.js` 定义题目、身份、天赋和剧情。
- `assets/career.js` 处理数值变化和结局判定。
- `assets/play.js`、`ui.js`、`report.js` 提供互动、界面和报告导出。
- `assets/frequency.js` 记录开发模拟频次，不能视为真实玩家的通关概率。

## 教学范围与署名

本项目由 AndrewNovKerllos 使用 AI 辅助开发，人物、金额、情节和评分均为虚构，仅作科普体验。游戏内知识卡区分中国药事资料与美国 FDA 流程，具体政策请查阅原始资料。中文资料包括[药品管理法](https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2023/art_b73ec9dabb2d468281d6c994b4bcdaf8.html)，美国流程参考 [FDA 药品开发流程](https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process)。

本仓库原创代码采用 [MIT 许可证](LICENSE)。该许可不涵盖 PNG 美术素材。美术素材用于本游戏展示，仓库未单独授予其独立再分发许可。

二维码组件来自 Kazuhiko Arase 的 qrcode-generator 1.4.4，保留其 [MIT 许可](assets/QR-LICENSE.txt)。园区、人物和结局插画由 AI 辅助生成。
