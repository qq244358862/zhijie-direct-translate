# 直接翻译 · Direct Translate

[官网 / Website](https://qq244358862.github.io/zhijie-direct-translate/) · [报告问题 / Report a bug](https://github.com/qq244358862/zhijie-direct-translate/issues/new?template=bug-report.yml) · [功能建议 / Suggest an improvement](https://github.com/qq244358862/zhijie-direct-translate/issues/new?template=feature-request.yml)

网页与 PDF 双语阅读、输入框原位翻译、本地保存阅读成果。网站支持简体中文、繁体中文和英文；功能说明版本 0.8.5；实际可安装版本以商店为准。

Bilingual webpage and PDF reading, in-place input translation, and locally saved reading progress. The website supports Simplified Chinese, Traditional Chinese, and English. Feature guide version: 0.8.5; see the store listing for the available release.

本仓库用于产品介绍页和公开反馈。不包含扩展源码或安装包。请通过官网入口进入 Chrome 应用商店安装。网页、PDF 与划词的阅读目标可选简体中文或英语，支持中英互译；OCR 支持印刷英文、德文，不支持中文图片识别。

This repository hosts the product website and public feedback. It does not distribute the extension source or installation packages. Install through the Chrome Web Store link on the website. Webpage, PDF and selection reading targets are Simplified Chinese and English, supporting translation between those languages. OCR supports printed English and German, not Chinese images.

## Feedback / 反馈 / 回饋

Use the language you prefer. Include the extension version, browser, and steps to reproduce. Issues are public; do not attach API keys, passwords, or private PDFs.

可使用你习惯的语言。请提供软件版本、浏览器和复现步骤。反馈公开，请勿附上密钥、密码或私人 PDF。

可使用你習慣的語言。請提供軟體版本、瀏覽器和重現步驟。回報公開，請勿附上金鑰、密碼或私人 PDF。

## Website deployment

GitHub Pages uses the files in site/. Push changes to main or run the Publish product website workflow. No backend, analytics, or remote scripts are embedded. Contact links open external services only when selected.

## Reading and data choices / 阅读与资料选择

自 0.8.5 起，在线 PDF 仅接受 HTTPS 直达链接且不跟随跳转。其他来源请先下载，再打开本地文件。From 0.8.5, online PDFs require direct HTTPS URLs without redirects; download other sources first and open the local file.

打开网页自动翻译默认关闭，需用户启用和授权，沿用当前翻译服务。PDF 默认在本机保存，也可在打开或导入前选择“仅本次阅读”。删除文档清理关联缓存，导出阅读包包含完整原 PDF 且未加密，外部备份须另行删除。使用 API 前确认接收地址与发送范围，可在设置撤回；API Key 存于浏览器扩展本地，不进入 PDF 记录或阅读包。机器翻译和 OCR 可能有误，重要内容请核对原文。

Automatic webpage translation is off by default and requires opt-in and permission; it uses the current translation service. PDFs save locally by default, with session-only reading available before opening or importing. Deleting a document clears its linked cache. Reading-package exports include the complete original PDF and are unencrypted; remove external backups separately. Review and confirm the API recipient and sending scope before use; withdraw in settings. API keys stay in local browser extension settings and are excluded from PDF records and reading packages. Machine translation and OCR may be wrong; check important content against the original.

## Selection and persistent input translation / 划词与持续输入翻译

划词翻译默认关闭。开启并授权后，选中中文或英文可按阅读目标翻译；英文单词有词典音标和英语词义，点击使用本地英语语音朗读。API 模式提供解释、例句及英文重点词，支持查词后返回段落；每次最多 4,000 字符。单词联网查询 Free Dictionary API，本地翻译也会查词；不附带页面 URL、相邻正文或 API Key。结果仅在本页内存保留最多 50 项。三次空格持续启用另有独立开关，刷新和重启后无需再次点击工具栏；不会自动提交表单。新版也改善了 Notion 等只读文档的译文显示。

Selection translation is off by default. After opt-in and website permission, select Chinese or English for translation into the reading target. English words offer dictionary phonetics and English definitions, with local English speech on click. API mode adds explanations, examples and English key terms, with lookup and return to the passage. Selections are limited to 4,000 characters. Single words go to Free Dictionary API even in local translation mode, without the page URL, surrounding text or translation API key. Up to 50 results remain in page memory only. Persistent triple-Space input translation has a separate switch and survives refreshes and browser restarts without another toolbar click; it never submits forms. The update also improves translation display on read-only documents such as Notion.
