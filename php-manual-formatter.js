// ==UserScript==
// @name         PHP.net Manual Table of Contents
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  在 PHP.net 手册页面左侧添加章节二级导航
// @author       yi.wang
// @match        https://www.php.net/manual/*/*.php
// @match        http://www.php.net/manual/*/*.php
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 添加响应式样式
    const style = document.createElement('style');
    style.textContent = `
        #php-manual-toc {
            position: fixed !important;
            left: 0 !important;
            top: 60px !important;
            width: 250px !important;
            max-height: calc(100vh - 80px) !important;
            overflow-y: auto !important;
            background: #ffffff !important;
            border-right: 1px solid #e0e0e0 !important;
            padding: 15px !important;
            z-index: 1000 !important;
            font-size: 13px !important;
            box-shadow: 2px 0 5px rgba(0,0,0,0.05) !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
        }
        @media (max-width: 1200px) {
            #php-manual-toc {
                display: none !important;
            }
            #layout-content {
                margin-left: 0 !important;
            }
        }
        #php-manual-toc::-webkit-scrollbar {
            width: 6px;
        }
        #php-manual-toc::-webkit-scrollbar-track {
            background: #f1f1f1;
        }
        #php-manual-toc::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 3px;
        }
        #php-manual-toc::-webkit-scrollbar-thumb:hover {
            background: #555;
        }
    `;
    document.head.appendChild(style);

    // 等待页面加载完成
    function init() {
        // 查找所有二级标题（sect2 中的 h3）
        const sect2Elements = document.querySelectorAll('div.sect2[id]');
        
        if (sect2Elements.length === 0) {
            return; // 如果没有二级标题，不创建导航
        }

        // 创建导航容器（主要样式已在 CSS 中定义）
        const tocContainer = document.createElement('div');
        tocContainer.id = 'php-manual-toc';

        // 创建标题
        const tocTitle = document.createElement('div');
        tocTitle.textContent = '本章节导航';
        tocTitle.style.cssText = `
            font-weight: 600;
            margin-bottom: 12px;
            padding-bottom: 8px;
            border-bottom: 2px solid #777bb3;
            color: #333;
            font-size: 14px;
        `;
        tocContainer.appendChild(tocTitle);

        // 创建导航列表
        const tocList = document.createElement('ul');
        tocList.style.cssText = `
            list-style: none;
            padding: 0;
            margin: 0;
        `;

        // 遍历所有二级标题
        sect2Elements.forEach((sect2, index) => {
            const h3 = sect2.querySelector('h3.title');
            if (!h3) return;

            const id = sect2.id;
            const title = h3.textContent.trim();

            // 创建导航项
            const listItem = document.createElement('li');
            listItem.style.cssText = `
                margin-bottom: 6px;
            `;

            const link = document.createElement('a');
            link.href = `#${id}`;
            link.textContent = title;
            link.style.cssText = `
                color: #495057;
                text-decoration: none;
                display: block;
                padding: 5px 8px;
                border-radius: 3px;
                transition: all 0.2s;
            `;

            // 悬停效果
            link.addEventListener('mouseenter', () => {
                link.style.backgroundColor = '#e9ecef';
                link.style.color = '#007bff';
            });
            link.addEventListener('mouseleave', () => {
                link.style.backgroundColor = 'transparent';
                link.style.color = '#495057';
            });

            // 点击时平滑滚动
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetElement = document.getElementById(id);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 70; // 考虑固定导航栏高度
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // 高亮当前项
                    document.querySelectorAll('#php-manual-toc a').forEach(a => {
                        a.style.backgroundColor = 'transparent';
                        a.style.fontWeight = 'normal';
                    });
                    link.style.backgroundColor = '#cfe2ff';
                    link.style.fontWeight = 'bold';
                }
            });

            listItem.appendChild(link);
            tocList.appendChild(listItem);
        });

        tocContainer.appendChild(tocList);

        // 将导航添加到页面（样式已在 CSS 中定义，使用 !important 确保不被覆盖）
        document.body.appendChild(tocContainer);

        // 监听滚动，高亮当前章节
        let currentActive = null;
        function updateActiveSection() {
            const scrollPos = window.scrollY + 100;
            let newActive = null;

            sect2Elements.forEach((sect2) => {
                const rect = sect2.getBoundingClientRect();
                const top = rect.top + window.scrollY;
                
                if (top <= scrollPos) {
                    newActive = sect2.id;
                }
            });

            if (newActive !== currentActive) {
                currentActive = newActive;
                
                // 更新导航高亮
                document.querySelectorAll('#php-manual-toc a').forEach(a => {
                    if (a.getAttribute('href') === `#${currentActive}`) {
                        a.style.backgroundColor = '#cfe2ff';
                        a.style.fontWeight = 'bold';
                        a.style.color = '#007bff';
                    } else {
                        a.style.backgroundColor = 'transparent';
                        a.style.fontWeight = 'normal';
                        a.style.color = '#495057';
                    }
                });
            }
        }

        // 节流滚动事件
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateActiveSection();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // 初始高亮
        updateActiveSection();
    }

    // 如果页面已加载完成，直接执行
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

