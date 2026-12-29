# Harness配色

[![GitHub release](https://img.shields.io/github/v/release/Justin020823/dsh-harness-palette?style=flat-square)](https://github.com/Justin020823/dsh-harness-palette/releases)
[![GitHub stars](https://img.shields.io/github/stars/Justin020823/dsh-harness-palette?style=flat-square)](https://github.com/Justin020823/dsh-harness-palette/stargazers)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](./LICENSE)

当前版本：**1.7.1**。

为 DeepSeek Harness 提供多种配色主题。

在更新版本的 DeepSeek Harness 下可能不可用。

源码与发行版：<https://github.com/Justin020823/dsh-harness-palette>。如果这个插件对你有帮助，欢迎到仓库点一个 Star。

## 安装

三种安装方式都请先把 `.tgz` 放在长期保留的固定目录，安装后不要删除或移动。当前运行使用 profile 内已安装的文件，不依赖原归档；但 DSH 升级或重新安装 profile 需要重建依赖时，会按 profile 中记录的绝对路径重新读取 `.tgz`。

### 从 GitHub Release 安装

1. 打开 [Releases](https://github.com/Justin020823/dsh-harness-palette/releases)，下载 `dsh-harness-palette-1.7.1.tgz` 并保存到固定目录。
2. 在 DeepSeek Harness 中进入「插件 → 添加插件」。
3. 在包名输入框中填写 `.tgz` 的**完整绝对路径**，点击安装并按界面提示启用。
4. 安装后从侧边栏打开「Harness配色」。
5. 保留下载的 `.tgz`，不要删除或移动。

`.tgz` 是插件安装包；「添加插件」的输入框不是文件选择器，需要填写文件的完整路径。

### 用 CLI 安装

先完全退出正在使用目标 profile 的 DeepSeek Harness，再执行：

```powershell
dsh plugin --profile desktop add "C:\path\to\dsh-harness-palette-1.7.1.tgz"
```

- 将 `desktop` 替换为实际 profile 名称：Desktop 通常为 `desktop`，Web 通常为 `web`。
- 将引号内的路径替换为 `.tgz` 的完整绝对路径。
- 使用长期保留的 `.tgz`；安装后不要删除或移动，DSH 重建 profile 依赖时会从该路径重新读取。
- 若 Windows Desktop 的 `dsh` 不在 PATH 中，可使用 DSH 安装目录下的 `resources\runtime\cli\bin\dsh.cmd`。
- 安装后重新启动 Harness，再从侧边栏打开「Harness配色」。

### 由 DSH Agent 安装

先将 `.tgz` 放到长期保留的固定目录，再让已启用插件管理工具且具有安装权限的 DSH Agent 通过 `plugin_manager` 从该位置安装；安装后不要删除或移动该 `.tgz`。Agent 必须能访问该本地文件；其他 AI 还需要能运行 DSH CLI 或调用 DSH 插件管理接口。

## 第三方素材声明

`icon.png` 取自本机已安装的 DeepSeek Harness 资源，侧边栏鲸鱼图形来自安装的官方组件，二者仅用于本地主题插件的标识。DeepSeek Harness 名称和图形归原权利人所有。本插件是第三方伴随插件，并非 DeepSeek 官方发行。

## 许可证

本项目采用 [MIT License](./LICENSE)。
