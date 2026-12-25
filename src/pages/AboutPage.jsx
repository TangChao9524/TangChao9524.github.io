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
                8 年设计经验，7 年+ 日本跨境电商；
                <br />
                从品牌策略、产品品牌化到 CMF 与内容转化。
              </p>
              <p>
                支持家居照明、家具、户外出行、日用等多品类，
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

        <section className="about-section about-experience">
          <div className="container">
            <GlowPanel className="about-section__frame">
            <div className="about-section__head" data-reveal>
              <span className="about-section__eyebrow">04 / EXPERIENCE</span>
              <h2 className="about-section__title warp-title-host" aria-label="EXPERIENCE">
                <WarpTitle text="EXPERIENCE" />
              </h2>
              <p className="about-section__note">工作经历 / 8 年设计经验 · 7 年+ 日本跨境电商</p>
            </div>

            <div className="about-exp-list">
              <article className="about-exp" data-reveal>
                <span className="about-exp__period">2018.08 — 2026.05</span>
                <div className="about-exp__body">
                  <div className="about-exp__title">
                    <h3>广州市欧亮照明有限公司</h3>
                    <span>视觉设计主管（JP跨境）/ 视觉策略负责人 · 广州</span>
                  </div>
                  <p>
                    负责欧亮日本跨境电商项目的品牌策略、产品品牌化、CMF 策略、品牌视觉体系与内容传播建设。参与选品、产品定义和品牌化评估，建立品牌定位、视觉识别、CMF 与内容表达标准，推动公司从汽车照明配件单一品类，向家居照明、家具、户外出行、日用等多品类发展。
                  </p>
                  <p>
                    支持 SUNPIE × SPOWER、PROBASTO、SFUN、THE ONE 等内部品牌的定位、升级与孵化；协同 4 人项目团队及外部供应商，推进品牌策略、产品定义、CMF、拍摄、内容与电商承接落地。
                  </p>
                  <p>
                    负责日本跨境电商平台，2019–2024 年销售额由 3.74 亿日元增至 22.93 亿日元（约 1.10 亿元人民币），为 2019 年的 6.1 倍，五年复合增长 43.7%；订单量从 45,594 单增至 201,212 单。2025 年销售订单量同比增长 8.3% 至 217,842 单，创 2019 年以来新高。
                  </p>
                  <div className="about-exp__tags">
                    <span>品牌策略</span>
                    <span>产品品牌化</span>
                    <span>CMF</span>
                    <span>品牌识别</span>
                    <span>内容转化</span>
                    <span>4 人项目团队</span>
                  </div>
                </div>
              </article>

              <article className="about-exp" data-reveal>
                <span className="about-exp__period">2017.11 — 2018.07</span>
                <div className="about-exp__body">
                  <div className="about-exp__title">
                    <h3>广州瑞颜广告有限公司</h3>
                    <span>平面设计师 · 广州</span>
                  </div>
                  <p>
                    参与广州公交集团、深圳中院、安吉尔等政企 / 品牌 VIS 项目，负责基础规范、辅助图形、应用系统与手册执行；独立统筹广州路政 5 月宣传月全案 KV、海报与手册物料。获评 2018 年度最佳新人。
                  </p>
                  <div className="about-exp__tags">
                    <span>VIS 系统</span>
                    <span>活动 KV</span>
                    <span>印刷物料</span>
                  </div>
                </div>
              </article>
            </div>

            <div className="about-education" data-reveal>
              <span>EDUCATION</span>
              <p>广东岭南职业技术学院 · 艺术设计专业</p>
              <span>2015 届</span>
            </div>
            </GlowPanel>
          </div>
        </section>

        <section className="about-section about-numbers">
          <div className="container">
            <GlowPanel className="about-section__frame">
            <div className="about-section__head" data-reveal>
              <span className="about-section__eyebrow">05 / BY THE NUMBERS</span>
              <h2 className="about-section__title warp-title-host" aria-label="NUMBERS">
                <WarpTitle text="NUMBERS" />
              </h2>
            </div>

            <div className="about-facts" data-reveal>
              {stats.map((stat) => (
                <div className="about-fact" key={stat.label}>
                  <strong>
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
              数据来自 2018—2026 年项目与工作复盘。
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
