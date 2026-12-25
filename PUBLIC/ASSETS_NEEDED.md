# Assets Needed for AAGAAZ Website

## Videos (place in /public/video/)

1. **aagaaz_intro_desktop.mp4** (1920x1080, ~5s, no audio)
   - Intro video for desktop
   - Should be compressed with H.264, +faststart
   - Target size: under 2MB

2. **aagaaz_intro_mobile.mp4** (1080x1920, ~5s, no audio)
   - Intro video for mobile (portrait)
   - Should be compressed with H.264, +faststart
   - Target size: under 2MB

3. **hero_bg.mp4** (1280x720, ~10s loop, no audio)
   - Rename from: "AAGAZ BACKGROUND MUSIC .mp4"
   - Background video for hero section
   - Should be compressed with H.264, +faststart
   - Target size: under 2MB

## Images (place in /public/images/)

1. **hero_poster.jpg**
   - Poster image for hero video (extracted first frame)
   - 1280x720

2. **lords-universal-college-white.png**
   - White version of college logo for navbar
   - Transparent background

3. **lords-universal-college-navy.png**
   - Navy version (if navbar background is light)
   - Transparent background

4. **aagaaz-logo-white.png**
   - White AAGAAZ logo
   - Transparent background

5. **mayanagari-logo.png**
   - MAYANAGARI logo (includes "A World Beyond Imagination")
   - Transparent background

## Video Compression Commands (using ffmpeg)

```bash
# Desktop intro
ffmpeg -i aagaaz_intro_desktop_original.mp4 -c:v libx264 -crf 28 -preset slow -movflags +faststart -an public/video/aagaaz_intro_desktop.mp4

# Mobile intro
ffmpeg -i aagaaz_intro_mobile_original.mp4 -c:v libx264 -crf 28 -preset slow -movflags +faststart -an public/video/aagaaz_intro_mobile.mp4

# Hero background
ffmpeg -i "AAGAZ BACKGROUND MUSIC .mp4" -c:v libx264 -crf 28 -preset slow -movflags +faststart -an -t 10 public/video/hero_bg.mp4

# Extract poster
ffmpeg -i public/video/hero_bg.mp4 -ss 00:00:00 -vframes 1 public/images/hero_poster.jpg
```

## Team Photos (optional, place in /public/images/team/)

Format: firstname-lastname.webp
Example: ayaan-sayyed-ali.webp

If photos are missing, initials will be shown as fallback.

## Sponsor Logos (place in /public/images/sponsors/)

Co-sponsor logos from brochure page 46
Format: sponsor-name.png (transparent background)
