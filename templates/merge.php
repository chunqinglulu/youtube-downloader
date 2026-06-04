<?php
/**
 * 音视频合并页面模板
 */
$loadMergeJs = true;
?>

<div class="merge-page">
    <div class="container">
        <h1>音视频合并</h1>
        <p class="subtitle">将 YouTube 分离的视频和音频文件合并为完整视频</p>

        <div class="steps">
            <div class="step">
                <span class="step-num">1</span>
                <span>选择视频文件（无声音的 MP4）</span>
            </div>
            <div class="step">
                <span class="step-num">2</span>
                <span>选择音频文件（M4A/MP3）</span>
            </div>
            <div class="step">
                <span class="step-num">3</span>
                <span>点击合并，下载完整视频</span>
            </div>
        </div>

        <div class="upload-section">
            <div class="upload-box" id="videoDropZone">
                <div class="upload-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="23 7 16 12 23 17 23 7"></polygon>
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                    </svg>
                </div>
                <p class="upload-title">视频文件</p>
                <p class="upload-hint">拖拽或点击选择 (MP4, MKV, WEBM)</p>
                <input type="file" id="videoInput" accept=".mp4,.mkv,.webm,.mov,.m4s">
                <p class="file-name" id="videoFileName"></p>
            </div>

            <div class="upload-box" id="audioDropZone">
                <div class="upload-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 18V5l12-2v13"></path>
                        <circle cx="6" cy="18" r="3"></circle>
                        <circle cx="18" cy="16" r="3"></circle>
                    </svg>
                </div>
                <p class="upload-title">音频文件</p>
                <p class="upload-hint">拖拽或点击选择 (M4A, MP3, AAC)</p>
                <input type="file" id="audioInput" accept=".m4a,.mp3,.aac,.wav,.ogg,.weba">
                <p class="file-name" id="audioFileName"></p>
            </div>
        </div>

        <div class="merge-controls">
            <button id="mergeBtn" class="btn btn-primary btn-lg" disabled>
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 3v18m-6-6 6 6 6-6"></path>
                </svg>
                开始合并
            </button>
        </div>

        <div class="progress-section" id="progressSection" style="display: none;">
            <div class="progress-bar">
                <div class="progress-fill" id="progressFill"></div>
            </div>
            <p class="progress-text" id="progressText">准备中...</p>
        </div>

        <div class="result-section" id="resultSection" style="display: none;">
            <video id="previewVideo" controls></video>
            <button id="downloadBtn" class="btn btn-primary btn-lg">
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                下载合并后的视频
            </button>
        </div>

        <div class="log-section">
            <pre id="logOutput"></pre>
        </div>

        <div class="tips">
            <h3>使用说明</h3>
            <ul>
                <li>YouTube 高清视频通常视频和音频是分开的，下载后需要合并才能有声音</li>
                <li>所有处理都在浏览器中完成，文件不会上传到服务器</li>
                <li>合并速度取决于文件大小和电脑性能</li>
                <li>建议使用 Chrome 或 Edge 浏览器</li>
            </ul>
        </div>
    </div>
</div>
