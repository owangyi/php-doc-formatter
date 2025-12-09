# PHP.net 手册二级导航油猴脚本

这是一个用于在 PHP.net 手册页面左侧添加章节二级导航的油猴脚本。

## 功能特性

- ✅ 自动检测页面中的二级标题（`<h3>`）
- ✅ 在页面左侧创建固定导航菜单
- ✅ 点击导航项平滑滚动到对应章节
- ✅ 滚动时自动高亮当前章节
- ✅ 响应式设计，小屏幕自动隐藏
- ✅ 与页面现有样式协调

## 安装方法

1. 安装油猴扩展（如果还没有安装）：
   - Chrome/Edge: [Tampermonkey](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - Firefox: [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/)
   - Safari: [Tampermonkey](https://apps.apple.com/app/tampermonkey/id1482490089)

2. 安装脚本：
   - 打开 Tampermonkey 控制面板
   - 点击"添加新脚本"
   - 复制 `php-net-toc.user.js` 文件中的全部内容
   - 粘贴到编辑器中
   - 按 `Ctrl+S` (Windows/Linux) 或 `Cmd+S` (Mac) 保存

3. 访问 PHP.net 手册页面，脚本会自动运行

## 使用方法

1. 访问任意 PHP.net 手册页面，例如：
   - https://www.php.net/manual/en/language.oop5.traits.php
   - https://www.php.net/manual/en/language.oop5.php

2. 如果页面有二级标题，左侧会自动显示"本章节导航"菜单

3. 点击导航项可以快速跳转到对应章节

4. 滚动页面时，当前章节会自动高亮显示

## 兼容性

- 支持所有现代浏览器（Chrome, Firefox, Edge, Safari）
- 仅在屏幕宽度大于 1200px 时显示导航（避免遮挡内容）
- 如果页面已有左侧菜单，导航会添加到现有菜单中

## 技术说明

脚本会：
1. 查找页面中所有带有 `id` 属性的 `div.sect2` 元素
2. 提取其中的 `h3.title` 作为导航项
3. 创建固定定位的导航菜单
4. 监听滚动事件，自动更新当前高亮章节

## 自定义

如果需要修改样式或行为，可以编辑脚本中的 CSS 样式部分。

