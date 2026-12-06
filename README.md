<p align="center"><img src="extension/icon128.png" width="96" alt=""></p>

<h1 align="center">反转X</h1>

<p align="center">X 上的中文帖变成英文、英文帖变成中文；你用中文写，发出去的是地道英文。</p>

<p align="center">名字说的就是它做的事：每条帖子的语言都反过来，中文变英文，英文变中文。</p>

---

想读英文 AI 圈、也想用英文发言，但每条都要复制去翻译，太累了。这个 Chrome 扩展把这一步拿掉：

- **读**：时间线、评论区、长文里的英文帖自动显示成中文，中文帖显示成英文。每条旁边有个 ⇄，点一下看原文，再点回到译文。
- **只译成中文**：把「阅读方向」切成「只译成中文」，中文帖保持原样不动，英文、日文、韩文等其他语言的帖子一律译成中文。
- **写**：在回复框、发帖框、引用框里直接写中文，点发送时自动翻成地道的英文再发出。
- **发送语言**：发送策略三选一——「自动」按草稿和对方语言判断、「总是英文」一律翻、「不翻译」一律原样发出。
- **回复跟随对方**：回复一条中文帖或中文评论时，直接按你写的中文发，不翻译；对方是英文才翻。也可以设成一律翻成英文。
- **保持原文**：「自动」模式下，发帖框里写了中文，工具栏最右边会出现一个「文」字气泡图标，点亮它就按中文原样发出。
- **这些人不翻译**：在某人的主页点「这个账号的帖子都看原文」，以后这个账号的帖子都不翻译；设置页里也能增删。
- **屏蔽谩骂**：人身攻击、辱骂类的帖子直接隐藏。

翻译模型可以自己选：Claude、GPT、Gemini、DeepSeek，或者任何 OpenAI 兼容接口（OpenRouter、硅基流动、阿里云百炼、本机 Ollama……）。用你自己的 API key，没填 key 时先用 Google 翻译顶上。

## 安装

**从 Chrome 应用商店安装**：审核通过后补上链接。

**从源码安装**：

1. 下载这个仓库
2. Chrome 打开 `chrome://extensions`，右上角打开「开发者模式」
3. 点「加载已解压的扩展程序」，选仓库里的 `extension` 文件夹
4. 点工具栏上的图标，在「翻译模型」页选模型、填 API key，点「测试连接」

快捷键 `Alt` + `T` 随时开关阅读翻译。

## 隐私

插件没有自己的服务器。帖子文字只发给你自己选的翻译服务；API key 和设置只存在你的浏览器里。完整说明见 [PRIVACY.md](PRIVACY.md)。

## 改代码

`extension/` 里除了 `background.js` 都是源码，直接改。`background.js` 是打包出来的，源码在 `src/`：

```sh
npm install
npm run build
```

然后在 `chrome://extensions` 里点插件的刷新按钮。

## 许可

MIT。本插件与 X Corp. 没有关联。

---

<p align="center"><img src="https://raw.githubusercontent.com/alchaincyf/alchaincyf/main/assets/follow.svg" alt="关注花叔：公众号「花叔」、B站「花叔v」、小红书「花叔」" width="640"></p>

---

## English

**Flip for X** is a Chrome extension for reading and writing on X across Chinese and English. The name says what it does: every post flips language, Chinese to English and English to Chinese.

- **Read**: English posts show up in Chinese and Chinese posts in English, in the timeline, replies and articles. Click ⇄ to see the original.
- **Chinese only**: switch "reading direction" to Chinese-only and Chinese posts are left untouched while every other language is translated into Chinese.
- **Write**: type Chinese in any reply, post or quote box; it is translated into natural English when you press send.
- **Send language**: auto (judge from the draft and the other side), always English, or never translate.
- **Reply in their language**: replying to a Chinese post or comment sends your Chinese as is; only English targets get translated. Can be switched to always-English.
- **Keep original**: in auto mode, once you type Chinese in the post composer, a small icon appears in its toolbar; turn it on to post your Chinese as is.
- **Skip some accounts**: on a profile page, choose to keep that account untranslated; manage the list in settings.
- **Hide abuse**: insulting and harassing posts are hidden.

Bring your own model: Claude, GPT, Gemini, DeepSeek or any OpenAI-compatible endpoint, with your own API key. Without a key it falls back to Google Translate.

Install from source: open `chrome://extensions`, enable Developer mode, "Load unpacked" and pick the `extension` folder. Privacy: see [PRIVACY.md](PRIVACY.md). MIT licensed. Not affiliated with X Corp.
