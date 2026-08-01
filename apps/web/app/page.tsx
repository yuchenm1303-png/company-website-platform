import { BrandLogo } from "../components/brand-logo";
import { brand, navItems } from "../config/brand";

const businessItems = [
  {
    index: "01",
    kicker: "SMART INDUSTRY",
    title: "智能装备与系统",
    text: "面向制造、能源与园区场景，提供从需求分析、系统设计到交付运维的一体化能力。",
    tags: ["系统集成", "智能制造", "全周期服务"]
  },
  {
    index: "02",
    kicker: "DIGITAL PLATFORM",
    title: "数字化平台服务",
    text: "以统一数据与业务中台连接组织流程，让官网、移动端、内容管理和业务服务协同运行。",
    tags: ["数据连接", "业务中台", "多端协同"]
  },
  {
    index: "03",
    kicker: "ACCESS MANAGEMENT",
    title: "访客与园区管理",
    text: "打通微信预约、内部审批、消息通知与门禁权限，形成可追踪、可审计的访客闭环。",
    tags: ["微信预约", "权限下发", "通行记录"]
  }
] as const;

const news = [
  { date: "2026.07.28", tag: "企业动态", title: "以数字化能力连接品牌表达与真实业务场景" },
  { date: "2026.07.18", tag: "项目进展", title: "新一代企业门户与访客服务平台启动建设" },
  { date: "2026.07.06", tag: "行业观察", title: "企业官网正在从信息展示走向综合服务入口" }
] as const;

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${brand.name} 返回首页`}>
          <BrandLogo />
        </a>

        <nav aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="search-button" aria-label="搜索">
            <span />
          </button>
          <a className="header-contact" href="#contact">联系合作</a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-radiance hero-radiance-a" />
        <div className="hero-radiance hero-radiance-b" />

        <div className="hero-content">
          <p className="eyebrow">BUILDING THE NEXT INDUSTRIAL CONNECTION</p>
          <h1>让产业与服务，<br />被清晰地看见。</h1>
          <p className="hero-copy">
            以统一的品牌体验、数字化平台与服务接口，构建面向客户、员工和访客的企业数字门户。
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#business">探索业务 <span>↗</span></a>
            <a className="button button-ghost" href="#about">了解我们</a>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />
          <div className="hero-core"><BrandLogo compact /></div>
          <div className="signal-point signal-point-a" />
          <div className="signal-point signal-point-b" />
          <div className="signal-point signal-point-c" />
        </div>

        <aside className="hero-index">
          <span>01</span>
          <div>
            <small>ENTERPRISE PORTAL</small>
            <strong>Brand · Platform · Access</strong>
          </div>
        </aside>

        <div className="hero-metrics" aria-label="核心能力">
          <div><strong>4</strong><span>统一访问终端</span></div>
          <div><strong>20+</strong><span>可扩展业务模块</span></div>
          <div><strong>7×24</strong><span>持续在线服务</span></div>
        </div>

        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i>↓</i></a>
      </section>

      <section className="statement section" id="about">
        <div className="statement-label">
          <p className="eyebrow dark">ABOUT NEXORA</p>
          <span>临时品牌方案 / 2026</span>
        </div>
        <div className="statement-main">
          <h2>技术不是目的，<br />连接真实需求才是。</h2>
          <div className="statement-copy">
            <p>
              我们以企业门户为统一入口，将品牌展示、产品服务、内容运营、微信生态与访客门禁能力组织在同一套数字架构中。
            </p>
            <a className="text-link" href="#platform">查看数字化能力 <span>↗</span></a>
          </div>
        </div>
        <div className="value-grid">
          <article><span>01</span><h3>统一体验</h3><p>PC、手机、公众号与小程序保持一致的品牌语言。</p></article>
          <article><span>02</span><h3>统一数据</h3><p>内容、预约与通行记录由同一业务后台管理。</p></article>
          <article><span>03</span><h3>持续扩展</h3><p>模块化架构便于后续接入真实业务与第三方系统。</p></article>
        </div>
      </section>

      <section className="business-section section" id="business">
        <div className="section-heading row-heading">
          <div>
            <p className="eyebrow dark">BUSINESS & SERVICES</p>
            <h2>产业与服务</h2>
          </div>
          <p>以三条能力主线构建当前官网框架。拿到委托方样板后，可直接替换为真实产业板块和产品体系。</p>
        </div>

        <div className="business-grid">
          {businessItems.map((item) => (
            <article className="business-card" key={item.index}>
              <div className="card-topline"><span>{item.index}</span><small>{item.kicker}</small></div>
              <div className="card-visual"><i /><i /><i /></div>
              <div className="card-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="card-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <a href="#contact" aria-label={`了解${item.title}`}>↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="platform-section" id="platform">
        <div className="platform-copy">
          <p className="eyebrow">DIGITAL CAPABILITY</p>
          <h2>从官网展示，<br />走向业务入口。</h2>
          <p>
            统一后台管理内容与预约数据；微信小程序承担访客申请和状态查询；门禁适配层负责安全下发临时通行权限。
          </p>
          <div className="platform-tags">
            <span>响应式官网</span><span>内容管理</span><span>访客审批</span><span>微信通知</span><span>门禁适配</span>
          </div>
        </div>

        <div className="platform-preview" aria-label="平台界面示意">
          <div className="preview-window">
            <div className="preview-bar"><i /><i /><i /><span>Visitor Operations Center</span></div>
            <div className="preview-layout">
              <div className="preview-sidebar"><BrandLogo compact /><i /><i /><i /><i /></div>
              <div className="preview-content">
                <div className="preview-heading"><div><small>TODAY</small><strong>访客运营中心</strong></div><button>新建预约</button></div>
                <div className="preview-stats">
                  <div><span>今日预约</span><strong>128</strong><small>+12.5%</small></div>
                  <div><span>待审批</span><strong>16</strong><small>需处理</small></div>
                  <div><span>当前在场</span><strong>42</strong><small>实时数据</small></div>
                </div>
                <div className="preview-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div>
                <div className="preview-table"><span /><span /><span /><span /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="news-section section" id="news">
        <div className="section-heading row-heading">
          <div><p className="eyebrow dark">NEWS & INSIGHTS</p><h2>新闻与洞察</h2></div>
          <a className="text-link" href="#news">查看全部 <span>↗</span></a>
        </div>
        <div className="news-list">
          {news.map((item) => (
            <a className="news-item" href="#news" key={item.title}>
              <span>{item.date}</span><span>{item.tag}</span><strong>{item.title}</strong><span>↗</span>
            </a>
          ))}
        </div>
      </section>

      <footer id="contact">
        <div className="footer-brand"><BrandLogo /><p>{brand.slogan}</p></div>
        <div className="footer-callout">
          <p className="eyebrow">START A CONVERSATION</p>
          <h2>让网站成为业务入口，<br />而不只是企业名片。</h2>
        </div>
        <div className="footer-contact">
          <p>{brand.address}</p>
          <p>{brand.phone}</p>
          <p>{brand.email}</p>
        </div>
        <div className="footer-bottom"><span>© 2026 {brand.name}</span><span>隐私政策 · 法律声明 · 网站地图</span></div>
      </footer>
    </main>
  );
}
