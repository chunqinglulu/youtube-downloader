<?php
/**
 * 音视频合并页面入口
 */

// 设置 SharedArrayBuffer 所需的头
header('Cross-Origin-Opener-Policy: same-origin');
header('Cross-Origin-Embedder-Policy: require-corp');

$template = 'merge';
$title = '音视频合并';

require __DIR__ . '/templates/layout.php';
