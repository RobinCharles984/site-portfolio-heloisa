import type { MouseEvent } from 'react';

let cancelCurrentScroll: (() => void) | null = null;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function scrollToSection(targetId: string, duration = 1100): void {
  const cleanId = targetId.replace(/^#/, '');
  const targetElement = document.getElementById(cleanId);
  if (!targetElement) return;

  cancelCurrentScroll?.();

  const headerHeight = document.querySelector('header')?.offsetHeight ?? 72;
  const startY = window.scrollY;
  const rawTargetY =
    cleanId === 'inicio'
      ? 0
      : targetElement.getBoundingClientRect().top + startY - headerHeight;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const targetY = Math.max(0, Math.min(rawTargetY, maxScroll));
  const distance = targetY - startY;

  if (Math.abs(distance) < 1) return;

  let frameId: number | null = null;
  let startTime: number | null = null;

  const stop = () => {
    if (frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
    if (cancelCurrentScroll === stop) {
      cancelCurrentScroll = null;
    }
  };

  cancelCurrentScroll = stop;
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });

  const step = (currentTime: number) => {
    if (startTime === null) startTime = currentTime;

    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      frameId = requestAnimationFrame(step);
    } else {
      stop();
    }
  };

  frameId = requestAnimationFrame(step);
}

export function handleSmoothAnchorClick(
  event: MouseEvent<HTMLAnchorElement>,
  duration = 1100
): void {
  const href = event.currentTarget.getAttribute('href');
  if (!href || !href.startsWith('#')) return;

  event.preventDefault();
  scrollToSection(href, duration);
}