---
title: A Brand New Container File Management Experience
date: 2026-04-05
---

We've completely rebuilt the file management experience in the Zeabur Dashboard. This has been one of our most requested features, and we're excited to finally deliver it.

## What's New

### Drag & Drop Everything

The new file manager works just like Finder or Explorer. You can now:

- **Drag a single file** into any folder
- **Drag multiple files** at once
- **Drag an entire folder** with its full directory structure

![Upload a single file](/archive/images/9a137c9f00e86bc0.avif)

![Upload multiple files](/archive/images/fe8db3b4029daf81.avif)

![Upload an entire folder](/archive/images/5d071acb3e4d3513.avif)

All files are compressed into a tar.gz archive in your browser, uploaded to S3 in a single request, then extracted directly inside your container. This means uploads are fast regardless of how many files you're transferring.

### Download Entire Folders

Right-click any folder and select **Download**. The container compresses the folder, uploads it to S3, and you get a download link when it's ready — no more downloading files one by one.

![Download a folder](/archive/images/fcfbf94fdacd7dd0.avif)

### Right-Click Context Menu

Every file and folder now has a context menu with quick actions:

- **Files**: Open, Download, Delete
- **Folders**: New File, New Folder, Download, Delete
- **Empty space**: New File, New Folder, Refresh

![Delete a file](/archive/images/b646edced1ae46a0.avif)

![Delete a folder](/archive/images/7508013931fe6e3e.avif)

### PDF & Image Preview

Click on a PDF to view it inline. Images render directly in the viewer. Binary files show a download button instead of garbled text.

![Preview code, images, and PDFs](/archive/images/48f5f08e255614c3.avif)

### Download Files

Click on any file to preview it, or right-click and select **Download** to save it locally.

![Download a file](/archive/images/aabade665412c057.avif)

### Chinese & Special Character Support

File names with Chinese characters, spaces, and other Unicode characters now display correctly everywhere.

### Resizable Sidebar

The file tree sidebar can be resized by dragging its edge — find the width that works best for your project structure.

## Architecture

V3 uses a new upload architecture that works across all regions, including dedicated servers:

1. **Upload**: Browser creates tar.gz → uploads to S3 → container downloads and extracts via `wget | tar xzf`
2. **Download**: Container compresses folder → uploads to S3 → browser downloads via presigned URL
3. **Browse/Edit**: All operations go through the gateway via gRPC — no direct container connection required

This means V3 works reliably on every Zeabur region without needing browser-to-container connectivity.

## Developer Plan Features

Bulk operations are available on the **Developer Plan** and above:

- Upload multiple files or folders
- Upload or download files larger than 5 MB
- Download entire folders

Single file uploads and all browse/edit operations remain free for everyone.

---

Try it now — open any running service and click **Files** from the overview tab. We'd love to hear your feedback on our Forum.
