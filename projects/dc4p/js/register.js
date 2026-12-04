/* =========================================
   DC4P Education Edition Zoho Form Controller
   ========================================= */

(function () {
    const FORM_PERMA_ID = "puIQzI_efPe5mofQd8xM48Go0l0E7sWa7G82NqzqwmU";
    const container = document.getElementById("zf_div_" + FORM_PERMA_ID);
    const iframe = document.getElementById("zoho-registration-form") || (container ? container.querySelector("iframe") : null);
    const loader = document.getElementById("form-loader");

    function hideLoader() {
        if (!loader || loader.dataset.dismissed === "true") return;
        loader.dataset.dismissed = "true";
        loader.classList.add("hidden");
        setTimeout(function () {
            loader.style.display = "none";
        }, 450);
    }

    if (iframe) {
        if (iframe.dataset.loaded === "true") {
            hideLoader();
        } else {
            iframe.addEventListener("load", hideLoader);
        }

        // Safety fallback so the skeleton loader never blocks interaction
        setTimeout(hideLoader, 6000);
    }

    // Listen for Zoho Forms postMessage resize events (triggered by ?zf_rszfm=1)
    window.addEventListener("message", function (event) {
        try {
            var evntData = event.data;
            if (!evntData || evntData.constructor !== String) return;

            var zfIfrmData = evntData.split("|");
            if (zfIfrmData.length !== 2 && zfIfrmData.length !== 3) return;

            var zfPerma = zfIfrmData[0];
            var parsedHeight = parseInt(zfIfrmData[1], 10);
            if (!parsedHeight || parsedHeight < 100) return;

            var newHeight = (parsedHeight + 15) + "px";
            var targetIframe = iframe || (container ? container.getElementsByTagName("iframe")[0] : null);

            if (targetIframe && targetIframe.src.indexOf("formperma") > 0 && targetIframe.src.indexOf(zfPerma) > 0) {
                var prevHeight = targetIframe.style.height;
                var shouldScroll = zfIfrmData.length === 3;

                if (shouldScroll) {
                    targetIframe.scrollIntoView({ behavior: "smooth", block: "start" });
                }

                if (prevHeight !== newHeight) {
                    if (shouldScroll) {
                        setTimeout(function () {
                            targetIframe.style.height = newHeight;
                        }, 450);
                    } else {
                        targetIframe.style.height = newHeight;
                    }
                }

                hideLoader();
            }
        } catch (e) {}
    }, false);
})();
