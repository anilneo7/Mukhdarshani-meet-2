// Polyfill Buffer
(async () => {
    if (typeof window !== 'undefined' && !window.Buffer) {
        const { Buffer } = await import('buffer');
        window.Buffer = Buffer;
    }

    // Ensure process is defined
    if (typeof window !== 'undefined' && !window.process) {
        window.process = {
            env: {},
            version: '',
            nextTick: (fn) => Promise.resolve().then(fn),
            browser: true,
        };
    }
})();
