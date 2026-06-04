<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($title) ?> - <?= htmlspecialchars($site_name) ?></title>
    <meta name="description" content="<?= htmlspecialchars($site_description) ?>">
    <meta name="api-base" content="<?= htmlspecialchars($api_base_url) ?>">
    <link rel="stylesheet" href="/assets/css/style.css">
    <?php if (!empty($loadMergeJs)): ?>
    <script src="/assets/wasm/ffmpeg.min.js"></script>
    <?php endif; ?>
</head>
<body>
    <header class="header">
        <div class="container">
            <div class="header-content">
                <a href="/" class="logo">
                    <svg class="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    <span><?= htmlspecialchars($site_name) ?></span>
                </a>
                <nav class="nav">
                    <a href="/" class="nav-link">下载</a>
                    <a href="/merge.php" class="nav-link">合并音视频</a>
                </nav>
            </div>
        </div>
    </header>
    <main class="main">
