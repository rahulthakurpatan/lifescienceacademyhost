# Life Science Academy — Free Reels Factory

This is an isolated promotional-content workflow. It does not modify the LSA app, Firebase, payment system, notes, APK, or production website files.

## What it does
- Creates 3 vertical 1080x1920 MP4 drafts each day.
- Uses a curated local topic bank (no paid AI/API keys).
- Generates Hindi voiceover with Microsoft Edge TTS.
- Adds LSA-branded educational artwork and a CTA.
- Uploads MP4s, scripts, and captions as a GitHub Actions artifact for manual approval.

## Run
GitHub → Actions → **LSA Reels — Draft Factory** → Run workflow.

A scheduled run is configured daily. Each run creates an artifact named `lsa-reels-drafts`. Download it, review all science claims, audio, captions and links, then manually publish to Instagram Reels, Facebook Reels and YouTube Shorts.

## Free-tier notes
GitHub Actions usage and artifact retention are subject to GitHub's current quotas and limits. Edge TTS is a free endpoint but is not a guaranteed SLA; a future service policy or rate limit can interrupt voice generation. No paid service is required by this workflow.

## Safety and approval
There is deliberately no social publishing token, auto-post step, payment integration, or write access to LSA production systems. The workflow only creates downloadable drafts. Human approval is required before publishing.

## Customize
Edit `promotion/reels/topics.json` to add verified topics. Keep explanations scientifically accurate and avoid exam-result guarantees, fake testimonials, fabricated statistics, or unsupported app claims.
