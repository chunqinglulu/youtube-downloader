/**
 * YouTube 视频下载器 - 主逻辑
 */

(function() {
    'use strict';

    // 配置（从页面 meta 标签读取）
    const API_BASE = document.querySelector('meta[name="api-base"]')?.content || 'http://127.0.0.1:8000';

    // DOM 元素
    const urlInput = document.getElementById('urlInput');
    const parseBtn = document.getElementById('parseBtn');
    const resultSection = document.getElementById('resultSection');
    const loadingState = document.getElementById('loadingState');
    const errorState = document.getElementById('errorState');
    const errorText = document.getElementById('errorText');
    const videoCard = document.getElementById('videoCard');
    const thumbnail = document.getElementById('thumbnail');
    const duration = document.getElementById('duration');
    const videoTitle = document.getElementById('videoTitle');
    const videoAuthor = document.getElementById('videoAuthor');
    const formatsList = document.getElementById('formatsList');

    // YouTube URL 正则
    const YOUTUBE_REGEX = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be|m\.youtube\.com|music\.youtube\.com)/i;

    // 初始化
    function init() {
        // 检查是否在首页（这些元素只在首页存在）
        if (!urlInput || !parseBtn) {
            return;
        }

        // 绑定事件
        parseBtn.addEventListener('click', handleParse);
        urlInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleParse();
            }
        });

        // 粘贴检测
        urlInput.addEventListener('paste', function() {
            setTimeout(function() {
                if (isValidYoutubeUrl(urlInput.value)) {
                    handleParse();
                }
            }, 100);
        });
    }

    // 验证 YouTube URL
    function isValidYoutubeUrl(url) {
        return YOUTUBE_REGEX.test(url);
    }

    // 处理解析
    async function handleParse() {
        const url = urlInput.value.trim();

        if (!url) {
            showError('请输入 YouTube 视频链接');
            return;
        }

        if (!isValidYoutubeUrl(url)) {
            showError('请输入有效的 YouTube 链接');
            return;
        }

        // 显示加载状态
        showLoading();

        try {
            const metadata = await fetchMetadata(url);
            renderVideoInfo(metadata);
        } catch (error) {
            showError(error.message || '解析失败，请稍后重试');
        }
    }

    // 调用 API 解析视频
    async function fetchMetadata(url) {
        const response = await fetch(API_BASE + '/api/metadata', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                url: url,
                platform: 'youtube'
            })
        });

        if (!response.ok) {
            const data = await response.json().catch(() => null);
            throw new Error(data?.detail || '解析失败');
        }

        return await response.json();
    }

    // 显示加载状态
    function showLoading() {
        resultSection.style.display = 'block';
        loadingState.style.display = 'block';
        errorState.style.display = 'none';
        videoCard.style.display = 'none';
        parseBtn.disabled = true;
    }

    // 显示错误
    function showError(message) {
        resultSection.style.display = 'block';
        loadingState.style.display = 'none';
        errorState.style.display = 'block';
        videoCard.style.display = 'none';
        errorText.textContent = message;
        parseBtn.disabled = false;
    }

    // 渲染视频信息
    function renderVideoInfo(metadata) {
        // 设置缩略图
        if (metadata.thumbnail) {
            thumbnail.src = metadata.thumbnail;
            thumbnail.alt = metadata.title;
        }

        // 设置时长
        if (metadata.duration) {
            duration.textContent = formatDuration(metadata.duration);
        } else {
            duration.style.display = 'none';
        }

        // 设置标题和作者
        videoTitle.textContent = metadata.title;
        videoAuthor.textContent = metadata.uploader || '';

        // 渲染下载格式列表
        renderFormats(metadata.formats || []);

        // 显示视频卡片
        loadingState.style.display = 'none';
        errorState.style.display = 'none';
        videoCard.style.display = 'block';
        parseBtn.disabled = false;
    }

    // 渲染下载格式
    function renderFormats(formats) {
        formatsList.innerHTML = '';

        if (formats.length === 0) {
            formatsList.innerHTML = '<p style="color: var(--text-secondary);">暂无可用格式</p>';
            return;
        }

        formats.forEach(function(format) {
            const item = createFormatItem(format);
            formatsList.appendChild(item);
        });
    }

    // 创建格式项
    function createFormatItem(format) {
        const item = document.createElement('div');
        item.className = 'format-item';

        // 格式信息
        const info = document.createElement('div');
        info.className = 'format-info';

        // 格式标签
        const badge = document.createElement('span');
        badge.className = 'format-badge' + (format.has_audio && !format.has_video ? ' audio' : '');
        badge.textContent = format.has_video ? (format.resolution || 'VIDEO') : 'AUDIO';

        // 格式说明
        const label = document.createElement('span');
        label.className = 'format-label';
        label.textContent = format.label || format.ext || '';

        // 文件大小
        const size = document.createElement('span');
        size.className = 'format-size';
        size.textContent = format.filesize_label || '';

        // 无音频提示
        if (format.has_video && !format.has_audio) {
            const noAudio = document.createElement('span');
            noAudio.className = 'format-no-audio';
            noAudio.textContent = '(无音频)';
            noAudio.title = '此格式无音频，下载后需与音频合并';
            info.appendChild(badge);
            info.appendChild(label);
            info.appendChild(noAudio);
            info.appendChild(size);
        } else {
            info.appendChild(badge);
            info.appendChild(label);
            info.appendChild(size);
        }

        // 下载按钮
        const downloadBtn = document.createElement('a');
        downloadBtn.className = 'btn-download';
        downloadBtn.href = format.direct_url;
        downloadBtn.target = '_blank';
        downloadBtn.rel = 'noopener noreferrer';
        downloadBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>下载';

        item.appendChild(info);
        item.appendChild(downloadBtn);

        return item;
    }

    // 格式化时长
    function formatDuration(seconds) {
        if (!seconds) return '';

        var h = Math.floor(seconds / 3600);
        var m = Math.floor((seconds % 3600) / 60);
        var s = seconds % 60;

        if (h > 0) {
            return h + ':' + padZero(m) + ':' + padZero(s);
        }
        return m + ':' + padZero(s);
    }

    // 补零
    function padZero(num) {
        return num < 10 ? '0' + num : String(num);
    }

    // 页面加载后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
