<script>
    import { socials } from "../data.js";
    import { reveal } from "../reveal.js";
    import { backHome } from "../scroll.js";
    import SocialIcon from "./SocialIcon.svelte";

    let { focus = false } = $props();

    const year = new Date().getFullYear();
</script>

<div class="mondriaan-strip">
    <span style="flex:3; background:var(--red);"></span>
    <span style="flex:1.3; background:var(--page);"></span>
    <span style="flex:2; background:var(--yellow);"></span>
    <span style="flex:3.6; background:var(--blue);"></span>
</div>

<footer id={focus ? undefined : "contact"} class:focus>
    <div class="wrap">
        {#if !focus}
            <div use:reveal>
                <div class="eyebrow"><span class="dot"></span>07 — Contact me</div>
                <h2>Let's work together.</h2>
                <a href="mailto:hello@devmeijer.com" class="email"
                    >hello@devmeijer.com</a
                >
            </div>

            <div class="socials-block" use:reveal={{ delay: 60 }}>
                <div class="find-label">Find me elsewhere</div>
                <div class="socials">
                    {#each socials as s}
                        <a
                            class="social"
                            style="--brand: {s.bg}"
                            href={s.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.label}
                            title={s.label}
                        >
                            <span class="fill"></span>
                            <span class="icon"><SocialIcon icon={s.icon} /></span>
                        </a>
                    {/each}
                </div>
            </div>
        {/if}

        <div class="copyright">
            <span>© {year} Kevin de Meijer</span>
            {#if focus}
                <a class="back-to-top" href="mailto:hello@devmeijer.com"
                    >hello@devmeijer.com</a
                >
                <a class="back-to-top" href="#/" use:backHome>← Back to index</a>
            {:else}
                <span>the Netherlands</span>
                <a href="#top" class="back-to-top">Back to the top ↑</a>
            {/if}
        </div>
    </div>
</footer>

<style>
    .mondriaan-strip {
        display: flex;
        height: 16px;
        width: 100%;
    }

    footer {
        --fg: #f3f2ec;
        --fg-strong: #ffffff;
        --dim: #81817a;
        --bg: #16150f;
        --hr: #2c2b23;
        --chip-bg: #f3f2ec;
        --chip-fg: #16150f;

        background: var(--bg);
        color: var(--fg);
        padding: clamp(80px, 14vh, 170px) 0 40px;
    }

    :global(:root[data-theme="dark"]) footer {
        --fg: #16150f;
        --dim: #6d6c63;
        --bg: #f3f2ec;
        --hr: #dcdad0;
        --chip-bg: #16150f;
        --chip-fg: #f3f2ec;
    }

    footer.focus {
        padding: 0;
    }

    .wrap {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 clamp(20px, 5vw, 72px);
    }

    .eyebrow {
        display: flex;
        align-items: center;
        gap: 11px;
        font-family: "Geist Mono", ui-monospace, monospace;
        font-size: 0.74rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--dim);
    }

    .dot {
        width: 12px;
        height: 12px;
        background: var(--red);
        display: block;
        flex: 0 0 auto;
    }

    h2 {
        margin: 20px 0 0;
        font-size: clamp(2rem, 5vw, 3.8rem);
        font-weight: 500;
        letter-spacing: -0.03em;
        line-height: 1;
    }

    .email {
        display: inline-block;
        margin-top: clamp(24px, 4vh, 40px);
        font-size: clamp(1.4rem, 4vw, 3rem);
        font-weight: 400;
        letter-spacing: -0.02em;
        text-decoration: none;
        color: var(--fg);
        background-image: linear-gradient(var(--blue), var(--blue));
        background-repeat: no-repeat;
        background-position: 0 100%;
        background-size: 100% 2px;
        padding: 2px 6px 8px;
        transition:
            background-size 0.4s ease,
            color 0.4s ease;
    }

    .email:hover {
        background-size: 100% 100%;
        color: var(--fg-strong);
    }

    .socials-block {
        margin-top: clamp(50px, 8vh, 90px);
    }

    .find-label {
        font-family: "Geist Mono", ui-monospace, monospace;
        font-size: 0.72rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--dim);
        margin-bottom: 18px;
    }

    .socials {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
    }

    .social {
        position: relative;
        display: block;
        width: 54px;
        height: 54px;
        border: 2px solid var(--chip-fg);
        overflow: hidden;
        background: var(--chip-bg);
    }

    .social .fill {
        position: absolute;
        inset: 0;
        background: var(--brand);
        transform: translateY(101%);
        transition: transform 0.42s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1;
    }

    .social:hover .fill {
        transform: translateY(0);
    }

    .social .icon {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--chip-fg);
        transition: color 0.42s;
        z-index: 2;
    }

    .social:hover .icon {
        color: #fff;
    }

    @media (max-width: 600px) {
        .social {
            width: 48px;
            height: 48px;
        }
    }

    .copyright {
        margin-top: clamp(56px, 10vh, 110px);
        padding-top: 26px;
        border-top: 1px solid var(--hr);
        display: flex;
        gap: 18px;
        flex-wrap: wrap;
        justify-content: space-between;
        font-family: "Geist Mono", ui-monospace, monospace;
        font-size: 0.68rem;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--dim);
    }

    footer.focus .copyright {
        margin-top: 0;
        padding: 26px 0;
        border-top: none;
    }

    .back-to-top {
        text-decoration: none;
        color: var(--dim);
        background-image: linear-gradient(var(--blue), var(--blue));
        background-repeat: no-repeat;
        background-position: 0 100%;
        background-size: 100% 1.5px;
        padding: 2px 5px;
        transition:
            background-size 0.35s ease,
            color 0.35s ease;
    }

    .back-to-top:hover {
        background-size: 100% 100%;
        color: var(--fg-strong);
    }
</style>
