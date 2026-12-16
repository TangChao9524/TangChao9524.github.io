import { Link } from 'react-router-dom'
import { profile } from '../data/site'
import { useCopy } from '../context/ToastContext'
import { Copy } from './Icons'

export default function SiteFooter() {
  const copy = useCopy()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__cta">
          <div>
            <span className="eyebrow">NEXT / 联系</span>
            <h2>有项目想聊聊？</h2>
          </div>
          <div className="site-footer__primary">
            <button
              type="button"
              className="site-footer__wechat"
              onClick={() => copy(profile.wechat, '微信号')}
            >
              <span>
                <small>WECHAT / 微信优先</small>
                微信 {profile.wechat}
              </span>
              <i aria-hidden="true">
                <Copy size={24} />
              </i>
            </button>
            <a
              className="site-footer__phone"
              href={`tel:${profile.phone}`}
            >
              <span>191 2009 2209</span>
              <small>备用电话 / PHONE</small>
            </a>
          </div>
        </div>

        <div className="site-footer__base">
          <span>
            © 2026 {profile.name} / {profile.social}
          </span>
          <span>TANG CHAO — VISUAL DESIGNER</span>
          <div className="site-footer__contact">
            <button type="button" onClick={() => copy(profile.wechat, '微信号')}>
              微信 {profile.wechat}
              <Copy size={12} />
            </button>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            <a className="site-footer__email-small" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <nav aria-label="页脚导航">
            <Link to="/">首页</Link>
            <Link to="/work">作品</Link>
            <Link to="/about">关于</Link>
            <Link to="/#contact">联系</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
