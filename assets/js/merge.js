/**
 * 音视频合并逻辑 - 使用 ffmpeg.wasm
 */

(function() {
    'use strict';

    // DOM 元素
    const videoInput = document.getElementById('videoInput');
    const audioInput = document.getElementById('audioInput');
    const videoDropZone = document.getElementById('videoDropZone');
    const audioDropZone = document.getElementById('audioDropZone');
    const videoFileName = document.getElementById('videoFileName');
    const audioFileName = document.getElementById('audioFileName');
    const mergeBtn = document.getElementById('mergeBtn');
    const progressSection = document.getElementById('progressSection');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const resultSection = document.getElementById('resultSection');
    const previewVideo = document.getElementById('previewVideo');
    const downloadBtn = document.getElementById('downloadBtn');
    const logOutput = document.getElementById('logOutput');

    let ffmpegInstance = null;
    let outputFileUrl = null;

    // 初始化
    function init() {
        console.log('合并页面初始化...');

        // 文件选择事件
        if (videoInput) {
            videoInput.addEventListener('change', function(e) {
                console.log('视频文件选择:', e.target.files);
                handleFileSelect(this, videoDropZone, videoFileName);
            });
        }

        if (audioInput) {
            audioInput.addEventListener('change', function(e) {
                console.log('音频文件选择:', e.target.files);
                handleFileSelect(this, audioDropZone, audioFileName);
            });
        }

        // 拖拽事件
        if (videoDropZone) {
            setupDropZone(videoDropZone, videoInput, videoFileName);
        }
        if (audioDropZone) {
            setupDropZone(audioDropZone, audioInput, audioFileName);
        }

        // 合并按钮
        if (mergeBtn) {
            mergeBtn.addEventListener('click', handleMerge);
        }
    }

    // 处理文件选择
    function handleFileSelect(input, dropZone, fileNameEl) {
        console.log('处理文件选择:', input.files);
        if (input.files && input.files.length > 0) {
            const file = input.files[0];
            dropZone.classList.add('has-file');
            fileNameEl.textContent = file.name + ' (' + formatFileSize(file.size) + ')';
            console.log('文件已选择:', file.name);
            checkReady();
        }
    }

    // 设置拖拽区域
    function setupDropZone(dropZone, input, fileNameEl) {
        dropZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });

        dropZone.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
        });

        dropZone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            if (e.dataTransfer.files.length > 0) {
                input.files = e.dataTransfer.files;
                handleFileSelect(input, dropZone, fileNameEl);
            }
        });
    }

    // 检查是否可以合并
    function checkReady() {
        var videoReady = videoInput.files && videoInput.files.length > 0;
        var audioReady = audioInput.files && audioInput.files.length > 0;
        console.log('检查状态 - 视频:', videoReady, '音频:', audioReady);
        mergeBtn.disabled = !(videoReady && audioReady);
        console.log('按钮状态:', mergeBtn.disabled ? '禁用' : '可用');
    }

    // 格式化文件大小
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
        var k = 1024;
        var sizes = ['B', 'KB', 'MB', 'GB'];
        var i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    }

    // 写入日志
    function log(message, color) {
        console.log(message);
        logOutput.textContent = message;
        if (color) {
            logOutput.style.color = color;
        } else {
            logOutput.style.color = '';
        }
    }

    // 加载 ffmpeg.wasm
    async function loadFFmpeg() {
        if (ffmpegInstance && ffmpegInstance.isLoaded()) {
            return ffmpegInstance;
        }

        log('正在加载 FFmpeg 组件...');
        progressSection.style.display = 'block';
        progressFill.style.width = '10%';
        progressText.textContent = '加载 FFmpeg 核心...';

        const { createFFmpeg, fetchFile } = FFmpeg;
        ffmpegInstance = createFFmpeg({
            log: true,
            progress: function(p) {
                if (p.ratio >= 0) {
                    var percent = Math.round(p.ratio * 100);
                    progressFill.style.width = percent + '%';
                    progressText.textContent = '合并中... ' + percent + '%';
                }
            }
        });

        await ffmpegInstance.load({
            coreURL: '/assets/wasm/ffmpeg-core.js',
            wasmURL: '/assets/wasm/ffmpeg-core.wasm',
        });
        log('FFmpeg 加载完成');
        return ffmpegInstance;
    }

    // 处理合并
    async function handleMerge() {
        var videoFile = videoInput.files[0];
        var audioFile = audioInput.files[0];

        if (!videoFile || !audioFile) {
            log('请选择视频和音频文件', 'red');
            return;
        }

        // 禁用按钮
        mergeBtn.disabled = true;
        mergeBtn.textContent = '合并中...';
        progressSection.style.display = 'block';
        resultSection.style.display = 'none';
        logOutput.textContent = '';

        try {
            var ffmpeg = await loadFFmpeg();
            var fetchFile = FFmpeg.fetchFile;

            log('正在读取文件...');
            progressFill.style.width = '20%';
            progressText.textContent = '读取文件...';

            // 写入文件到虚拟文件系统
            ffmpeg.FS('writeFile', videoFile.name, await fetchFile(videoFile));
            ffmpeg.FS('writeFile', audioFile.name, await fetchFile(audioFile));

            // 确定输出格式
            var videoExt = videoFile.name.split('.').pop().toLowerCase();
            var outputName = 'output.' + (videoExt === 'webm' ? 'webm' : 'mp4');
            var mimeType = videoExt === 'webm' ? 'video/webm' : 'video/mp4';

            // 确定音频编码
            var audioCodec = 'aac';
            var audioExt = audioFile.name.split('.').pop().toLowerCase();
            if (videoExt === 'webm') {
                audioCodec = 'libopus';
            } else if (['m4a', 'aac'].includes(audioExt)) {
                audioCodec = 'copy';
            }

            log('开始合并...');
            progressFill.style.width = '30%';
            progressText.textContent = '合并中...';

            // 执行合并命令
            await ffmpeg.run(
                '-i', videoFile.name,
                '-i', audioFile.name,
                '-map', '0:v:0',
                '-map', '1:a:0',
                '-c:v', 'copy',
                '-c:a', audioCodec,
                '-strict', 'experimental',
                '-movflags', 'faststart',
                outputName
            );

            // 读取输出文件
            var data = ffmpeg.FS('readFile', outputName);

            // 清理虚拟文件系统
            try {
                ffmpeg.FS('unlink', videoFile.name);
                ffmpeg.FS('unlink', audioFile.name);
                ffmpeg.FS('unlink', outputName);
            } catch (e) {}

            // 创建下载链接
            if (outputFileUrl) {
                URL.revokeObjectURL(outputFileUrl);
            }
            outputFileUrl = URL.createObjectURL(new Blob([data.buffer], { type: mimeType }));

            // 显示结果
            progressFill.style.width = '100%';
            progressText.textContent = '合并完成！';
            log('合并完成！', 'green');

            previewVideo.src = outputFileUrl;
            resultSection.style.display = 'block';

            // 设置下载按钮
            downloadBtn.onclick = function() {
                var a = document.createElement('a');
                a.href = outputFileUrl;
                var now = new Date();
                var dateStr = now.getFullYear() + '-' +
                    String(now.getMonth() + 1).padStart(2, '0') + '-' +
                    String(now.getDate()).padStart(2, '0');
                a.download = '[merged]-' + dateStr + '.' + outputName.split('.').pop();
                a.click();
            };

        } catch (error) {
            log('合并失败: ' + (error.message || error), 'red');
            progressText.textContent = '合并失败';
        }

        // 恢复按钮
        mergeBtn.disabled = false;
        mergeBtn.textContent = '开始合并';
        checkReady();
    }

    // 页面加载后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
