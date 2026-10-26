---
# ============================================================
# 首页配置（layout: home = 使用「首页模板」：大标题 + 按钮 + 特性卡片）
# ------------------------------------------------------------
# ⚠️ 这一块现在全是 VitePress 官方模板的示例内容（Feature A/B/C、
#    Lorem ipsum、tagline 等），是给作者看效果用的，建议全部换成你自己的。
#
# 结构说明：
#   hero      首屏：大标题、副标题、一句话签名、按钮
#   features  下面的特性卡片，最多 6 个，多出来的会自动换行
# ============================================================

# 🚫 不用改：这一行决定用首页模板。删掉它，首页会变成普通文档页。
layout: home

hero:
  # ✅ 要改：首屏最大号的标题
  name: "ChandlerWu."
  # ✅ 要改：副标题
  text: "This is my programming park"
  # ✅ 要改：一句话签名（斜体小字）。建议写你的定位，
  #          例如「嵌入式 AI / 单片机 / 长期主义」
  tagline: My great project tagline

  # ✅ 要改：首屏按钮
  # theme 只能填两个值：brand（实心主按钮）、alt（描边次按钮）
  actions:
    - theme: brand
      text: Markdown Examples   # ⚠️ 模板文字
      link: /markdown-examples  # ⚠️ 指向模板示例页，建议改成 /notes/
    - theme: alt
      text: API Examples        # ⚠️ 模板文字
      link: /api-examples       # ⚠️ 指向模板示例页

# ✅ 要改：特性卡片（首页下面那三块 Feature A/B/C）
# 每块两个字段：title 标题、details 描述。不需要就整块删掉。
features:
  - title: Feature A
    details: Lorem ipsum dolor sit amet, consectetur adipiscing elit
  - title: Feature B
    details: Lorem ipsum dolor sit amet, consectetur adipiscing elit
  - title: Feature C
    details: Lorem ipsum dolor sit amet, consectetur adipiscing elit
---

<!--
  ✅ 要改：这里是首页正文（frontmatter 下面的普通 Markdown 内容）。
  现在空着 —— 不需要正文就保持空着，这段注释可以整段删掉。
-->
