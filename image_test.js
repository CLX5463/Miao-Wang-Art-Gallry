// 简单的图片加载测试脚本
document.addEventListener('DOMContentLoaded', function() {
    // 等待1秒后，强制给所有图片添加loaded类
    setTimeout(function() {
        console.log('正在强制显示所有图片...');
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            // 检查图片是否已经加载
            if (img.complete) {
                console.log('图片已加载完成:', img.src);
                img.classList.add('loaded');
            } else {
                console.log('图片加载中，添加错误处理:', img.src);
                // 给图片添加错误处理
                img.onerror = function() {
                    console.error('图片加载失败:', this.src);
                    // 即使加载失败，也尝试显示图片
                    this.classList.add('loaded');
                    // 添加错误提示
                    this.alt = '图片加载失败: ' + this.src;
                };
                
                // 给图片添加加载完成处理
                img.onload = function() {
                    console.log('图片加载完成:', this.src);
                    this.classList.add('loaded');
                };
            }
        });
    }, 1000);
});