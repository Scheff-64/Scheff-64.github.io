/* Bits & Pieces popups
 * Load with: <script src="bits.js" defer></script>
 * Each .bits-item holds its own card and its own <dialog>,
 * so adding a piece never requires touching this file.
 */
(function () {
    // YouTube only plays inside other sites from its /embed/ address.
    // This turns a normal link (watch?v=..., youtu.be/..., shorts/...) into that address,
    // so any YouTube link can be pasted into data-src.
    function toEmbedUrl(url) {
        const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
        return m ? 'https://www.youtube.com/embed/' + m[1] : url;
    }

    document.querySelectorAll('.bits-item').forEach((item) => {
        const openBtn = item.querySelector('.bits-open');
        const dialog = item.querySelector('.bits-dialog');
        if (!openBtn || !dialog || typeof dialog.showModal !== 'function') return;

        // Name the popup after its title, for screen readers
        const title = dialog.querySelector('h3');
        if (title) dialog.setAttribute('aria-label', title.textContent.trim());

        openBtn.addEventListener('click', () => {
            dialog.showModal();
            // YouTube embeds keep their address in data-src, so they only load once opened
            dialog.querySelectorAll('iframe[data-src]').forEach((f) => {
                if (!f.src) f.src = toEmbedUrl(f.dataset.src);
            });
            // Videos marked data-autoplay start only when their popup opens
            dialog.querySelectorAll('video[data-autoplay]').forEach((v) => {
                v.play().catch(() => {});
            });
        });

        // Clicking the dark area around the popup closes it
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) dialog.close();
        });

        // Stop any video or YouTube embed when the popup closes
        dialog.addEventListener('close', () => {
            if (dialog.open) return;   // already reopened before this event arrived
            dialog.querySelectorAll('video').forEach((v) => v.pause());
            dialog.querySelectorAll('iframe').forEach((f) => {
                if (f.dataset.src) f.removeAttribute('src');   // unload it; it loads again on next open
                else f.src = f.src;                            // reload = stop playback
            });
        });
    });
})();
