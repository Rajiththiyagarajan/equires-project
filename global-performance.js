(() => {
    const root = document.documentElement;
    const shouldRunLoader = root.classList.contains("site-loading-init");

    const createProjectLoader = () => {
        if (!document.body) {
            return null;
        }

        const existing = document.getElementById("siteLoader");
        if (existing) {
            return existing;
        }

        const loader = document.createElement("div");
        loader.id = "siteLoader";
        loader.className = "site-loader is-visible";
        loader.setAttribute("role", "status");
        loader.setAttribute("aria-live", "polite");
        loader.innerHTML = `
            <div class="site-loader__panel">
                <div class="site-loader__brand" aria-hidden="true">
                    <div class="site-loader__orbit"></div>
                    <img src="newlogo.png" alt="" class="site-loader__logo">
                </div>
                <p class="site-loader__title">Equires</p>
                <div class="site-loader__bars" aria-hidden="true">
                    <span style="--h: 13px; --d: 0s;"></span>
                    <span style="--h: 22px; --d: 0.12s;"></span>
                    <span style="--h: 16px; --d: 0.24s;"></span>
                    <span style="--h: 29px; --d: 0.36s;"></span>
                    <span style="--h: 20px; --d: 0.48s;"></span>
                    <span style="--h: 25px; --d: 0.6s;"></span>
                </div>
                <p class="site-loader__text">Loading your financial experience...</p>
            </div>
        `;

        document.body.prepend(loader);
        document.body.classList.add("site-loading");
        return loader;
    };

    const hideProjectLoader = (loaderRef) => {
        root.classList.remove("site-loading-init");
        document.body?.classList.remove("site-loading");

        const loader = loaderRef || document.getElementById("siteLoader");
        if (!loader || loader.dataset.hidden === "true") {
            return;
        }

        loader.dataset.hidden = "true";
        loader.classList.add("is-hidden");
        loader.classList.remove("is-visible");

        const cleanup = () => {
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        };

        loader.addEventListener("transitionend", cleanup, { once: true });
        window.setTimeout(cleanup, 700);
    };

    const makePageSmoother = () => {
        const images = document.querySelectorAll("img");
        const eagerImageLimit = 2;

        images.forEach((img, index) => {
            if (!img.hasAttribute("decoding")) {
                img.setAttribute("decoding", "async");
            }

            if (!img.hasAttribute("loading")) {
                const isCritical = index < eagerImageLimit || !!img.closest("header, .hero-slider, #siteLoader");
                img.setAttribute("loading", isCritical ? "eager" : "lazy");
            }

            if (img.getAttribute("loading") === "lazy" && !img.hasAttribute("fetchpriority")) {
                img.setAttribute("fetchpriority", "low");
            }

            // Hide failed images to avoid broken visual blocks.
            img.addEventListener("error", () => {
                img.style.display = "none";
            }, { once: true });
        });

        const iframes = document.querySelectorAll("iframe");
        iframes.forEach((iframe) => {
            if (!iframe.hasAttribute("loading")) {
                iframe.setAttribute("loading", "lazy");
            }

            if (!iframe.hasAttribute("fetchpriority")) {
                iframe.setAttribute("fetchpriority", "low");
            }
        });

        const anchorLinks = document.querySelectorAll("a[href^=\"#\"]");
        anchorLinks.forEach((link) => {
            link.addEventListener("click", (event) => {
                const targetId = link.getAttribute("href");
                if (!targetId || targetId === "#") {
                    return;
                }

                const target = document.querySelector(targetId);
                if (!target) {
                    return;
                }

                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }, { passive: false });
        });
    };

    if (shouldRunLoader) {
        const pageLoader = createProjectLoader();
        const loaderStart = performance.now();
        const minLoaderVisibility = 450;

        const hideWhenReady = () => {
            const elapsed = performance.now() - loaderStart;
            const remaining = Math.max(0, minLoaderVisibility - elapsed);
            window.setTimeout(() => hideProjectLoader(pageLoader), remaining);
        };

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", hideWhenReady, { once: true });
        } else {
            hideWhenReady();
        }

        // Hard cap so loader never blocks the page for long.
        window.setTimeout(() => hideProjectLoader(pageLoader), 1200);

        window.addEventListener("pageshow", (event) => {
            if (event.persisted) {
                hideProjectLoader(pageLoader);
            }
        });
    } else {
        root.classList.remove("site-loading-init");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", makePageSmoother, { once: true });
    } else {
        makePageSmoother();
    }
})();
