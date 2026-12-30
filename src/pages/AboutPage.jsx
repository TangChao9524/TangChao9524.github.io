import { Link } from 'react-router-dom'
import SiteFooter from '../components/SiteFooter'
import PageSwitch from '../components/PageSwitch'
import GlowPanel from '../components/GlowPanel'
import WarpTitle from '../components/WarpTitle'
import { ChromeMoon } from '../components/AboutOrnaments'
import { ArrowUpRight } from '../components/Icons'
import { profile, stats, strengths, tools } from '../data/site'
import usePageTitle from '../lib/usePageTitle'

export default function AboutPage() {
  usePageTitle('关于我 / ABOUT ME')

  return (
    <>
      <section className="about-page">
        <div className="about-hero">
          <div className="about-hero__ambient" aria-hidden="true" />
          <div className="about-ornament about-ornament--moon" aria-hidden="true">
            <ChromeMoon />
          </div>

          <div className="container about-hero__inner">
            <p className="about-hero__meta" data-reveal>
              <span>02</span>
              PROFILE / 个人资料
            </p>

            <h1 className="about-hero__title warp-title-host" data-reveal aria-label="ABOUT ME">
              <WarpTitle text="ABOUT ME" eager />
            </h1>

            <div className="about-hero__intro" data-reveal style={{ '--delay': '80ms' }}>
              <p>
                多年设计经验，长期负责品牌定位、产品定义、CMF 策略、品牌视觉识别与内容传播建设。
              </p>
              <p>
                支持家居照明、家具、户外出行、日用、宠物母婴等多品类，
                <br />
                参与 SUNPIE × SPOWER、PROBASTO、SFUN、THE ONE 等品牌升级与孵化。
              </p>
              <p className="about-hero__intro-last">
                期待与你共创下一个被看见的品牌。
              </p>
            </div>

            <div className="about-hero__actions" data-reveal style={{ '--delay': '140ms' }}>
              <Link className="about-cta" to="/#contact">
                联系我
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <p className="about-hero__note" data-reveal style={{ '--delay': '190ms' }}>
              <i aria-hidden="true" />
              {profile.location} · {profile.status}
            </p>
          </div>
        </div>

        <section className="about-section about-services">
          <div className="container">
            <GlowPanel className="about-section__frame">
            <div className="about-section__head" data-reveal>
              <span className="about-section__eyebrow">03 / CAPABILITIES</span>
              <h2 className="about-section__title warp-title-host" aria-label="SERVICES">
                <WarpTitle text="SERVICES" />
              </h2>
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
            </GlowPanel>
          </div>
        </section>

        <section className="about-section about-numbers">
          <div className="container">
            <GlowPanel className="about-section__frame">
            <div className="about-section__head" data-reveal>
              <span className="about-section__eyebrow">04 / BY THE NUMBERS</span>
              <h2 className="about-section__title warp-title-host" aria-label="NUMBERS">
                <WarpTitle text="NUMBERS" />
              </h2>
            </div>

            <div className="about-facts" data-reveal>
              {stats.map((stat) => (
                <div className="about-fact" key={stat.label}>
                  <strong>
                    {stat.prefix && <em className="stat-prefix">{stat.prefix}</em>}
                    {stat.value}
                    <em>{stat.unit}</em>
                  </strong>
                  <span>{stat.label}</span>
                  <small>{stat.en}</small>
                </div>
              ))}
            </div>

            <div className="about-tools" data-reveal>
              <span>TOOLS / 工具</span>
              <p>{tools.join(' · ')}</p>
            </div>

            <p className="about-footnote">
              <span aria-hidden="true">※</span>
              数据来自项目与工作复盘；销售额按 2025 年年平均汇率折算。
            </p>
            </GlowPanel>
          </div>
        </section>

        <PageSwitch
          left={{ to: '/', label: '首页' }}
          right={{ to: '/work', label: '作品' }}
        />
      </section>

      <SiteFooter />
    </>
  )
}
