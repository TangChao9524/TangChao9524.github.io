import { Link } from 'react-router-dom'
import { ChromeMoon } from './AboutOrnaments'
import { ArrowUpRight } from './Icons'
import WarpTitle from './WarpTitle'
import { profile, strengths } from '../data/site'

export default function HomeAbout() {
  return (
    <section className="home-about" id="about">
      <div className="home-about__ambient" aria-hidden="true" />
      <div className="home-about__object home-about__object--moon" aria-hidden="true">
        <ChromeMoon />
      </div>

      <div className="container home-about__inner">
        <p className="chrome-eyebrow" data-reveal>
          <span>02</span>
          ABOUT / 关于我
        </p>

        <h2 className="chrome-title home-about__title warp-title-host" data-reveal aria-label="ABOUT ME">
          <WarpTitle text="ABOUT ME" />
        </h2>

        <p className="home-about__lead" data-reveal style={{ '--delay': '70ms' }}>
          {profile.statement[0]}
          <br />
          {profile.statement[1]}
        </p>

        <p className="home-about__text" data-reveal style={{ '--delay': '120ms' }}>
          多年消费品品牌与产品视觉经验；从品牌策略、产品品牌化到 CMF 与内容转化。
          <br />
          支持 SUNPIE × SPOWER、PROBASTO、SFUN、THE ONE 等品牌升级与孵化。
        </p>

        <div className="home-about__facts" data-reveal style={{ '--delay': '170ms' }}>
          {profile.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
          <span>{profile.location}</span>
        </div>

        <div className="home-about__services">
          <div className="about-section__head" data-reveal>
            <span className="about-section__eyebrow">CAPABILITIES / 个人能力</span>
            <h3 className="about-section__title warp-title-host" aria-label="SERVICES">
              <WarpTitle text="SERVICES" />
            </h3>
            <p className="about-section__note">个人能力 / 从策略、识别到落地</p>
          </div>

          <div className="about-service-list">
            {strengths.map((item, index) => (
              <article
                className="about-service"
                key={item.title}
                data-reveal
                style={{ '--delay': `${index * 70}ms` }}
              >
                <span className="about-service__no">{item.index}</span>
                <div className="about-service__body">
                  <span className="about-service__en">{item.en}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <span className="about-service__metric">{item.metric}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="home-about__actions" data-reveal style={{ '--delay': '220ms' }}>
          <Link className="about-cta" to="/about">
            更多资料
            <ArrowUpRight size={16} />
          </Link>
          <Link className="home-about__contact" to="/#contact">
            联系我
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
