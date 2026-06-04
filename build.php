<?php
/**
 * 静态页面生成脚本
 * 运行: php build.php
 */

$config = require __DIR__ . '/config.php';

echo "开始生成静态页面...\n";

// 创建 dist 目录
$dirs = ['dist', 'dist/css', 'dist/js', 'dist/images'];
foreach ($dirs as $dir) {
    $path = __DIR__ . '/' . $dir;
    if (!is_dir($path)) {
        mkdir($path, 0755, true);
        echo "创建目录: $dir\n";
    }
}

// 渲染首页
$template = 'home';
$title = '首页';
$site_name = $config['site_name'];
$site_description = $config['site_description'];

ob_start();
require __DIR__ . '/templates/layout.php';
$html = ob_get_clean();

// 修正资源路径（将 /assets/ 替换为相对路径）
$html = str_replace('/assets/css/', 'css/', $html);
$html = str_replace('/assets/js/', 'js/', $html);

// 写入 index.html
file_put_contents(__DIR__ . '/dist/index.html', $html);
echo "生成: dist/index.html\n";

// 复制 CSS
$cssContent = file_get_contents(__DIR__ . '/assets/css/style.css');
file_put_contents(__DIR__ . '/dist/css/style.css', $cssContent);
echo "复制: dist/css/style.css\n";

// 复制 JS
$jsContent = file_get_contents(__DIR__ . '/assets/js/app.js');
file_put_contents(__DIR__ . '/dist/js/app.js', $jsContent);
echo "复制: dist/js/app.js\n";

$mergeJsContent = file_get_contents(__DIR__ . '/assets/js/merge.js');
file_put_contents(__DIR__ . '/dist/js/merge.js', $mergeJsContent);
echo "复制: dist/js/merge.js\n";

// 渲染合并页面
$template = 'merge';
$title = '音视频合并';

ob_start();
require __DIR__ . '/templates/layout.php';
$html = ob_get_clean();

// 修正资源路径
$html = str_replace('/assets/css/', 'css/', $html);
$html = str_replace('/assets/js/', 'js/', $html);

file_put_contents(__DIR__ . '/dist/merge.html', $html);
echo "生成: dist/merge.html\n";

echo "\n静态页面生成完成！\n";
echo "输出目录: dist/\n";
