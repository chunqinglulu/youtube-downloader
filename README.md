# YouTube Video Downloader

A free online YouTube video downloader supporting multiple formats and resolutions.

> 🇨🇳 [中文文档](README_CN.md)

## ✨ Features

- 🎬 **HD Video Download** - Support 1080p, 720p, 480p and more
- 🎵 **Audio Extract** - Download audio separately (M4A, MP3)
- 🔧 **Merge Audio & Video** - Merge separated streams using ffmpeg.wasm in browser
- 📱 **Responsive Design** - Perfect for mobile, tablet, and desktop
- 🚀 **No Registration** - Use instantly, no login required
- 🔒 **Privacy Protection** - Audio/video merging processed locally, files never leave your device

## 📸 Preview

### Home Page - Video Download
```
┌─────────────────────────────────────────────────┐
│  Logo    YouTube Video Downloader               │
├─────────────────────────────────────────────────┤
│                                                 │
│           YouTube Video Download                │
│            Free, Fast, No Signup                │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  Paste YouTube link here...   [Parse]   │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  [Thumbnail]   │  Video Title            │    │
│  │                │  Uploader | 3:45        │    │
│  │                │                         │    │
│  │                │  Download Formats:      │    │
│  │                │  ├ 1080p MP4 - 50MB     │    │
│  │                │  ├ 720p MP4 - 30MB      │    │
│  │                │  └ Audio M4A - 5MB      │    │
│  └─────────────────────────────────────────┘    │
└─────────────────────────────────────────────────┘
```

### Merge Page - Audio & Video Merge
```
┌─────────────────────────────────────────────────┐
│                                                 │
│            Merge Audio & Video                  │
│   Combine YouTube's separated video and audio   │
│              into one file                      │
│                                                 │
│  ┌──────────────┐      ┌──────────────┐        │
│  │   📹 Video   │      │   🎵 Audio   │        │
│  │ Drag & Drop  │      │ Drag & Drop  │        │
│  │  or Click    │      │  or Click    │        │
│  └──────────────┘      └──────────────┘        │
│                                                 │
│              [Start Merge]                      │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  ████████████████████░░░░░░  75%        │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
└─────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
├── index.php              # Home page entry
├── merge.php              # Merge page entry
├── config.php             # Configuration file
├── build.php              # Static page generator
├── README.md              # English documentation
├── README_CN.md           # Chinese documentation
├── assets/
│   ├── css/
│   │   └── style.css      # Stylesheet
│   ├── js/
│   │   ├── app.js         # Download page logic
│   │   └── merge.js       # Merge page logic
│   └── wasm/
│       ├── ffmpeg.min.js  # ffmpeg main script
│       ├── ffmpeg-core.js # ffmpeg core logic
│       └── ffmpeg-core.wasm # ffmpeg binary
├── templates/
│   ├── layout.php         # Main layout template
│   ├── home.php           # Home page template
│   ├── merge.php          # Merge page template
│   └── partials/
│       ├── header.php     # Header template
│       └── footer.php     # Footer template
└── dist/                  # Static output directory
```

## 🚀 Quick Start

### Requirements

- PHP 7.4 or higher
- Backend API service

### Installation

1. **Clone or download the project**
   ```bash
   # Place project files in your web server directory
   ```

2. **Configure backend API**
   
   Edit `config.php`:
   ```php
   return [
       'api_base_url' => 'http://127.0.0.1:8000',  // Your backend API URL
       'site_name' => 'YouTube Video Downloader',
       'site_description' => 'Free online YouTube video downloader with multiple formats and resolutions',
   ];
   ```

3. **Start development server**
   ```bash
   php -S 127.0.0.1:3000
   ```

4. **Access the application**
   
   Open browser and visit http://127.0.0.1:3000

## 📖 User Guide

### Download Video

1. Copy YouTube video URL
2. Paste into the input box
3. Click "Parse" button
4. Select desired format and resolution
5. Click "Download" button

### Merge Audio & Video

YouTube HD videos often have separated video and audio streams. You need to merge them after download:

1. Click "Merge" in the navigation bar
2. Drag and drop or select video file (MP4 without audio)
3. Drag and drop or select audio file (M4A/MP3)
4. Click "Start Merge"
5. Wait for completion and download result

> 💡 **Tip**: Audio/video merging is processed entirely in your browser. Files never leave your device.

## ⚙️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **PHP** | Template rendering, static page generation |
| **HTML/CSS/JavaScript** | Frontend interface and interaction |
| **ffmpeg.wasm** | Browser-based audio/video processing |

## 🌐 Deployment

### Development

```bash
php -S 127.0.0.1:3000
```

### Production

1. **Generate static files**
   ```bash
   php build.php
   ```

2. **Deploy `dist/` directory**
   
   Upload files from `dist/` to your web server.

3. **Configure web server**
   
   Ensure server supports PHP (if using dynamic version).

## 🔧 Configuration

### config.php

```php
return [
    // Backend API URL
    'api_base_url' => 'http://127.0.0.1:8000',
    
    // Site name
    'site_name' => 'YouTube Video Downloader',
    
    // Site description (for SEO)
    'site_description' => 'Free online YouTube video downloader with multiple formats and resolutions',
];
```

## ❓ FAQ

### Q: Why is there no audio in downloaded video?

A: YouTube HD videos (1080p and above) usually have separated video and audio streams. You need to:
1. Download both video and audio files
2. Use "Merge" feature to combine them

### Q: Video merging is slow?

A: ffmpeg.wasm runs in your browser. Speed depends on:
- File size
- Computer performance
- Browser version

Recommended: Chrome or Edge browser.

### Q: Are files uploaded to server?

A: No. Audio/video merging is processed entirely in your browser. Files never leave your device.

### Q: Which browsers are supported?

A: Modern browsers recommended:
- Chrome 80+
- Edge 80+
- Firefox 80+
- Safari 15+

## 📝 Changelog

### v1.0.0 (2026-06-04)
- ✨ Initial release
- ✨ YouTube video parsing and download
- ✨ Multiple formats and resolutions
- ✨ Audio/video merge feature (ffmpeg.wasm)
- ✨ Responsive design

## 🙏 Acknowledgements

- [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) - Browser-based audio/video processing
- [MediaSnag](https://mediasnag.com/) - Video parsing API service

## 📄 License

This project is for personal learning use only.

---

<p align="center">
  Made with ❤️ for YouTube video downloading
</p>
