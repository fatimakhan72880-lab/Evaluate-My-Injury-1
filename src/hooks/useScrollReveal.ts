import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.ticker.lagSmoothing(500, 33);

export interface ScrollRevealOptions {
  routeKey?: string;
  stagger?: number;
  duration?: number;
  yOffset?: number;
  start?: string;
  once?: boolean;
}

/**
 * Splits headline text cleanly into word-by-word masked spans
 * for dramatic editorial magazine typography reveals while preserving accessibility.
 */
function splitIntoWordMasks(element: HTMLElement): HTMLElement[] {
  if (element.dataset.splitDone === 'true') {
    return Array.from(element.querySelectorAll<HTMLElement>('[data-word-inner]'));
  }

  const originalText = element.textContent || '';
  if (!originalText.trim()) return [];

  element.setAttribute('aria-label', originalText);
  element.dataset.splitDone = 'true';

  const inners: HTMLElement[] = [];

  const processTextNode = (text: string): DocumentFragment => {
    const frag = document.createDocumentFragment();
    const words = text.split(/(\s+)/);
    for (const token of words) {
      if (/^\s+$/.test(token)) {
        frag.appendChild(document.createTextNode(token));
      } else if (token.length > 0) {
        const outer = document.createElement('span');
        outer.setAttribute('aria-hidden', 'true');
        outer.style.display = 'inline-block';
        outer.style.overflow = 'hidden';
        outer.style.verticalAlign = 'bottom';
        outer.style.paddingBottom = '0.12em';
        outer.style.marginBottom = '-0.12em';

        const inner = document.createElement('span');
        inner.setAttribute('data-word-inner', 'true');
        inner.style.display = 'inline-block';
        inner.textContent = token;

        outer.appendChild(inner);
        frag.appendChild(outer);
        inners.push(inner);
      }
    }
    return frag;
  };

  const walkAndWrap = (node: Node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent || '';
        if (text) {
          node.replaceChild(processTextNode(text), child);
        }
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walkAndWrap(child);
      }
    }
  };

  walkAndWrap(element);
  return inners;
}

/**
 * Comprehensive 2D GSAP + ScrollTrigger editorial animation engine.
 * Handles responsive matchMedia tuning, ResizeObserver ScrollTrigger recalculation,
 * masked word-by-word typography, directional curtain clip-path image wipes,
 * full-span right-to-left scroll picture sweep, scrubbed parallax,
 * staggered list/row cascades, animated numeric counters, and subtle hero pointer depth.
 */
