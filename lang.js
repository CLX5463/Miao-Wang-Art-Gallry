// 语言切换功能
(function() {
    // 获取当前页面的语言版本
    function getCurrentLang() {
        // 检查URL中是否有语言参数
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('lang')) {
            return urlParams.get('lang');
        }
        
        // 检查URL路径中是否包含英文版本标识
        if (window.location.pathname.includes('-en.html')) {
            return 'en';
        }
        
        // 默认返回中文
        return 'zh';
    }
    
    // 切换语言
    function switchLanguage(lang) {
        const currentLang = getCurrentLang();
        
        if (currentLang === lang) {
            return; // 已经是目标语言，不需要切换
        }
        
        // 根据当前页面获取目标页面URL
        const currentPath = window.location.pathname;
        let targetPath;
        
        if (lang === 'en') {
            // 切换到英文版本
            if (currentPath.endsWith('.html') && !currentPath.endsWith('-en.html')) {
                targetPath = currentPath.replace('.html', '-en.html');
            } else if (!currentPath.endsWith('.html') && !currentPath.endsWith('/')) {
                targetPath = currentPath + '-en.html';
            } else if (currentPath.endsWith('/')) {
                targetPath = currentPath + 'index-en.html';
            }
        } else {
            // 切换到中文版本
            if (currentPath.endsWith('-en.html')) {
                targetPath = currentPath.replace('-en.html', '.html');
            } else if (!currentPath.endsWith('.html') && !currentPath.endsWith('/')) {
                targetPath = currentPath + '.html';
            } else if (currentPath.endsWith('/')) {
                targetPath = currentPath + 'index.html';
            }
        }
        
        // 如果目标路径未定义，则使用默认路径
        if (!targetPath) {
            targetPath = lang === 'en' ? '/index-en.html' : '/index.html';
        }
        
        // 保持URL中的其他参数
        const urlParams = new URLSearchParams(window.location.search);
        urlParams.set('lang', lang);
        
        const queryString = urlParams.toString() ? '?' + urlParams.toString() : '';
        const targetUrl = targetPath + queryString;
        
        // 重定向到目标页面
        window.location.href = targetUrl;
    }
    
    // 初始化语言选择器
    function initLanguageSelector() {
        const currentLang = getCurrentLang();
        const langSelectors = document.querySelectorAll('.language-selector a');
        
        langSelectors.forEach(selector => {
            // 识别中文和英文文本
            const isChinese = selector.textContent.includes('中文') || selector.textContent.includes('Chinese');
            const isEnglish = selector.textContent.includes('ENGLISH') || selector.textContent.includes('英文');
            
            if ((isChinese && currentLang === 'zh') || (isEnglish && currentLang === 'en')) {
                selector.classList.add('active');
            } else {
                selector.classList.remove('active');
            }
            
            selector.addEventListener('click', function(e) {
                e.preventDefault();
                const targetLang = (this.textContent.includes('中文') || this.textContent.includes('Chinese')) ? 'zh' : 'en';
                switchLanguage(targetLang);
            });
        });
    }
    
    // 页面加载完成后初始化
    document.addEventListener('DOMContentLoaded', function() {
        initLanguageSelector();
    });
    
    // 暴露全局方法供外部调用
    window.switchLanguage = switchLanguage;
})();