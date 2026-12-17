import { useEffect, useState } from 'react'
import { profile } from '../data/site'
import { asset } from '../lib/asset'
import { useCopy } from '../context/ToastContext'
import { Copy } from './Icons'
import WarpTitle from './WarpTitle'

function LocalTime() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    const update = () => setTime(formatter.format(new Date()))
    update()
    const id = window.setInterval(update, 1000)
    return () => window.clearInterval(id)
  }, [])

  return <span className="local-time">GZ {time}</span>
}

export default function Contact() {
  const copy = useCopy()

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__head" data-reveal>
          <p className="chrome-eyebrow">
            <span>04</span>
            CONTACT / 联系
          </p>
          <h2 className="chrome-title contact__title warp-title-host" aria-label="CONTACT">
            <WarpTitle text="CONTACT" />
          </h2>
          <p className="contact__lead">有项目 / 有岗位 / 或只是想聊聊</p>
          <div className="contact__statusbar">
            <span className="availability">
              <i aria-hidden="true" />
              {profile.status}
            </span>
            <span className="contact__status-sep" aria-hidden="true" />
            <LocalTime />
          </div>
        </div>

        <div className="contact__stage">
          <aside className="contact__profile" data-reveal>
            <div className="contact__profile-id">
              <img
                className="contact__profile-avatar"
                src={asset('assets/img/contact-portrait.webp?v=20261216')}
                alt="郑俊潮肖像"
                loading="lazy"
              />
              <div className="contact__profile-name">
                <strong>郑俊潮</strong>
                <span>TANG CHAO</span>
                <small>资深视觉设计 / 品牌设计师</small>
              </div>
            </div>

            <div className="contact__qr-feature">
              <div className="contact__qr-head">
                <span>WECHAT / 扫码加我</span>
                <span>SCAN</span>
              </div>
              <div className="contact__qr-feature-media">
                <img src={asset('assets/img/wechat-qr.webp')} alt="微信二维码" loading="lazy" />
              </div>
              <button type="button" onClick={() => copy(profile.wechat, '微信号')}>
                微信号 {profile.wechat}
                <Copy size={12} />
              </button>
              <p>微信扫码，直接聊项目、岗位或合作。</p>
            </div>
          </aside>

          <div className="contact__panel" data-reveal style={{ '--delay': '90ms' }}>
            <div className="contact__primary">
              <span className="contact__primary-label">WECHAT / 微信优先</span>
              <button
                type="button"
                className="contact__wechat-big"
                onClick={() => copy(profile.wechat, '微信号')}
              >
                {profile.wechat}
                <Copy size={18} />
              </button>
              <p>扫码或复制微信号，通常 24 小时内回复。</p>
            </div>

            <a className="contact__phone-link" href={`tel:${profile.phone}`}>
              <span>PHONE / 备用电话</span>
              <strong>{profile.phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}</strong>
            </a>

            <a className="contact__email-link" href={`mailto:${profile.email}`}>
              <span>EMAIL / 邮件（较少查看）</span>
              <em>{profile.email}</em>
            </a>

            <div className="contact__methods">
              <div className="contact__method">
                <span>LOCATION</span>
                <p>{profile.location}</p>
              </div>
              <div className="contact__method">
                <span>EXPERIENCE</span>
                <p>可联系获取详细工作经历</p>
              </div>
            </div>

            <div className="contact__panel-foot">
              <span>PREFERRED CONTACT / 优先微信</span>
              <p>扫码或复制微信号，通常 24 小时内回复。</p>
            </div>
          </div>
        </div>

        <footer className="footer">
          <div className="footer__row">
            <span>© 2026 郑俊潮 / Tang唐潮</span>
            <span>PORTFOLIO 2026</span>
            <span>GUANGZHOU / CN</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
          <div className="footer__note">
            <span>本站作品版权归郑俊潮所有，未经授权请勿转载。</span>
            <span>DESIGNED IN GUANGZHOU / 2026</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
