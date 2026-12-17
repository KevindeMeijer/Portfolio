<script>
    import { reveal } from "../reveal.js";

    // Easter egg: rest the mouse on the portrait and it turns into a camera
    // viewfinder showing the settings the photo was actually taken with.
    const exposure = {
        camera: "EOS 80D",
        lens: "EF-S 15–85mm",
        shutter: "1/100",
        aperture: "F6.3",
        iso: "ISO 800",
        focal: "57mm",
    };

    const HOLD_MS = 900;
    const LOCK_MS = 420;

    let viewfinder = $state(false);
    let locked = $state(false);
    let holdTimer;
    let lockTimer;

    function arm(event) {
        // Hover only: touch has no resting pointer, and a long press there
        // would fight the browser's own image menu.
        if (event.pointerType !== "mouse") return;
        holdTimer = setTimeout(() => {
            viewfinder = true;
            lockTimer = setTimeout(() => (locked = true), LOCK_MS);
        }, HOLD_MS);
    }

    function disarm() {
        clearTimeout(holdTimer);
        clearTimeout(lockTimer);
        viewfinder = false;
        locked = false;
    }
</script>

<section id="about">
    <div class="wrap">
        <div use:reveal>
            <div
                class="portrait"
                class:viewfinder
                class:locked
                role="presentation"
                onpointerenter={arm}
                onpointerleave={disarm}
            >
                <picture>
                    <source srcset="/portrait.avif" type="image/avif" />
                    <img
                        src="/portrait.jpg"
                        alt="Portrait of Kevin de Meijer"
                        width="1560"
                        height="1040"
                        loading="lazy"
                        decoding="async"
                    />
                </picture>
                <div class="vf" aria-hidden="true">
                    <span class="corner tl"></span>
                    <span class="corner tr"></span>
                    <span class="corner bl"></span>
                    <span class="corner br"></span>
                    <span class="af"></span>
                    <div class="vf-top">
                        <span>{exposure.camera}</span>
                        <span>{exposure.lens}</span>
                    </div>
                    <div class="vf-bottom">
                        <span>{exposure.shutter}</span>
                        <span>{exposure.aperture}</span>
                        <span class="meter">
                            <span class="scale">−2··1··<b>0</b>··1··+2</span>
                        </span>
                        <span>{exposure.iso}</span>
                        <span>{exposure.focal}</span>
                        <span class="confirm"></span>
                    </div>
                </div>
            </div>
        </div>
        <div use:reveal={{ delay: 80 }}>
            <div class="eyebrow"><span class="dot"></span>02 — About</div>
            <h2>A UX designer, and a photographer at heart.</h2>
            <div class="copy">
                <p>
                    These days my focus is UX design — shaping user-centred
                    products at Centraal Beheer. I came to it through front-end
                    development, building learning-analytics and marketplace
                    interfaces, which still grounds how I design.
                </p>
                <p>
                    My background in Open-ICT and a photojournalism minor taught
                    me to care equally about how something works and how it
                    looks. Along the way I chaired study association Indicium
                    through its first lustrum year, mentored students, and
                    reviewed code.
                </p>
                <p>
                    Away from screens I shoot event and documentary photography,
                    including for the <a
                        class="inline-link"
                        href="https://vestingmuseum.nl/"
                        target="_blank"
                        rel="noopener noreferrer">Dutch Fortress Museum</a
                    >.
                </p>
            </div>
        </div>
    </div>
</section>

