import { Link } from 'react-router-dom'
import { ChromeMoon, SparkBox } from './AboutOrnaments'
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
      <div className="home-about__object home-about__object--box" aria-hidden="true">
        <SparkBox />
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
          7 年跨境电商与品牌视觉经验，从品牌 VIS、包装系统到电商视觉全案。
          <br />
          服务小米、得物、盒马、饿了么等品牌，也参与广州公交集团等政企项目。
        </p>

        <div className="home-about__facts" data-reveal style={{ '--delay': '170ms' }}>
          <span>视觉设计主管</span>
          <span>品牌设计师</span>
          <span>AI 设计师</span>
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
