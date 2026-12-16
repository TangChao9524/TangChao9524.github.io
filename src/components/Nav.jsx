import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { categories } from '../data/projects'
import { navItems, profile } from '../data/site'
import { useCopy } from '../context/ToastContext'
import { ArrowUpRight, Close, Copy, Menu } from './Icons'

const HOME_SECTIONS = ['contact']

export default function Nav() {
  const location = useLocation()
  const copy = useCopy()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [section, setSection] = useState('')

  const isHome = location.pathname === '/'
  const isWork = location.pathname.startsWith('/work')
  const isAbout = location.pathname === '/about'
  const solid = !isHome || scrolled
  const activeId = isAbout ? 'about' : isWork ? 'work' : isHome ? section || 'home' : ''

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const nextScrolled = y > 24
      setScrolled((previous) => (previous === nextScrolled ? previous : nextScrolled))

      if (!isHome) {
        setSection((previous) => (previous === '' ? previous : ''))
        return
      }

      const marker = y + window.innerHeight * 0.42
      let current = ''
      HOME_SECTIONS.forEach((id) => {
        const element = document.getElementById(id)
        if (element && element.offsetTop <= marker) current = id
      })
      setSection((previous) => (previous === current ? previous : current))
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [isHome])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-nav${solid ? ' is-scrolled' : ''}${isHome ? '' : ' is-solid'}`}>
        <div className="site-nav__inner container">
          <a
            className="brand"
            href="https://www.zcool.com.cn/u/ZOTg3NzU5NDA="
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            aria-label="TANG唐潮 站酷个人主页"
          >
            <span className="brand__dot" aria-hidden="true" />
            <span className="brand__word">TANG唐潮</span>
            <span className="brand__external" aria-hidden="true">
              <ArrowUpRight size={12} />
            </span>
          </a>

          <nav className="site-nav__links" aria-label="主导航">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className={activeId === item.id ? 'is-active' : ''}
                aria-current={activeId === item.id ? 'page' : undefined}
                onClick={close}
              >
                <span>{item.label}</span>
                <sup>{item.index}</sup>
              </Link>
            ))}
          </nav>

          <div className="site-nav__right">
            <Link className="btn btn--nav-accent" to="/#contact" onClick={close}>
              联系我
              <ArrowUpRight size={15} />
            </Link>
            <button
              className="site-nav__toggle"
              type="button"
              aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <Close size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <div className="mobile-menu__inner container">
          <div className="mobile-menu__top">
            <span className="eyebrow">MENU / 2026</span>
            <span className="eyebrow">GUANGZHOU, CN</span>
          </div>

          <nav className="mobile-menu__nav" aria-label="移动端导航">
            {navItems.map((item) => (
              <Link key={item.id} to={item.to} onClick={close}>
                <span>{item.label}</span>
                <small>{item.index}</small>
              </Link>
            ))}
          </nav>

          <div className="mobile-menu__categories">
            <span className="eyebrow">作品分类 / CATEGORIES</span>
            <div>
              {categories.map((category) => (
                <Link key={category.slug} to={`/work/${category.slug}`} onClick={close}>
                  <span>{category.name}</span>
                  <small>{category.en}</small>
                </Link>
              ))}
            </div>
          </div>

          <div className="mobile-menu__foot">
            <button
              type="button"
              className="mobile-menu__wechat"
              onClick={() => copy(profile.wechat, '微信号')}
            >
              微信 {profile.wechat}
              <Copy size={14} />
            </button>
            <a href={`tel:${profile.phone}`}>
              {profile.phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}
            </a>
            <a className="mobile-menu__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <span>{profile.location}</span>
          </div>
        </div>
      </div>
    </>
  )
}
