"use client";

import { useLayoutEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import "./ScrollStack.css";

export const ScrollStackItem = ({ children, itemClassName = "" }) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>
);

const ScrollStack = ({
  children,
  className = "",
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  scaleDuration = 0.5,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete,
  /** When true, cards are grouped; use .scroll-stack-segment-end after each group */
  loop = false,
  segmentCardCount = 6
}) => {
  const scrollerRef = useRef(null);
  const stackCompletedRef = useRef(false);
  const animationFrameRef = useRef(null);
  const lenisRef = useRef(null);
  const cardsRef = useRef([]);
  const lastTransformsRef = useRef(new Map());
  const isUpdatingRef = useRef(false);
  const loopRafRef = useRef(null);
  const segmentHeightRef = useRef(0);

  const calculateProgress = useCallback((scrollTop, start, end) => {
    if (scrollTop < start) return 0;
    if (scrollTop > end) return 1;
    return (scrollTop - start) / (end - start);
  }, []);

  const parsePercentage = useCallback((value, containerHeight) => {
    if (typeof value === "string" && value.includes("%")) {
      return (parseFloat(value) / 100) * containerHeight;
    }
    return parseFloat(value);
  }, []);

  const getScrollData = useCallback(() => {
    if (useWindowScroll) {
      return {
        scrollTop: window.scrollY,
        containerHeight: window.innerHeight,
        scrollContainer: document.documentElement
      };
    }
    const scroller = scrollerRef.current;
    if (!scroller) {
      return { scrollTop: 0, containerHeight: 0, scrollContainer: null };
    }
    return {
      scrollTop: scroller.scrollTop,
      containerHeight: scroller.clientHeight,
      scrollContainer: scroller
    };
  }, [useWindowScroll]);

  const getElementOffset = useCallback(
    (element) => {
      if (!element) return 0;
      if (useWindowScroll) {
        const rect = element.getBoundingClientRect();
        return rect.top + window.scrollY;
      }
      return element.offsetTop;
    },
    [useWindowScroll]
  );

  const updateCardTransforms = useCallback(() => {
    if (!cardsRef.current.length || isUpdatingRef.current) return;

    const scroller = scrollerRef.current;
    if (!scroller && !useWindowScroll) return;

    isUpdatingRef.current = true;

    const { scrollTop, containerHeight } = getScrollData();
    const stackPositionPx = parsePercentage(stackPosition, containerHeight);
    const scaleEndPositionPx = parsePercentage(scaleEndPosition, containerHeight);

    const segmentEndEls = loop
      ? Array.from(scroller?.querySelectorAll(".scroll-stack-segment-end") ?? [])
      : [];

    const globalEnd = useWindowScroll
      ? document.querySelector(".scroll-stack-end")
      : scroller?.querySelector(".scroll-stack-end");

    const endElementTop = globalEnd ? getElementOffset(globalEnd) : 0;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      const segIndex = loop ? Math.floor(i / segmentCardCount) : 0;
      const k = loop ? i % segmentCardCount : i;

      let pinEnd;
      if (loop && segmentEndEls[segIndex]) {
        pinEnd =
          getElementOffset(segmentEndEls[segIndex]) - containerHeight / 2;
      } else {
        pinEnd = endElementTop - containerHeight / 2;
      }

      const cardTop = getElementOffset(card);
      const triggerStart = cardTop - stackPositionPx - itemStackDistance * k;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const pinStart = cardTop - stackPositionPx - itemStackDistance * k;

      const scaleProgress = calculateProgress(
        scrollTop,
        triggerStart,
        triggerEnd
      );
      const targetScale = baseScale + k * itemScale;
      const scale = 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount ? k * rotationAmount * scaleProgress : 0;

      let blur = 0;
      if (blurAmount) {
        let topK = 0;
        const segStart = loop ? segIndex * segmentCardCount : 0;
        const segEnd = loop
          ? segStart + segmentCardCount
          : cardsRef.current.length;
        for (let j = segStart; j < segEnd; j++) {
          const jCard = cardsRef.current[j];
          if (!jCard) continue;
          const jk = loop ? j % segmentCardCount : j;
          const jCardTop = getElementOffset(jCard);
          const jTriggerStart =
            jCardTop - stackPositionPx - itemStackDistance * jk;
          if (scrollTop >= jTriggerStart) {
            topK = jk;
          }
        }
        if (k < topK) {
          const depthInStack = topK - k;
          blur = Math.max(0, depthInStack * blurAmount);
        }
      }

      let translateY = 0;
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;

      if (isPinned) {
        translateY =
          scrollTop - cardTop + stackPositionPx + itemStackDistance * k;
      } else if (scrollTop > pinEnd) {
        translateY =
          pinEnd - cardTop + stackPositionPx + itemStackDistance * k;
      }

      const newTransform = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100
      };

      const lastTransform = lastTransformsRef.current.get(i);
      const hasChanged =
        !lastTransform ||
        Math.abs(lastTransform.translateY - newTransform.translateY) > 0.1 ||
        Math.abs(lastTransform.scale - newTransform.scale) > 0.001 ||
        Math.abs(lastTransform.rotation - newTransform.rotation) > 0.1 ||
        Math.abs(lastTransform.blur - newTransform.blur) > 0.1;

      if (hasChanged) {
        const transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale}) rotate(${newTransform.rotation}deg)`;
        const filter =
          newTransform.blur > 0 ? `blur(${newTransform.blur}px)` : "";

        card.style.transform = transform;
        card.style.filter = filter;

        lastTransformsRef.current.set(i, newTransform);
      }

      const isLastGlobal = i === cardsRef.current.length - 1;
      if (isLastGlobal) {
        const isInView = scrollTop >= pinStart && scrollTop <= pinEnd;
        if (isInView && !stackCompletedRef.current) {
          stackCompletedRef.current = true;
          onStackComplete?.();
        } else if (!isInView && stackCompletedRef.current) {
          stackCompletedRef.current = false;
        }
      }
    });

    isUpdatingRef.current = false;
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    loop,
    segmentCardCount,
    calculateProgress,
    parsePercentage,
    getScrollData,
    getElementOffset
  ]);

  const applyInfiniteLoop = useCallback(() => {
    if (!loop) return;
    const scroller = scrollerRef.current;
    const lenis = lenisRef.current;
    const segmentHeight = segmentHeightRef.current;
    if (!scroller || !lenis || !segmentHeight) return;

    const current = scroller.scrollTop;
    let target = current;

    // Three segments stacked vertically: [0,H), [H,2H), [2H,3H)
    // Keep the user in the middle segment [H,2H) by wrapping from
    // first -> middle and third -> middle.
    if (current < segmentHeight) {
      target = current + segmentHeight;
    } else if (current >= segmentHeight * 2) {
      target = current - segmentHeight;
    }

    if (target !== current) {
      scroller.scrollTop = target;
      lenis.scrollTo(target, { immediate: true });
    }
  }, [loop]);

  const handleScroll = useCallback(() => {
    updateCardTransforms();
    if (loop) {
      if (loopRafRef.current) cancelAnimationFrame(loopRafRef.current);
      loopRafRef.current = requestAnimationFrame(() => {
        applyInfiniteLoop();
        updateCardTransforms();
      });
    }
  }, [updateCardTransforms, loop, applyInfiniteLoop]);

  const setupLenis = useCallback(() => {
    if (useWindowScroll) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 2,
        infinite: false,
        wheelMultiplier: 1,
        lerp: 0.1,
        syncTouch: true,
        syncTouchLerp: 0.075
      });

      lenis.on("scroll", handleScroll);

      const raf = (time) => {
        lenis.raf(time);
        animationFrameRef.current = requestAnimationFrame(raf);
      };
      animationFrameRef.current = requestAnimationFrame(raf);

      lenisRef.current = lenis;
      return lenis;
    }
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const lenis = new Lenis({
      wrapper: scroller,
      content: scroller.querySelector(".scroll-stack-inner"),
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
      infinite: false,
      gestureOrientationHandler: true,
      normalizeWheel: true,
      wheelMultiplier: 1,
      touchInertiaMultiplier: 35,
      lerp: 0.1,
      syncTouch: true,
      syncTouchLerp: 0.075,
      touchInertia: 0.6
    });

    lenis.on("scroll", handleScroll);

    const raf = (time) => {
      lenis.raf(time);
      animationFrameRef.current = requestAnimationFrame(raf);
    };
    animationFrameRef.current = requestAnimationFrame(raf);

    lenisRef.current = lenis;
    return lenis;
  }, [handleScroll, useWindowScroll]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const cards = Array.from(
      useWindowScroll
        ? document.querySelectorAll(".scroll-stack-card")
        : scroller.querySelectorAll(".scroll-stack-card")
    );

    cardsRef.current = cards;
    const transformsCache = lastTransformsRef.current;

    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        card.style.marginBottom = `${itemDistance}px`;
      } else {
        card.style.marginBottom = "";
      }
      card.style.willChange = "transform, filter";
      card.style.transformOrigin = "top center";
      card.style.backfaceVisibility = "hidden";
      card.style.transform = "translateZ(0)";
      card.style.webkitTransform = "translateZ(0)";
      card.style.perspective = "1000px";
      card.style.webkitPerspective = "1000px";
    });

    const lenis = setupLenis();

    if (loop && cards.length >= segmentCardCount * 3) {
      const first = cards[0];
      const secondSegmentFirst = cards[segmentCardCount];
      if (first && secondSegmentFirst) {
        const height =
          getElementOffset(secondSegmentFirst) - getElementOffset(first);
        if (height > 0) {
          segmentHeightRef.current = height;
          const start = height;
          scroller.scrollTop = start;
          if (lenis) {
            lenis.scrollTo(start, { immediate: true });
          }
        }
      }
    }

    requestAnimationFrame(() => {
      updateCardTransforms();
    });

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (loopRafRef.current) {
        cancelAnimationFrame(loopRafRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
      stackCompletedRef.current = false;
      cardsRef.current = [];
      transformsCache.clear();
      isUpdatingRef.current = false;
    };
  }, [
    itemDistance,
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    scaleDuration,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    loop,
    segmentCardCount,
    setupLenis,
    updateCardTransforms
  ]);

  return (
    <div
      className={`scroll-stack-scroller ${className}`.trim()}
      ref={scrollerRef}
    >
      <div className="scroll-stack-inner">
        {children}
        {!loop && <div className="scroll-stack-end" />}
      </div>
    </div>
  );
};

export default ScrollStack;
