import { BrandLogo } from "../components/brand-logo";
import { MotionController } from "../components/motion-controller";
import { SiteHeader } from "../components/site-header";
import { brand } from "../config/brand";

const businessItems = [
  {
    index: "01",
    kicker: "SMART INDUSTRY",
    title: "智能装备与系统",
    text: "面向制造、能源与园区场景，提供从需求分析、系统设计到交付运维的一体化能力。",
    tags: ["系统集成", "智能制造", "全周期服务"],
    metric: "28+",
    metricLabel: "核心服务场景"
  },
  {
    index: "02",
    kicker: "DIGITAL PLATFORM",
    title: "数字化平台服务",
    text: "以统一数据与业务中台连接组织流程，让官网、移动端、内容管理和业务服务协同运行。",
    tags: ["数据连接", "业务中台", "多端协同"],
    metric: "4",
    metricLabel: "统一访问终端"
  },
  {
    index: "03",
    kicker: "ACCESS MANAGEMENT",
    title: "访客与园区管理",
    text: "打通微信预约、内部审批、消息通知与门禁权限，形成可追踪、可审计的访客闭环。",
    tags: ["微信预约", "权限下发", "通行记录"],
    metric: "99.9%",
    metricLabel: "服务可用性目标"
  }
] as const;

const processItems = [
  { step: "01", title: "理解现场", text: "从真实业务、用户角色与现有系统出发，确定边界与优先级。" },
  { step: "02", title: "统一体验", text: "用一致的品牌语言组织官网、移动端、公众号与小程序。" },
  { step: "03", title: "连接数据", text: "让内容、预约、审批、通知和通行记录在同一后台流转。" },
  { step: "04", title: "持续演进", text: "通过模块化架构和门禁适配层，为后续需求保留扩展能力。" }
] as const;

const news = [
  { date: "2026.07.28", tag: "企业动态", title: "以数字化能力连接品牌表达与真实业务场景", excerpt: "从展示型官网升级为可持续运营的企业数字入口。" },
  { date: "2026.07.18", tag: "项目进展", title: "新一代企业门户与访客服务平台启动建设", excerpt: "覆盖官网、管理后台、微信小程序与门禁适配能力。" },
  { date: "2026.07.06", tag: "行业观察", title: "企业官网正在从信息展示走向综合服务入口", excerpt: "内容、服务与数据正在被重新组织到同一访问体验中。" }
] as const;

