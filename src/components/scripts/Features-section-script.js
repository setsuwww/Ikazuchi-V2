import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function setupFeaturesShowcase({
  sectionEl,
  transitionEl,
  trackEl,
  onFeatureIndexChange,
  onMinifyProgress,
  onSimplifyActive,
  onCompareActive,
  onReducedMotionChange,
}) {
  if (!sectionEl || !transitionEl || !trackEl) {
    return {
      jumpToFeature: () => {},
      cleanup: () => {},
    };
  }

  let featureTrigger = null;

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    // Reduced Motion: langsung tampilkan latar gelap & seluruh fitur statis
    mm.add("(prefers-reduced-motion: reduce)", () => {
      onReducedMotionChange?.(true);
      gsap.set(sectionEl, { backgroundColor: "#080808" });
      onMinifyProgress?.(1);
      onSimplifyActive?.(true);
      onCompareActive?.(true);
    });

    // Normal Motion: Transisi halus White (#FFFFFF) -> #080808
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      onReducedMotionChange?.(false);

      gsap.set(sectionEl, { backgroundColor: "#ffffff" });

      // 1. Transisi warna latar bertahap sinkron dengan scroll
      const bgTl = gsap.timeline({
        scrollTrigger: {
          trigger: transitionEl,
          start: "top 88%",
          end: "bottom 25%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      bgTl
        .to(sectionEl, { backgroundColor: "#d4d4d8", ease: "none", duration: 1 })
        .to(sectionEl, { backgroundColor: "#52525b", ease: "none", duration: 1 })
        .to(sectionEl, { backgroundColor: "#18181b", ease: "none", duration: 1 })
        .to(sectionEl, { backgroundColor: "#080808", ease: "none", duration: 1 });
    });

    // Desktop (>= 1024px): Sticky feature progression 01 -> 02 -> 03
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      featureTrigger = ScrollTrigger.create({
        trigger: trackEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;

          if (p < 0.34) {
            onFeatureIndexChange?.(0);
            onMinifyProgress?.(Math.min(1, Math.max(0, (p - 0.1) / 0.16)));
            onSimplifyActive?.(false);
            onCompareActive?.(false);
          } else if (p < 0.68) {
            onFeatureIndexChange?.(1);
            onMinifyProgress?.(1);
            onSimplifyActive?.(p >= 0.44);
            onCompareActive?.(false);
          } else {
            onFeatureIndexChange?.(2);
            onMinifyProgress?.(1);
            onSimplifyActive?.(true);
            onCompareActive?.(p >= 0.75);
          }
        },
      });
    });

    // Mobile & Tablet (< 1024px): Tumpuk vertikal, picu animasi saat masuk viewport
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      const mobileTriggers = [
        { selector: '[data-mobile-feature="0"]', cb: () => onMinifyProgress?.(1) },
        { selector: '[data-mobile-feature="1"]', cb: () => onSimplifyActive?.(true) },
        { selector: '[data-mobile-feature="2"]', cb: () => onCompareActive?.(true) },
      ];

      mobileTriggers.forEach(({ selector, cb }) => {
        const el = sectionEl.querySelector(selector);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 65%",
          onEnter: cb,
          onLeaveBack: () => {
            if (selector.includes("0")) onMinifyProgress?.(0);
            if (selector.includes("1")) onSimplifyActive?.(false);
            if (selector.includes("2")) onCompareActive?.(false);
          },
        });
      });
    });
  }, sectionEl);

  const jumpToFeature = (index) => {
    if (!featureTrigger) return;
    const targets = [0.16, 0.5, 0.84];
    const targetP = targets[index] ?? 0;
    const y =
      featureTrigger.start +
      (featureTrigger.end - featureTrigger.start) * targetP;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return {
    jumpToFeature,
    cleanup: () => {
      ctx.revert();
      featureTrigger = null;
    },
  };
}
