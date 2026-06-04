<?php
/**
 * 首页模板
 */
?>

<div class="hero">
    <div class="container">
        <h1>YouTube 视频下载</h1>
        <p>免费、快速、无需注册</p>

        <div class="search-box">
            <div class="input-group">
                <input
                    type="text"
                    id="urlInput"
                    class="url-input"
                    placeholder="粘贴 YouTube 视频链接..."
                    autocomplete="off"
                >
                <button id="parseBtn" class="btn btn-primary">
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.35-4.35"></path>
                    </svg>
                    解析
                </button>
            </div>
            <p class="hint">支持 youtube.com 和 youtu.be 链接</p>
        </div>
    </div>
</div>

<div class="result-section" id="resultSection" style="display: none;">
    <div class="container">
        <!-- 加载状态 -->
        <div class="loading" id="loadingState">
            <div class="spinner"></div>
            <p>正在解析视频...</p>
        </div>

        <!-- 错误提示 -->
        <div class="error-message" id="errorState" style="display: none;">
            <svg class="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
            <p id="errorText"></p>
        </div>

        <!-- 视频信息 -->
        <div class="video-card" id="videoCard" style="display: none;">
            <div class="video-info">
                <div class="thumbnail-wrapper">
                    <img id="thumbnail" class="thumbnail" src="" alt="视频缩略图">
                    <span id="duration" class="duration"></span>
                </div>
                <div class="video-details">
                    <h2 id="videoTitle" class="video-title"></h2>
                    <p id="videoAuthor" class="video-author"></p>
                </div>
            </div>

            <div class="formats-section">
                <h3>选择下载格式</h3>
                <div id="formatsList" class="formats-list"></div>
            </div>
        </div>
    </div>
</div>
