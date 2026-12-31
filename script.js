document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(EaselPlugin,ScrollTrigger,TextPlugin)
    gsap.from("header img", {
        scrollTrigger: "header",
        ease: "power1.inOut",
        scale: 0.85,
        opacity: 0,
        duration: 1
    });
    gsap.from("header h1, header p", {
        scrollTrigger: "header",
        ease: "power3.inOut",
        x: -50,
        opacity: 0,
        duration: 1,
        delay: 0.5
    });

    gsap.utils.toArray("h2, h3:not(.cert-card h3)").forEach((heading) => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading
            },
            ease: "power3.inOut",
            y: 50,
            opacity: 0,
            duration: 0.5
        });
    });

    gsap.utils.toArray("p:not(.shadow p)").forEach((heading) => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading
            },
            ease: "power3.inOut",
            y: 50,
            opacity: 0,
            duration: 0.75
        });
    });

    gsap.utils.toArray(".shadow").forEach((heading) => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading
            },
            ease: "power3.inOut",
            y: 50,
            opacity: 0,
            duration: 0.75
        });
    });

    gsap.utils.toArray(".cert-card").forEach((heading) => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading
            },
            ease: "power3.inOut",
            y: 100,
            opacity: 0,
            duration: 0.75
        });
    });

    gsap.utils.toArray(".award-card").forEach((heading) => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading
            },
            ease: "power3.inOut",
            y: 100,
            opacity: 0,
            duration: 0.75
        });
    });


 });