export function useScrollReveal(
  scopeRef: RefObject<HTMLElement | null>,
  options: ScrollRevealOptions | string = {}
) {
  const normalized: ScrollRevealOptions =
    typeof options === 'string' ? { routeKey: options } : options;

  const {
    routeKey = 'default',
    stagger = 0.055,
    duration = 0.64,
    yOffset = 26,
    start = 'top 90%',
    once = false,
  } = normalized;

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const cleanupCallbacks: Array<() => void> = [];
    let hasPlayedScopeEntrance = false;
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isLgDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isMobile, isLgDesktop } = context.conditions as {
          isDesktop: boolean;
          isLgDesktop: boolean;
          isMobile: boolean;
        };
        const isMobileOrTablet = !isLgDesktop;
        const effDuration = isMobile ? 0.5 : duration;
        const effY = isMobile ? 20 : yOffset;
        const effStagger = isMobile ? 0.05 : stagger;
        const effEnd = isMobile ? 'bottom 16%' : 'bottom 8%';
        const effClipEnd = isMobile ? 'bottom 18%' : 'bottom 10%';

        // 0. Smooth page entrance transition (only on initial mount, never on resize/orientation)
        if (!hasPlayedScopeEntrance) {
          hasPlayedScopeEntrance = true;
          gsap.from(scope, {
            opacity: 0,
            y: isMobileOrTablet ? 6 : 12,
            duration: isMobileOrTablet ? 0.18 : 0.5,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        // 1. Hero opening editorial sequence
        const heroTimeline = gsap.timeline({
          defaults: { ease: 'power3.out', duration: isMobileOrTablet ? 0.24 : effDuration },
        });

        const heroEyebrow = scope.querySelector<HTMLElement>('[data-hero="eyebrow"]');
        const heroTitle = scope.querySelector<HTMLElement>('[data-hero="headline"]');
        const heroLead = scope.querySelector<HTMLElement>('[data-hero="lead"]');
        const heroActions = scope.querySelector<HTMLElement>('[data-hero="actions"]');
        const heroMeta = scope.querySelector<HTMLElement>('[data-hero="meta"]');
        const heroMedia = scope.querySelector<HTMLElement>('[data-hero="media"]');
        const heroMotif = scope.querySelector<HTMLElement>('[data-hero="motif"]');
        const heroVisualStage = scope.querySelector<HTMLElement>('[data-hero="visual-stage"]');

        if (heroEyebrow) {
          heroTimeline.from(
            heroEyebrow,
            {
              x: isMobileOrTablet ? 0 : -72,
              y: isMobileOrTablet ? 6 : 0,
              opacity: 0,
              duration: isMobileOrTablet ? 0.22 : 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            isMobileOrTablet ? 0.02 : 0.04
          );
        }

        if (heroTitle) {
          const wordInners = splitIntoWordMasks(heroTitle);
          if (wordInners.length) {
            heroTimeline.from(
              wordInners,
              {
                x: isMobileOrTablet ? -8 : -64,
                opacity: 0,
                duration: isMobileOrTablet ? 0.26 : 0.9,
                stagger: isMobileOrTablet ? 0.012 : 0.045,
                ease: 'power4.out',
                clearProps: 'transform,opacity',
              },
              isMobileOrTablet ? 0.02 : 0.1
            );
          }
        }

        if (heroLead) {
          heroTimeline.from(
            heroLead,
            {
              x: isMobileOrTablet ? 0 : -84,
              y: isMobileOrTablet ? 8 : 0,
              opacity: 0,
              duration: isMobileOrTablet ? 0.24 : 0.82,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            isMobileOrTablet ? 0.04 : 0.24
          );
        }

        if (heroActions) {
          const actionRows = heroActions.querySelectorAll('button, a');
          heroTimeline.from(
            heroActions,
            {
              y: isMobileOrTablet ? 6 : effY * 0.55,
              opacity: 0,
              duration: isMobileOrTablet ? 0.2 : effDuration,
              clearProps: 'transform,opacity',
            },
            isMobileOrTablet ? 0.04 : 0.36
          );
          if (actionRows.length && isLgDesktop) {
            heroTimeline.from(
              actionRows,
              {
                x: -18,
                opacity: 0,
                stagger: 0.075,
                duration: 0.58,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              0.42
            );
          }
        }

        if (heroMeta) {
          heroTimeline.from(
            heroMeta,
            {
              y: isMobileOrTablet ? 6 : 14,
              opacity: 0,
              duration: isMobileOrTablet ? 0.22 : 0.6,
              clearProps: 'transform,opacity',
            },
            isMobileOrTablet ? 0.08 : 0.54
          );
        }

        // 1b. Hero bi-directional scroll parallax choreography (active on scroll down & scroll back up)
        const heroSection = scope.querySelector<HTMLElement>('[data-hero="section"]');
        if (heroSection) {
          const heroVideo = heroSection.querySelector<HTMLElement>('[data-hero="video"]');
          const heroEyebrowLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="eyebrow"]');
          const heroRule = heroEyebrowLayer?.querySelector<HTMLElement>('[data-animate="rule"]');
          const heroHeadlineLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="headline"]');
          const heroLeadLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="lead"]');
          const heroActionsLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="actions"]');
          const heroPromptLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="prompt"]');
          const heroRoleCards = heroSection.querySelectorAll<HTMLElement>('[data-hero-role-card]');
          const heroRoleFloats = heroSection.querySelectorAll<HTMLElement>('[data-hero-role-float]');
          const heroLinksLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="links"]');
          const heroMetaLayer = heroSection.querySelector<HTMLElement>('[data-hero-layer="meta"]');
          const heroPulseDot = heroSection.querySelector<HTMLElement>('[data-hero-ambient="pulse"]');
          const heroFloatBadge = heroSection.querySelector<HTMLElement>('[data-hero-ambient="float"]');

          // Live staggered editorial wave & pulse while resting on Hero
          if (heroPulseDot) {
            gsap.to(heroPulseDot, {
              scale: 1.75,
              opacity: 0.38,
              duration: 1.2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          }
          if (heroFloatBadge) {
            gsap.to(heroFloatBadge, {
              y: -4,
              duration: 1.9,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          }
          if (heroRoleFloats.length) {
            gsap.to(heroRoleFloats, {
              y: -5,
              duration: 1.8,
              stagger: { each: 0.28, repeat: -1, yoyo: true },
              ease: 'sine.inOut',
            });
          }

          const heroScrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom 20%',
              scrub: isMobile ? 0.22 : 0.26,
              invalidateOnRefresh: true,
            },
          });

          if (heroVideo) {
            heroScrollTl.fromTo(
              heroVideo,
              { scale: 1, yPercent: 0 },
              { scale: 1.18, yPercent: isMobile ? 9 : 16, ease: 'none' },
              0
            );
          }

          if (heroEyebrowLayer) {
            heroScrollTl.fromTo(
              heroEyebrowLayer,
              { x: 0, y: 0, opacity: 1 },
              { x: isMobile ? -76 : -150, y: isMobile ? -10 : -18, opacity: 0, ease: 'none' },
              0
            );
          }

          if (heroRule) {
            heroScrollTl.fromTo(
              heroRule,
              { scaleX: 1 },
              { scaleX: 2.6, ease: 'none' },
              0
            );
          }

          if (heroHeadlineLayer) {
            heroScrollTl.fromTo(
              heroHeadlineLayer,
              { x: 0, y: 0, scale: 1, opacity: 1 },
              { x: isMobile ? -104 : -210, y: isMobile ? -16 : -28, scale: 0.94, opacity: 0, ease: 'none' },
              0
            );
          }

          if (heroLeadLayer) {
            heroScrollTl.fromTo(
              heroLeadLayer,
              { x: 0, y: 0, opacity: 1 },
              { x: isMobile ? -88 : -175, y: isMobile ? -12 : -20, opacity: 0, ease: 'none' },
              0
            );
          }

          if (heroActionsLayer) {
            heroScrollTl.fromTo(
              heroActionsLayer,
              { y: 0, opacity: 1 },
              { y: isMobile ? -18 : -36, opacity: 0.1, ease: 'none' },
              0
            );
          }

          if (heroPromptLayer) {
            heroScrollTl.fromTo(
              heroPromptLayer,
              { y: 0, x: 0 },
              { y: isMobile ? -18 : -44, x: isMobile ? -12 : -28, ease: 'none' },
              0
            );
          }

          if (heroRoleCards.length) {
            heroRoleCards.forEach((card, idx) => {
              const xShift = idx === 0 ? -36 : idx === 2 ? 36 : 0;
              const rotShift = idx === 0 ? -5 : idx === 2 ? 5 : 0;
              const yShift = isMobile ? -(18 + idx * 18) : -(30 + idx * 48);
              heroScrollTl.fromTo(
                card,
                { y: 0, x: 0, rotate: 0, scale: 1 },
                {
                  y: yShift,
                  x: isMobile ? xShift * 0.45 : xShift,
                  rotate: isMobile ? rotShift * 0.45 : rotShift,
                  scale: idx === 1 ? 0.85 : 0.9,
                  ease: 'none',
                },
                0
              );
            });
          }

          if (heroLinksLayer) {
            heroScrollTl.fromTo(
              heroLinksLayer,
              { y: 0, x: 0, opacity: 1 },
              { y: isMobile ? -18 : -42, x: isMobile ? -10 : -24, opacity: 0.05, ease: 'none' },
              0
            );
          }

          if (heroMetaLayer) {
            heroScrollTl.fromTo(
              heroMetaLayer,
              { y: 0, opacity: 1 },
              { y: isMobile ? -12 : -30, opacity: 0.05, ease: 'none' },
              0
            );
          }
        }

        if (heroMedia) {
          const heroImg = heroMedia.querySelector('img');
          heroTimeline.from(
            heroMedia,
            {
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: isMobile ? 0.8 : 1.18,
              ease: 'expo.out',
              clearProps: 'clipPath',
            },
            0.14
          );
          if (heroImg) {
            heroTimeline.from(
              heroImg,
              {
                scale: 1.15,
                duration: isMobile ? 0.95 : 1.42,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0.14
            );
          }

          if (!isMobile) {
            gsap.to(heroMedia, {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: heroMedia,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.35,
              },
            });
          }
        }

        if (heroMotif) {
          heroTimeline.from(
            heroMotif,
            {
              x: -24,
              y: 16,
              opacity: 0,
              duration: 0.9,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.36
          );
        }

        // Subtle desktop mouse-reactive architectural depth on hero visual stage
        if (!isMobile && heroVisualStage && heroMedia) {
          const moveMediaX = gsap.quickTo(heroMedia, 'x', { duration: 0.7, ease: 'power3.out' });
          const moveMediaY = gsap.quickTo(heroMedia, 'y', { duration: 0.7, ease: 'power3.out' });
          const moveMotifX = heroMotif
            ? gsap.quickTo(heroMotif, 'x', { duration: 0.85, ease: 'power3.out' })
            : null;
          const moveMotifY = heroMotif
            ? gsap.quickTo(heroMotif, 'y', { duration: 0.85, ease: 'power3.out' })
            : null;

          const onPointerMove = (e: PointerEvent) => {
            const rect = heroVisualStage.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            moveMediaX(relX * -10);
            moveMediaY(relY * -8);
            if (moveMotifX && moveMotifY) {
              moveMotifX(relX * 14);
              moveMotifY(relY * 10);
            }
          };

          const onPointerLeave = () => {
            moveMediaX(0);
            moveMediaY(0);
            if (moveMotifX && moveMotifY) {
              moveMotifX(0);
              moveMotifY(0);
            }
          };

          heroVisualStage.addEventListener('pointermove', onPointerMove);
          heroVisualStage.addEventListener('pointerleave', onPointerLeave);
          cleanupCallbacks.push(() => {
            heroVisualStage.removeEventListener('pointermove', onPointerMove);
            heroVisualStage.removeEventListener('pointerleave', onPointerLeave);
          });
        }

        // 2. Word-by-word masked section headlines
        gsap.utils.toArray<HTMLElement>('[data-animate="split-words"]', scope).forEach((el) => {
          const words = splitIntoWordMasks(el);
          if (!words.length) return;
          gsap.from(words, {
            yPercent: 112,
            rotate: isMobile ? 0 : 1.1,
            opacity: 0,
            duration: isMobile ? 0.44 : 0.62,
            stagger: isMobile ? 0.018 : 0.026,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: effEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });
        });

        // 3. Staggered editorial text blocks & content sections
        gsap.utils.toArray<HTMLElement>('[data-animate="reveal"]', scope).forEach((el) => {
          if (isMobileOrTablet && el.dataset.mobileStatic === 'true') {
            return;
          }
          const textChildren = el.querySelectorAll<HTMLElement>(
            ':scope > p, :scope > div > p, :scope > div > a, :scope > div > button, :scope > dl, :scope > ul > li'
          );
          const triggerCfg = {
            trigger: el,
            start,
            end: effEnd,
            fastScrollEnd: true,
            toggleActions: once ? 'play none none none' : 'restart none restart reverse',
            once,
          };
          if (textChildren.length > 1 && textChildren.length <= 8) {
            gsap.from(textChildren, {
              y: effY,
              opacity: 0,
              duration: effDuration,
              stagger: effStagger,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: triggerCfg,
            });
          } else {
            gsap.from(el, {
              y: effY,
              opacity: 0,
              duration: effDuration,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: triggerCfg,
            });
          }
        });

        // 4. Staggered directory rows, numbered essays & lists
        // On mobile, vertical rows enter individually from alternating right/left sides so no list sits static or pops in all at once;
        // multi-column mobile grids (data-mobile-stagger="grid") keep vertical staggered entrances.
        gsap.utils.toArray<HTMLElement>('[data-animate="stagger-group"]', scope).forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>('[data-animate="stagger-item"]');
          if (!items.length) return;

          if (isMobileOrTablet && group.dataset.mobileStagger === 'static') {
            return;
          }

          if (isMobile && group.dataset.mobileStagger !== 'grid') {
            items.forEach((item, idx) => {
              const fromRight = idx % 2 === 0;
              gsap.from(item, {
                x: fromRight ? 44 : -44,
                y: 8,
                opacity: 0,
                duration: 0.52,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: item,
                  start: 'top 87%',
                  end: effEnd,
                  fastScrollEnd: true,
                  toggleActions: once ? 'play none none none' : 'restart none restart reverse',
                  once,
                },
              });
            });
            return;
          }

          gsap.from(items, {
            y: effY,
            scale: isMobile ? 0.96 : 1,
            opacity: 0,
            duration: effDuration * 0.9,
            stagger: isMobile ? 0.08 : effStagger,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 90%',
              end: effEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });
        });

        // 4a. What to Expect rows — individual alternating right/left entrances on mobile, staggered columns on desktop
        if (isMobile) {
          gsap.utils.toArray<HTMLElement>('[data-animate="expect-item"]', scope).forEach((el, idx) => {
            const parsedIndex = Number(el.dataset.expectIndex);
            const orderIndex = Number.isFinite(parsedIndex) ? parsedIndex : idx;
            const fromRight = orderIndex % 2 === 0;
            gsap.from(el, {
              x: fromRight ? 56 : -56,
              opacity: 0,
              duration: 0.56,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                end: effEnd,
                fastScrollEnd: true,
                toggleActions: once ? 'play none none none' : 'restart none restart reverse',
                once,
              },
            });
          });
        } else {
          gsap.utils.toArray<HTMLElement>('[data-animate="expect-list"]', scope).forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>('[data-animate="expect-item"]');
            if (!items.length) return;
            gsap.from(items, {
              y: effY,
              opacity: 0,
              duration: effDuration * 0.9,
              stagger: effStagger,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: group,
                start: 'top 90%',
                end: effEnd,
                fastScrollEnd: true,
                toggleActions: once ? 'play none none none' : 'restart none restart reverse',
                once,
              },
            });
          });
        }

        // 4b. Staggered lateral glides (individual alternating right/left triggers on mobile)
        gsap.utils
          .toArray<HTMLElement>('[data-animate="stagger-x-group"]', scope)
          .forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>('[data-animate="stagger-x-item"]');
            if (!items.length) return;

            if (isMobile) {
              items.forEach((item, idx) => {
                const fromRight = idx % 2 === 0;
                gsap.from(item, {
                  x: fromRight ? 44 : -44,
                  opacity: 0,
                  duration: 0.52,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                  scrollTrigger: {
                    trigger: item,
                    start: 'top 87%',
                    end: effEnd,
                    fastScrollEnd: true,
                    toggleActions: once ? 'play none none none' : 'restart none restart reverse',
                    once,
                  },
                });
              });
              return;
            }

            gsap.from(items, {
              x: 32,
              opacity: 0,
              duration: effDuration * 0.9,
              stagger: effStagger,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: group,
                start: 'top 90%',
                end: effEnd,
                fastScrollEnd: true,
                toggleActions: once ? 'play none none none' : 'restart none restart reverse',
                once,
              },
            });
          });

        // 4c. Closing CTA left-to-right staggered slide-in on scroll
        gsap.utils
          .toArray<HTMLElement>('[data-animate="closing-left"]', scope)
          .forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>('[data-closing-item]');
            if (!items.length) return;
            gsap.from(items, {
              x: isMobile ? -44 : -92,
              opacity: 0,
              duration: isMobile ? 0.56 : 0.78,
              stagger: isMobile ? 0.07 : 0.095,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: group,
                start: 'top 90%',
                end: 'bottom 4%',
                fastScrollEnd: true,
                toggleActions: once ? 'play none none none' : 'restart none restart reverse',
                once,
              },
            });
          });

        // 5. Editorial curtain clip-path wipes (up, right-to-left, left-to-right)
        gsap.utils.toArray<HTMLElement>('[data-animate="image-clip"]', scope).forEach((el) => {
          const img = el.querySelector('img');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: effClipEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });

          tl.from(el, {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: isMobile ? 0.55 : 0.72,
            ease: 'expo.out',
            clearProps: 'clipPath',
          });

          if (img) {
            tl.from(
              img,
              {
                scale: 1.12,
                duration: isMobile ? 0.62 : 0.85,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0
            );
          }
        });

        gsap.utils.toArray<HTMLElement>('[data-animate="image-clip-rtl"]', scope).forEach((el) => {
          const img = el.querySelector('img');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: effClipEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });

          tl.from(el, {
            clipPath: 'inset(0% 0% 0% 100%)',
            x: isMobile ? 14 : 28,
            duration: isMobile ? 0.55 : 0.76,
            ease: 'expo.out',
            clearProps: 'clipPath,transform',
          });

          if (img) {
            tl.from(
              img,
              {
                scale: 1.12,
                xPercent: 4,
                duration: isMobile ? 0.64 : 0.88,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0
            );
          }
        });

        gsap.utils.toArray<HTMLElement>('[data-animate="image-clip-ltr"]', scope).forEach((el) => {
          const img = el.querySelector('img');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: effClipEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });

          tl.from(el, {
            clipPath: 'inset(0% 100% 0% 0%)',
            x: isMobile ? -14 : -24,
            duration: isMobile ? 0.55 : 0.76,
            ease: 'expo.out',
            clearProps: 'clipPath,transform',
          });

          if (img) {
            tl.from(
              img,
              {
                scale: 1.12,
                xPercent: -4,
                duration: isMobile ? 0.64 : 0.88,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0
            );
          }
        });

        // 5b. Signature Full-Span Right-to-Left Picture Sweep (scroll-scrubbed across container)
        gsap.utils.toArray<HTMLElement>('[data-animate="rtl-sweep-track"]', scope).forEach((track) => {
          const mover = track.querySelector<HTMLElement>('[data-animate="rtl-sweep-mover"]');
          if (!mover) return;

          const innerImg = mover.querySelector<HTMLElement>('img');
          const sweepLine = track.querySelector<HTMLElement>('[data-animate="rtl-sweep-line"]');
          const sectionWrapper =
            track.closest<HTMLElement>('[data-animate="rtl-sweep-section"]') || track;

          const getMaxRightX = () => Math.max(0, track.clientWidth - mover.offsetWidth);

          const sweepTl = gsap.timeline({
            scrollTrigger: {
              trigger: isMobile ? track : sectionWrapper,
              start: isMobile ? 'top 82%' : 'top 32%',
              end: isMobile ? 'bottom 25%' : 'bottom 92%',
              scrub: isMobile ? 0.28 : 0.4,
              invalidateOnRefresh: true,
            },
          });

          // Brief hold at right edge on desktop before sweeping cleanly all the way to left edge
          if (!isMobile) {
            sweepTl.fromTo(
              mover,
              { x: getMaxRightX },
              { x: getMaxRightX, duration: 0.08, ease: 'none' }
            );
            sweepTl.to(mover, {
              x: 0,
              duration: 0.84,
              ease: 'power1.inOut',
            });
            sweepTl.to(mover, {
              x: 0,
              duration: 0.08,
              ease: 'none',
            });
          } else {
            sweepTl.fromTo(
              mover,
              { x: getMaxRightX },
              {
                x: 0,
                duration: 1,
                ease: 'power1.inOut',
              }
            );
          }

          if (innerImg) {
            sweepTl.fromTo(
              innerImg,
              { scale: 1.09, xPercent: 3.5 },
              {
                scale: 1.04,
                xPercent: -3.5,
                duration: 1,
                ease: 'none',
              },
              0
            );
          }

          if (sweepLine) {
            sweepTl.fromTo(
              sweepLine,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1,
                ease: 'none',
              },
              0
            );
          }
        });

        // 5c. Subtle lateral right-to-left scrub drift on editorial imagery
        if (!isMobile) {
          gsap.utils.toArray<HTMLElement>('[data-animate="drift-rtl"]', scope).forEach((el) => {
            gsap.fromTo(
              el,
              { x: 34 },
              {
                x: -18,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.35,
                },
              }
            );
          });
        }

        // 6. Champagne gold hairline rule draws
        gsap.utils.toArray<HTMLElement>('[data-animate="rule"]', scope).forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.62,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: effEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });
        });

        // 7. Animated numeric counters (1,000+, $800M+, $20.0 Million, etc.)
        gsap.utils.toArray<HTMLElement>('[data-animate="counter"]', scope).forEach((el) => {
          const finalText = el.dataset.finalText || el.textContent || '';
          const match = finalText.match(/^([^\d]*)([\d,.]+)(.*)$/);
          if (!match) return;

          const [, prefix, numStr, suffix] = match;
          const targetVal = parseFloat(numStr.replace(/,/g, ''));
          if (Number.isNaN(targetVal)) return;

          const decimals = numStr.includes('.') ? (numStr.split('.')[1]?.length ?? 0) : 0;
          const usesCommas = numStr.includes(',');
          const counterState = { value: 0 };

          gsap.from(el, {
            y: isMobile ? 12 : 20,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: effEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });

          gsap.fromTo(
            counterState,
            { value: 0 },
            {
              value: targetVal,
              duration: isMobile ? 0.85 : 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: effEnd,
                fastScrollEnd: true,
                toggleActions: once ? 'play none none none' : 'restart none restart reset',
                once,
              },
              onUpdate: () => {
                const formatted = decimals
                  ? counterState.value.toFixed(decimals)
                  : usesCommas
                  ? Math.round(counterState.value).toLocaleString('en-US')
                  : String(Math.round(counterState.value));
                el.textContent = `${prefix}${formatted}${suffix}`;
              },
              onComplete: () => {
                el.textContent = finalText;
              },
            }
          );
        });

        // 8. Monumental non-numeric stats
        gsap.utils.toArray<HTMLElement>('[data-animate="stat"]', scope).forEach((el) => {
          gsap.from(el, {
            y: effY,
            opacity: 0,
            duration: effDuration,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: effEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });
        });

        // 9. Continuous 2D floating motion + gentle rotation on 2D geometric motifs
        gsap.utils.toArray<HTMLElement>('[data-animate="float"]', scope).forEach((el) => {
          gsap.to(el, {
            y: isMobile ? -6 : -9,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
          const svg = el.querySelector('svg');
          if (svg) {
            gsap.to(svg, {
              rotation: isMobile ? 10 : 12,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
              },
            });
          }
        });

        // 10. Scrubbed 2D scroll parallax on imagery & asymmetric frames
        gsap.utils.toArray<HTMLElement>('[data-animate="parallax"]', scope).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: isMobile ? -3 : -5 },
            {
              yPercent: isMobile ? 3 : 5,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: isMobile ? 0.3 : 0.35,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-animate="parallax-img"]', scope).forEach((el) => {
          const shift = isMobile ? 4.5 : 7;
          const imgScale = isMobile ? 1.08 : 1.1;
          gsap.fromTo(
            el,
            { yPercent: -shift, scale: imgScale },
            {
              yPercent: shift,
              scale: imgScale,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: isMobile ? 0.3 : 0.35,
              },
            }
          );
        });

        // 11. Engraved Editorial Seal — Continuous gentle rotation + scroll-linked compass boost
        gsap.utils.toArray<HTMLElement>('[data-animate="seal-spin"]', scope).forEach((el) => {
          gsap.to(el, {
            rotation: 360,
            duration: 28,
            repeat: -1,
            ease: 'none',
          });
          const innerRing = el.querySelector<SVGGElement>('[data-seal-ring]');
          if (innerRing && !isMobile) {
            gsap.to(innerRing, {
              rotation: -120,
              transformOrigin: '50% 50%',
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            });
          }
        });

        // 12. Differential Floating Secondary Image Plates (multi-speed layered depth)
        gsap.utils.toArray<HTMLElement>('[data-animate="float-plate"]', scope).forEach((el) => {
          const dir = el.dataset.floatDir === 'ltr' ? -1 : 1;
          const yMove = isMobile ? 14 : 20;
          const xMove = isMobile ? 8 * dir : 10 * dir;

          gsap.fromTo(
            el,
            { y: yMove, x: xMove },
            {
              y: -yMove,
              x: -xMove * 0.4,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.35,
              },
            }
          );
        });

        // 13. Diagonal Editorial Entrances (left-up or right-up depending on data-diag-dir)
        gsap.utils.toArray<HTMLElement>('[data-animate="diagonal-in"]', scope).forEach((el) => {
          const fromLeft = el.dataset.diagDir === 'ltr';
          gsap.from(el, {
            x: (fromLeft ? -1 : 1) * (isMobile ? 28 : 34),
            y: isMobile ? 16 : 22,
            scale: 0.96,
            opacity: 0,
            duration: isMobile ? 0.54 : 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: effEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });
        });

        // 14. Subtle Panoramic Scroll Pan on Full-Bleed Atmospheric Backdrops
        gsap.utils.toArray<HTMLElement>('[data-animate="bg-pan"]', scope).forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.08, xPercent: -2.2 },
            {
              scale: 1.15,
              xPercent: 2.2,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
              },
            }
          );
        });

        // 15. Alternating Lateral Cascade Rows (Stepped Results / Entries)
        gsap.utils.toArray<HTMLElement>('[data-animate="stepped-slide"]', scope).forEach((el, idx) => {
          const fromRight = idx % 2 === 1;
          gsap.from(el, {
            x: (fromRight ? 1 : -1) * (isMobile ? 48 : 28),
            opacity: 0,
            duration: effDuration * 0.96,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: isMobile ? 'top 87%' : 'top 92%',
              end: effEnd,
              fastScrollEnd: true,
              toggleActions: once ? 'play none none none' : 'restart none restart reverse',
              once,
            },
          });
        });

        // 16. Seamless Editorial Marquee with Subtle Scroll-Velocity Boost
        gsap.utils.toArray<HTMLElement>('[data-animate="marquee-track"]', scope).forEach((track) => {
          const tween = gsap.to(track, {
            xPercent: -50,
            duration: isMobile ? 26 : 36,
            repeat: -1,
            ease: 'none',
          });

          if (!isMobile) {
            let settleTween: gsap.core.Tween | null = null;
            ScrollTrigger.create({
              trigger: track,
              start: 'top bottom',
              end: 'bottom top',
              onUpdate: (self) => {
                const velocityBoost = Math.min(2.6, 1 + Math.abs(self.getVelocity()) / 1200);
                tween.timeScale(velocityBoost);
                settleTween?.kill();
                settleTween = gsap.to(tween, {
                  timeScale: 1,
                  duration: 0.55,
                  ease: 'power2.out',
                });
              },
            });
          }
        });

        // 17. Counter-Moving Geographic Axis Labels (New Jersey <-> New York)
        gsap.utils.toArray<HTMLElement>('[data-animate="geo-counter-left"]', scope).forEach((el) => {
          gsap.fromTo(
            el,
            { x: 0 },
            {
              x: isMobile ? 26 : 40,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('[data-animate="rtl-sweep-section"]') || el,
                start: 'top 80%',
                end: 'bottom 30%',
                scrub: 0.35,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-animate="geo-counter-right"]', scope).forEach((el) => {
          gsap.fromTo(
            el,
            { x: 0 },
            {
              x: isMobile ? -26 : -40,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('[data-animate="rtl-sweep-section"]') || el,
                start: 'top 80%',
                end: 'bottom 30%',
                scrub: 0.35,
              },
            }
          );
        });

        // 18. Scroll-synchronized multi-plate image wipe ([data-animate="scroll-seq"])
        gsap.utils.toArray<HTMLElement>('[data-animate="scroll-seq"]', scope).forEach((seq) => {
          const layers = Array.from(seq.querySelectorAll<HTMLElement>('[data-seq-layer]'));
          const imgs = Array.from(seq.querySelectorAll<HTMLElement>('[data-seq-img]'));
          const labels = Array.from(seq.querySelectorAll<HTMLElement>('[data-seq-label]'));
          const progressBar = seq.querySelector<HTMLElement>('[data-seq-progress]');
          if (layers.length < 2) return;

          const triggerEl =
            (!isMobile &&
              (seq.closest<HTMLElement>('[data-seq-section]') || seq.closest('section'))) ||
            seq;

          const seqTl = gsap.timeline({
            scrollTrigger: {
              trigger: triggerEl,
              start: isMobile ? 'top 78%' : 'top 52%',
              end: isMobile ? 'bottom 22%' : 'bottom 46%',
              scrub: isMobile ? 0.3 : 0.4,
              invalidateOnRefresh: true,
            },
          });

          if (imgs[0]) {
            seqTl.fromTo(
              imgs[0],
              { scale: 1.07 },
              { scale: 1.0, duration: 0.35, ease: 'none' },
              0
            );
          }

          if (progressBar) {
            seqTl.fromTo(
              progressBar,
              { scaleX: 0 },
              { scaleX: 1, duration: 1, ease: 'none' },
              0
            );
          }

          const stepCount = layers.length - 1;
          const spanPerStep = 0.72 / stepCount;

          for (let i = 1; i < layers.length; i++) {
            const stepStart = 0.16 + (i - 1) * spanPerStep;
            const wipeDur = spanPerStep * 0.65;

            seqTl.fromTo(
              layers[i],
              { clipPath: 'inset(0% 0% 0% 100%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: wipeDur,
                ease: 'power2.inOut',
              },
              stepStart
            );

            if (imgs[i]) {
              seqTl.fromTo(
                imgs[i],
                { scale: 1.09, xPercent: 3 },
                {
                  scale: 1.01,
                  xPercent: 0,
                  duration: wipeDur + 0.14,
                  ease: 'power2.out',
                },
                stepStart
              );
            }

            const prevLabel = labels[i - 1];
            const nextLabel = labels[i];
            if (prevLabel && nextLabel) {
              seqTl.to(
                prevLabel,
                { opacity: 0, duration: wipeDur * 0.4, ease: 'none' },
                stepStart + wipeDur * 0.15
              );
              seqTl.fromTo(
                nextLabel,
                { opacity: 0 },
                { opacity: 1, duration: wipeDur * 0.45, ease: 'none' },
                stepStart + wipeDur * 0.3
              );
            }
          }
        });
      },
      scope
    );

    // Debounced ScrollTrigger sync only when document height genuinely shifts (> 4px)
    let lastObservedHeight = scope.offsetHeight;
    let resizeDebounceTimer: number | undefined;
    let isSyncing = false;
    let disposed = false;

    const scheduleRefresh = () => {
      if (disposed) return;
      window.clearTimeout(resizeDebounceTimer);
      resizeDebounceTimer = window.setTimeout(() => {
        if (!disposed && !isSyncing) {
          isSyncing = true;
          try {
            ScrollTrigger.refresh();
            lastObservedHeight = scope.offsetHeight;
          } finally {
            isSyncing = false;
          }
        }
      }, 220);
    };

    const resizeObserver = new ResizeObserver(() => {
      const nextHeight = scope.offsetHeight;
      if (Math.abs(nextHeight - lastObservedHeight) > 4) {
        lastObservedHeight = nextHeight;
        scheduleRefresh();
      }
    });
    resizeObserver.observe(scope);

    const handleLoad = () => scheduleRefresh();
    window.addEventListener('load', handleLoad);

    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        if (!disposed) {
          scheduleRefresh();
        }
      });
    }

    const refreshTimer = window.setTimeout(() => {
      if (!disposed) {
        ScrollTrigger.refresh();
      }
    }, 250);

    return () => {
      disposed = true;
      window.clearTimeout(refreshTimer);
      window.clearTimeout(resizeDebounceTimer);
      window.removeEventListener('load', handleLoad);
      resizeObserver.disconnect();
      cleanupCallbacks.forEach((fn) => fn());
      mm.revert();
    };
  }, [scopeRef, routeKey, stagger, duration, yOffset, start, once]);
}