export default function HomePage() {
  return (
    <main>
      <MotionController />
      <SiteHeader />

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-noise" />
        <div className="hero-radiance hero-radiance-a" data-parallax="0.025" />
        <div className="hero-radiance hero-radiance-b" data-parallax="-0.04" />

        <div className="hero-content">
          <p className="eyebrow hero-enter hero-enter-1">BUILDING THE NEXT INDUSTRIAL CONNECTION</p>
          <h1 className="hero-enter hero-enter-2">
            <span>让产业与服务，</span>
            <span>被清晰地看见。</span>
          </h1>
          <p className="hero-copy hero-enter hero-enter-3">
            以统一的品牌体验、数字化平台与服务接口，构建面向客户、员工和访客的企业数字门户。
          </p>
          <div className="hero-actions hero-enter hero-enter-4">
            <a className="button button-primary" href="#business">探索业务 <span>↗</span></a>
            <a className="button button-ghost" href="#about">了解我们 <span>↓</span></a>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true" data-parallax="-0.035">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />
          <div className="hero-axis hero-axis-x" />
          <div className="hero-axis hero-axis-y" />
          <div className="hero-core"><BrandLogo compact /></div>
          <div className="signal-point signal-point-a" />
          <div className="signal-point signal-point-b" />
          <div className="signal-point signal-point-c" />
          <span className="orbit-label orbit-label-a">CONNECTED SYSTEM</span>
          <span className="orbit-label orbit-label-b">DATA / ACCESS / SERVICE</span>
        </div>

        <aside className="hero-index hero-enter hero-enter-5">
          <span>01</span>
          <div>
            <small>ENTERPRISE PORTAL</small>
            <strong>Brand · Platform · Access</strong>
          </div>
        </aside>

        <div className="hero-metrics hero-enter hero-enter-5" aria-label="核心能力" data-stagger>
          <div><strong>4</strong><span>统一访问终端</span></div>
          <div><strong>20+</strong><span>可扩展业务模块</span></div>
          <div><strong>7×24</strong><span>持续在线服务</span></div>
        </div>

        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i>↓</i></a>
      </section>

      <div className="marquee-band" aria-hidden="true">
        <div>
          <span>INDUSTRIAL INTELLIGENCE</span><i>✦</i><span>DIGITAL PLATFORM</span><i>✦</i><span>CONNECTED SERVICES</span><i>✦</i>
          <span>INDUSTRIAL INTELLIGENCE</span><i>✦</i><span>DIGITAL PLATFORM</span><i>✦</i><span>CONNECTED SERVICES</span><i>✦</i>
        </div>
      </div>

      <section className="statement section" id="about">
        <div className="section-rail" data-reveal="line"><span>01</span><i /><small>ABOUT</small></div>
        <div className="statement-label" data-reveal="fade">
          <p className="eyebrow dark">ABOUT NEXORA</p>
          <span>临时品牌方案 / 2026</span>
        </div>
        <div className="statement-main">
          <h2 data-reveal="clip">
            <span>技术不是目的，</span>
            <span>连接真实需求才是。</span>
          </h2>
          <div className="statement-copy" data-reveal="rise">
            <p>
              我们以企业门户为统一入口，将品牌展示、产品服务、内容运营、微信生态与访客门禁能力组织在同一套数字架构中。
            </p>
            <a className="text-link" href="#platform">查看数字化能力 <span>↗</span></a>
          </div>
        </div>
        <div className="value-grid" data-stagger>
          <article data-reveal="rise"><span>01</span><h3>统一体验</h3><p>PC、手机、公众号与小程序保持一致的品牌语言。</p><i>CONSISTENT</i></article>
          <article data-reveal="rise"><span>02</span><h3>统一数据</h3><p>内容、预约与通行记录由同一业务后台管理。</p><i>CONNECTED</i></article>
          <article data-reveal="rise"><span>03</span><h3>持续扩展</h3><p>模块化架构便于后续接入真实业务与第三方系统。</p><i>SCALABLE</i></article>
        </div>
      </section>

      <section className="business-section section" id="business">
        <div className="section-rail" data-reveal="line"><span>02</span><i /><small>BUSINESS</small></div>
        <div className="section-heading row-heading">
          <div data-reveal="clip">
            <p className="eyebrow dark">BUSINESS & SERVICES</p>
            <h2>能力不是罗列，<br />而是彼此连接。</h2>
          </div>
          <p data-reveal="rise">以三条能力主线构建当前官网框架。拿到委托方样板后，可直接替换为真实产业板块和产品体系。</p>
        </div>

        <div className="business-grid" data-stagger>
          {businessItems.map((item, index) => (
            <article className={`business-card business-card-${index + 1}`} key={item.index} data-reveal="scale">
              <div className="card-sheen" />
              <div className="card-topline"><span>{item.index}</span><small>{item.kicker}</small></div>
              <div className="card-visual" aria-hidden="true"><i /><i /><i /><b /></div>
              <div className="card-metric"><strong>{item.metric}</strong><span>{item.metricLabel}</span></div>
              <div className="card-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="card-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <a href="#contact" aria-label={`了解${item.title}`}><span>了解详情</span><i>↗</i></a>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section">
        <div className="process-heading section" data-reveal="clip">
          <p className="eyebrow">HOW WE CONNECT</p>
          <h2>从一个网站，<br />建立一套长期可用的数字基础。</h2>
        </div>
        <div className="process-list" data-stagger>
          {processItems.map((item) => (
            <article key={item.step} data-reveal="rise">
              <span>{item.step}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <i>↘</i>
            </article>
          ))}
        </div>
      </section>

      <section className="platform-section" id="platform">
        <div className="platform-orb platform-orb-a" data-parallax="0.05" />
        <div className="platform-orb platform-orb-b" data-parallax="-0.035" />
        <div className="platform-copy">
          <div className="section-rail light" data-reveal="line"><span>03</span><i /><small>PLATFORM</small></div>
          <div data-reveal="clip">
            <p className="eyebrow">DIGITAL CAPABILITY</p>
            <h2>从官网展示，<br />走向业务入口。</h2>
          </div>
          <p data-reveal="rise">
            统一后台管理内容与预约数据；微信小程序承担访客申请和状态查询；门禁适配层负责安全下发临时通行权限。
          </p>
          <div className="platform-tags" data-reveal="rise">
            <span>响应式官网</span><span>内容管理</span><span>访客审批</span><span>微信通知</span><span>门禁适配</span>
          </div>
          <div className="platform-facts" data-stagger>
            <div data-reveal="rise"><strong>01</strong><span>一个后台管理所有端</span></div>
            <div data-reveal="rise"><strong>02</strong><span>接口隔离门禁厂商差异</span></div>
          </div>
        </div>

        <div className="platform-preview" aria-label="平台界面示意" data-reveal="scale" data-parallax="-0.02">
          <div className="preview-shadow" />
          <div className="preview-window">
            <div className="preview-bar"><i /><i /><i /><span>Visitor Operations Center</span><b>● LIVE</b></div>
            <div className="preview-layout">
              <div className="preview-sidebar"><BrandLogo compact /><i /><i /><i /><i /><i /></div>
              <div className="preview-content">
                <div className="preview-heading"><div><small>TODAY / OPERATIONS</small><strong>访客运营中心</strong></div><button>＋ 新建预约</button></div>
                <div className="preview-stats">
                  <div><span>今日预约</span><strong>128</strong><small>↗ 12.5%</small></div>
                  <div><span>待审批</span><strong>16</strong><small>需处理</small></div>
                  <div><span>当前在场</span><strong>42</strong><small>实时数据</small></div>
                </div>
                <div className="preview-chart"><em>VISITOR TREND</em><i /><i /><i /><i /><i /><i /><i /><i /></div>
                <div className="preview-table"><span /><span /><span /><span /></div>
              </div>
            </div>
          </div>
          <div className="preview-badge"><span>API</span><strong>门禁接口状态正常</strong><i>CONNECTED</i></div>
        </div>
      </section>

      <section className="news-section section" id="news">
        <div className="section-rail" data-reveal="line"><span>04</span><i /><small>INSIGHTS</small></div>
        <div className="section-heading row-heading">
          <div data-reveal="clip"><p className="eyebrow dark">NEWS & INSIGHTS</p><h2>持续发生，<br />持续更新。</h2></div>
          <a className="text-link" href="#news" data-reveal="fade">查看全部 <span>↗</span></a>
        </div>

        <div className="news-layout">
          <a className="featured-news" href="#news" data-reveal="scale">
            <div className="featured-visual"><span>FEATURED</span><i /><i /><i /></div>
            <div className="featured-copy"><small>{news[0].date} · {news[0].tag}</small><h3>{news[0].title}</h3><p>{news[0].excerpt}</p><span>阅读详情 ↗</span></div>
          </a>
          <div className="news-list" data-stagger>
            {news.slice(1).map((item) => (
              <a className="news-item" href="#news" key={item.title} data-reveal="rise">
                <span>{item.date}</span>
                <div><small>{item.tag}</small><strong>{item.title}</strong><p>{item.excerpt}</p></div>
                <i>↗</i>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-glow" />
        <div className="footer-top" data-reveal="fade"><span>05 / CONTACT</span><i /><small>LET&apos;S BUILD WHAT&apos;S NEXT</small></div>
        <div className="footer-brand" data-reveal="rise"><BrandLogo /><p>{brand.slogan}</p></div>
        <div className="footer-callout" data-reveal="clip">
          <p className="eyebrow">START A CONVERSATION</p>
          <h2>让网站成为业务入口，<br />而不只是企业名片。</h2>
          <a href={`mailto:${brand.email}`}>开始沟通 <span>↗</span></a>
        </div>
        <div className="footer-contact" data-reveal="rise">
          <small>CONTACT DETAILS</small>
          <p>{brand.address}</p>
          <p>{brand.phone}</p>
          <p>{brand.email}</p>
        </div>
        <div className="footer-bottom"><span>© 2026 {brand.name}</span><span>隐私政策 · 法律声明 · 网站地图</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
