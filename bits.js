/* Bits & Pieces popups
 * Load with: <script src="bits.js" defer></script>
 * Each .bits-item holds its own card and its own <dialog>,
 * so adding a piece never requires touching this file.
 */
(function () {
    document.querySelectorAll('.bits-item').forEach((item) => {
        const openBtn = item.querySelector('.bits-open');
        const dialog = item.querySelector('.bits-dialog');
        if (!openBtn || !dialog || typeof dialog.showModal !== 'function') return;

        // Name the popup after its title, for screen readers
        const title = dialog.querySelector('h3');
        if (title) dialog.setAttribute('aria-label', title.textContent.trim());

        openBtn.addEventListener('click', () => {
            dialog.showModal();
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
            dialog.querySelectorAll('video').forEach((v) => v.pause());
            dialog.querySelectorAll('iframe').forEach((f) => { f.src = f.src; });
        });
    });
})();