<style>
    section {
        padding: clamp(76px, 12vh, 150px) 0;
        border-top: 2px solid var(--ink);
    }

    .wrap {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 clamp(20px, 5vw, 72px);
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: clamp(40px, 6vw, 90px);
        align-items: start;
    }

    .portrait {
        aspect-ratio: 1 / 1;
        background-color: var(--ph-b);
        border: 5px solid var(--ink);
        overflow: hidden;
    }

    /* Pinned to the frame: WebKit can't resolve a percentage height
       against a height that only comes from aspect-ratio. */
    .portrait picture {
        position: absolute;
        inset: 0;
    }

    .portrait img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 40% 0%;
        display: block;
    }

    /* ---- Viewfinder easter egg ---- */
    .portrait {
        position: relative;
    }

    .vf {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.25s ease;
        font-family: "Geist Mono", ui-monospace, monospace;
        font-size: 0.7rem;
        letter-spacing: 0.06em;
        color: #ffffff;
    }

    .viewfinder .vf {
        opacity: 1;
    }

    .corner {
        position: absolute;
        width: 22px;
        height: 22px;
        border: 0 solid rgba(255, 255, 255, 0.92);
        filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.6));
    }

    .tl { top: 12%; left: 9%; border-top-width: 2px; border-left-width: 2px; }
    .tr { top: 12%; right: 9%; border-top-width: 2px; border-right-width: 2px; }
    .bl { bottom: 17%; left: 9%; border-bottom-width: 2px; border-left-width: 2px; }
    .br { bottom: 17%; right: 9%; border-bottom-width: 2px; border-right-width: 2px; }

    /* Focus point, on the headset. It "hunts" in, then locks red. */
    .af {
        position: absolute;
        left: 47%;
        top: 35%;
        width: 30px;
        height: 30px;
        border: 2px solid rgba(255, 255, 255, 0.92);
        filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.6));
        transform: translate(-50%, -50%) scale(1.5);
        transition:
            transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
            border-color 0.12s ease;
    }

    .viewfinder .af {
        transform: translate(-50%, -50%) scale(1);
    }

    .locked .af {
        border-color: var(--red);
        animation: af-blink 0.32s steps(2, jump-none) 2;
    }

    @keyframes af-blink {
        50% {
            border-color: transparent;
        }
    }

    /* Info bars: a dark band keeps the white text readable on any part
       of the photo (at least 5.7:1, even over the white shirt). */
    .vf-top,
    .vf-bottom {
        position: absolute;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 7px 12px;
        background: rgba(10, 10, 8, 0.62);
        white-space: nowrap;
    }

    .vf-top {
        top: 0;
        justify-content: space-between;
    }

    .vf-bottom {
        bottom: 0;
        justify-content: center;
    }

    .scale b {
        font-weight: 400;
        border-bottom: 2px solid #ffffff;
    }

    .confirm {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: transparent;
        transition: background-color 0.12s ease;
    }

    .locked .confirm {
        background: #3ddc84;
    }

    @media (max-width: 420px) {
        .vf-bottom .meter {
            display: none;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .vf,
        .af {
            transition: none;
        }

        .locked .af {
            animation: none;
        }
    }

    .eyebrow {
        display: flex;
        align-items: center;
        gap: 11px;
        font-family: "Geist Mono", ui-monospace, monospace;
        font-size: 0.74rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--text-faint);
    }

    .dot {
        width: 12px;
        height: 12px;
        background: var(--blue);
        display: block;
        flex: 0 0 auto;
    }

    h2 {
        margin: 16px 0 0;
        font-size: clamp(1.7rem, 3.2vw, 2.7rem);
        font-weight: 500;
        letter-spacing: -0.025em;
        line-height: 1.08;
        max-width: 18ch;
    }

    .copy {
        margin-top: 26px;
        max-width: 58ch;
        display: flex;
        flex-direction: column;
        gap: 18px;
        font-size: 1.08rem;
        line-height: 1.6;
        color: var(--text-mid);
    }

    .copy p {
        margin: 0;
    }

    .inline-link {
        color: inherit;
        text-decoration: none;
        background-image: linear-gradient(var(--blue), var(--blue));
        background-repeat: no-repeat;
        background-position: 0 100%;
        background-size: 100% 1.5px;
        padding: 2px 3px;
        transition:
            background-size 0.35s ease,
            color 0.35s ease;
    }

    .inline-link:hover {
        background-size: 100% 100%;
        color: #ffffff;
    }
</style>
