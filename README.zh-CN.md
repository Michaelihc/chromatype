# Chromatype

[English](README.md)

Chromatype 可在浏览器中将图像转换为彩色字符画。每个采样像素会根据亮度选择字符，同时保留原图颜色。

## 功能

- 拖放、选择或粘贴图像
- 调整字符列数、对比度和饱和度
- 从暗到亮排列的经典、方块和二进制字符梯度
- 使用最近邻缩放和实心方块的精确像素豆腐块模式
- 自定义从暗到亮的字符梯度
- 原图与实时字符画预览
- 明暗主题
- 英文与简体中文界面
- 完全在浏览器本地运行；图像不会上传

## 导出格式

- PNG
- 纯文本
- Unity TextMeshPro 富文本
- SCP: Secret Laboratory LabAPI 提示 C#（`Player.SendHint`）
- SCP: Secret Laboratory EXILED 提示 C#（`Player.ShowHint`）

TMP 和提示导出会量化相近颜色，并将连续字符合并为 `<color>` 标签，以减小输出体积。豆腐块导出不进行颜色量化，会保留采样像素的 RGB 值。生成的标记还包含居中、等宽字符、字号和行高设置。如果游戏内提示过大，请将密度降低到大约 40–60 列。

## 本地运行

无需安装依赖或构建：

```powershell
python -m http.server 4173
```

然后打开 `http://127.0.0.1:4173`。

## SCP:SL 说明

LabAPI 导出使用官方的 `Player.SendHint(string text, float duration)` 封装；EXILED 导出则生成对应的 `Player.ShowHint` 调用。两者都使用兼容 TextMeshPro 的富文本。最终显示效果取决于游戏 TMP 字体资源中包含的字形。豆腐块模式使用每个采样像素对应一个 `■`、正方形画布单元、最近邻图像缩放和未经调整的原始颜色。
