<?php
/**
 * 主布局模板
 * 渲染完整的 HTML 页面
 */

$config = require __DIR__ . '/../config.php';

// 模板变量
$title = $title ?? '首页';
$site_name = $config['site_name'];
$site_description = $config['site_description'];
$api_base_url = $config['api_base_url'];
$loadMergeJs = $loadMergeJs ?? false;

// 先渲染页面内容（可能会设置变量）
ob_start();
require __DIR__ . '/' . $template . '.php';
$content = ob_get_clean();

// 渲染 header
ob_start();
require __DIR__ . '/partials/header.php';
$header = ob_get_clean();

// 渲染 footer
ob_start();
require __DIR__ . '/partials/footer.php';
$footer = ob_get_clean();

// 输出完整页面
echo $header . $content . $footer;
