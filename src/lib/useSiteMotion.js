import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function titleIn(element, vars = {}) {
  return gsap.from(element, {
    clipPath: 'inset(0 0 100% 0)',
    yPercent: 55,
    scaleX: 0.9,
    scaleY: 1.06,
    opacity: 0,
    duration: 1.45,
    ease: 'expo.out',
    transformOrigin: 'center bottom',
    ...vars,
  })
}

export default function useSiteMotion(pathname) {
  useLayoutEffect(() => {
    const root = document.querySelector('.site-main')
    if (!root) return undefined
    if (window.matchMedia(REDUCED_MOTION).matches) return undefined

    const ctx = gsap.context(() => {
      const navInner = document.querySelector('.site-nav__inner')
      if (navInner) {
        gsap.from(navInner, {
          y: -18,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
        })
      }

      const isHome = pathname === '/'

      if (isHome) {
        const hero = root.querySelector('.hero')
        if (hero) {
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

          tl.from(
            '.hero__identity-name',
            {
              clipPath: 'inset(0 0 100% 0)',
              yPercent: 120,
              scaleX: 0.84,
              scaleY: 1.1,
              duration: 1.6,
              transformOrigin: 'center bottom',
            },
            0.12,
          )
            .from('.hero__identity-roles', { y: 14, opacity: 0, duration: 1.05 }, 0.68)
            .from(
              '.hero__display-line',
              {
                clipPath: 'inset(0 0 100% 0)',
                yPercent: 115,
                scaleX: 0.86,
                scaleY: 1.08,
                duration: 1.4,
                stagger: 0.13,
                transformOrigin: 'center bottom',
              },
              0.4,
            )
            .from('.hero__stats', { y: 46, duration: 1.15 }, 0.95)
            .from('.hero__intro-aside', { x: 56, duration: 1.25 }, 0.62)
            .from('.hero__badge', { opacity: 0, duration: 1.2 }, 1.1)
            .from('.hero__carousel', { opacity: 0, y: 42, duration: 1.25 }, 0.95)
        }
      } else {
        const title = root.querySelector(
          '.page-head__title, .about-hero__title, .project-head__title',
        )

        if (title) {
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.08 })

          tl.from(
            title,
            {
              clipPath: 'inset(0 0 100% 0)',
              yPercent: 55,
              scaleX: 0.9,
              scaleY: 1.06,
              opacity: 0,
              duration: 1.5,
              transformOrigin: 'center bottom',
            },
            0,
          )

          const headBits = root.querySelectorAll(
            '.page-head__chrome .chrome-eyebrow, .page-head__sub, .page-head__intro, .page-head__meta-line, .about-hero__meta, .about-hero__intro, .about-hero__actions, .about-hero__note, .project-head .breadcrumb, .project-head__chrome .chrome-eyebrow, .project-head__cn, .project-head__metaline, .project-head__summary, .project-facts--chrome > div',
          )

          if (headBits.length) {
            tl.from(headBits, { y: 26, opacity: 0, duration: 1.05, stagger: 0.06 }, 0.45)
          }

          const ornaments = root.querySelectorAll('.about-ornament')
          if (ornaments.length) {
            tl.from(ornaments, { opacity: 0, duration: 1.2, stagger: 0.12 }, 0.6)
          }
        }
      }

      // major scroll titles
      const sectionTitles = root.querySelectorAll(
        '.home-about__title, .work__title, .contact__title, .about-section__title, .category-block__head h2, .category-next__title',
      )

      sectionTitles.forEach((element) => {
        titleIn(element, {
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        })
      })

      // follow-up copy after the title
      const homeAbout = root.querySelector('.home-about')
      if (homeAbout) {
        const items = homeAbout.querySelectorAll(
          '.home-about__lead, .home-about__text, .home-about__facts, .home-about__actions',
        )
        if (items.length) {
          gsap.from(items, {
            y: 30,
            opacity: 0,
            duration: 1.05,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: homeAbout, start: 'top 80%', once: true },
          })
        }
      }

      const workIntro = root.querySelector('.work__intro')
      if (workIntro) {
        gsap.from(workIntro, {
          y: 24,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.querySelector('.work__head'),
            start: 'top 80%',
            once: true,
          },
        })
      }

      const contact = root.querySelector('.contact')
      if (contact) {
        const items = contact.querySelectorAll(
          '.contact__lead, .contact__statusbar, .contact__profile, .contact__panel',
        )
        if (items.length) {
          gsap.from(items, {
            y: 40,
            opacity: 0,
            duration: 1.1,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: contact, start: 'top 80%', once: true },
          })
        }
      }

      // staggered card groups
      const cards = gsap.utils.toArray(
        root.querySelectorAll(
          '.category-card-frame, .project-grid .project-card, .about-service, .about-exp',
        ),
      )

      if (cards.length) {
        gsap.set(cards, { opacity: 0, y: 64 })
        ScrollTrigger.batch(cards, {
          start: 'top 76%',
          once: true,
          interval: 0.08,
          batchMax: 4,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1.05,
              stagger: 0.09,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'transform',
            }),
        })
      }

      // image curtains
      const media = gsap.utils.toArray(
        root.querySelectorAll(
          '.category-card__media, .project-card__media, .project-cover, .story-image, .story-duo figure, .contact__qr-feature-media',
        ),
      )

      media.forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.25,
            ease: 'expo.out',
            scrollTrigger: { trigger: element, start: 'top 74%', once: true },
          },
        )
      })

      // restrained parallax on detail imagery only; skip it on small screens
      if (window.matchMedia('(min-width: 1024px)').matches) {
        gsap.utils
          .toArray(root.querySelectorAll('.project-cover img, .story-image img, .story-duo img'))
          .forEach((img) => {
            gsap.to(img, {
              yPercent: -4,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            })
          })
      }

      // small portrait entrance
      const contactAvatar = root.querySelector('.contact__profile-avatar')
      if (contactAvatar && contact) {
        gsap.from(contactAvatar, {
          scale: 0.8,
          opacity: 0,
          duration: 0.9,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: { trigger: contact, start: 'top 80%', once: true },
        })
      }

      // page-level story copy settles after images begin
      const storyCopy = root.querySelectorAll('.story-text, .project-results')
      if (storyCopy.length) {
        gsap.from(storyCopy, {
          y: 34,
          opacity: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: storyCopy[0], start: 'top 72%', once: true },
        })
      }
    }, root)

    const onLoad = () => ScrollTrigger.refresh()
    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
    window.addEventListener('load', onLoad, { once: true })

    return () => {
      cancelAnimationFrame(refreshFrame)
      window.removeEventListener('load', onLoad)
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [pathname])
}
