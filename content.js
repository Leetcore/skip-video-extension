(function () {
    'use strict';

    let observer;

    function skipAdVideo() {
        // Check if there is an AD
        const ad = document.querySelector('div[id^="ad-simple-attributed"]');

        if (!ad) {
            return;
        }

        // Check if there is a video to skip
        const video = document.querySelector('video');

        if (!video) {
            return;
        }

        // The video has a duration
        if (!Number.isFinite(video.duration) || video.duration <= 0) {
            return;
        }

        // Mute, Faster, Skip video, unmute, Log-Message
        video.style.filter = 'brightness(0)';
        video.muted = true;
        video.playbackRate = 16.0;
        video.currentTime = Math.max(0, video.duration);
        video.playbackRate = 1.0;
        video.muted = false;
        video.style.filter = 'brightness(1)';
        console.info("Skip-video-extension skipped an AD.")
    }

    function startObserver() {
        // Trigger if something changed on the page
        if (observer || !document.body) {
            return;
        }

        observer = new MutationObserver(skipAdVideo);
        observer.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener('DOMContentLoaded', startObserver, { once: true });

    skipAdVideo();
    startObserver();
})();