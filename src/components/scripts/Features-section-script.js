import { ref, computed, onUnmounted } from "vue";

/**
 * Menghitung total karakter dari struktur baris bertoken.
 */
export function countSnippetChars(lines) {
  let total = 0;
  for (let i = 0; i < lines.length; i++) {
    const tokens = lines[i].tokens;
    for (let j = 0; j < tokens.length; j++) {
      total += tokens[j].text.length;
    }
  }
  return total;
}

/**
 * Memotong baris bertoken secara aman berdasarkan jumlah karakter terlihat (visibleCount)
 * tanpa menggunakan v-html dan tanpa menggeser layout.
 */
export function sliceSnippetLines(lines, visibleCount) {
  let remaining = visibleCount;
  let activeLineIndex = -1;

  const rendered = lines.map((line, lineIdx) => {
    const slicedTokens = [];
    let lineCharsTotal = 0;

    for (let i = 0; i < line.tokens.length; i++) {
      const tok = line.tokens[i];
      lineCharsTotal += tok.text.length;

      if (remaining > 0) {
        const take = Math.min(remaining, tok.text.length);
        slicedTokens.push({
          text: tok.text.slice(0, take),
          cls: tok.cls,
        });
        remaining -= take;
      }
    }

    const hasTypedContent = slicedTokens.length > 0;
    if (hasTypedContent && remaining >= 0) {
      activeLineIndex = lineIdx;
    }

    return {
      num: line.num,
      state: line.state || "normal",
      tokens: slicedTokens,
      isComplete: remaining > 0 || (remaining === 0 && lineCharsTotal > 0),
    };
  });

  if (activeLineIndex === -1 && lines.length > 0) {
    activeLineIndex = 0;
  }

  return {
    lines: rendered,
    activeLineIndex,
  };
}

/**
 * Composable pengetikan kode berbasis requestAnimationFrame yang efisien.
 */
export function useCodeTyper(linesRef, options = {}) {
  const charsPerSecond = options.charsPerSecond ?? 78;
  const onComplete = options.onComplete ?? null;

  const visibleChars = ref(0);
  const isTyping = ref(false);
  const isDone = ref(false);

  const totalChars = computed(() => countSnippetChars(linesRef.value));

  let rafId = null;
  let lastTimestamp = 0;
  let accumulator = 0;

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const stop = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    isTyping.value = false;
  };

  const step = (timestamp) => {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const delta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    accumulator += (delta / 1000) * charsPerSecond;
    const advance = Math.floor(accumulator);

    if (advance > 0) {
      accumulator -= advance;
      const next = Math.min(totalChars.value, visibleChars.value + advance);
      visibleChars.value = next;

      if (next >= totalChars.value) {
        stop();
        isDone.value = true;
        onComplete?.();
        return;
      }
    }

    rafId = window.requestAnimationFrame(step);
  };

  const start = () => {
    stop();
    if (prefersReducedMotion()) {
      visibleChars.value = totalChars.value;
      isDone.value = true;
      onComplete?.();
      return;
    }

    if (visibleChars.value >= totalChars.value) {
      isDone.value = true;
      return;
    }

    isDone.value = false;
    isTyping.value = true;
    lastTimestamp = 0;
    accumulator = 0;
    rafId = window.requestAnimationFrame(step);
  };

  const restart = () => {
    stop();
    visibleChars.value = 0;
    isDone.value = false;
    start();
  };

  const finishImmediately = () => {
    stop();
    visibleChars.value = totalChars.value;
    isDone.value = true;
  };

  onUnmounted(stop);

  return {
    visibleChars,
    totalChars,
    isTyping,
    isDone,
    start,
    stop,
    restart,
    finishImmediately,
  };
}

/**
 * Mengobservasi visibilitas elemen untuk memicu animasi hanya saat berada di viewport.
 */
export function observeElementVisibility(elRef, { onEnter, onLeave, threshold = 0.28 }) {
  if (typeof IntersectionObserver === "undefined") {
    onEnter?.();
    return () => {};
  }

  let observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          onEnter?.();
        } else {
          onLeave?.();
        }
      }
    },
    { threshold }
  );

  if (elRef.value) {
    observer.observe(elRef.value);
  }

  return () => {
    observer?.disconnect();
    observer = null;
  };
}
