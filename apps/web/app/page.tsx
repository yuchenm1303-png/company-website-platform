const navItems = ["关于我们", "产业与服务", "专业优势", "新闻中心", "投资者关系", "加入我们"];

const sectors = [
  {
    index: "01",
    title: "智能装备与系统",
    text: "围绕核心场景提供从咨询、研发、交付到运维的一体化解决方案。"
  },
  {
    index: "02",
    title: "数字化平台服务",
    text: "以数据连接业务流程，帮助组织建立可持续演进的数字能力。"
  },
  {
    index: "03",
    title: "访客与园区管理",
    text: "连接微信预约、审批、通知与门禁权限，实现完整访客闭环。"
  }
];

const news = [
  { date: "2026.07.28", tag: "企业动态", title: "以技术与服务推动高质量协同发展" },
  { date: "2026.07.18", tag: "项目进展", title: "新一代数字化服务平台启动建设" },
  { date: "2026.07.06", tag: "行业观察", title: "企业门户如何连接品牌表达与业务服务" }
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页">
          <span className="brand-mark">C</span>
          <span>COMPANY</span>
        </a>
        <nav aria-label="主导航">
          {navItems.map((item) => (
            <a key={item} href="#sections">{item}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" aria-label="搜索">⌕</button>
          <a href="#contact">联系</a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow hero-glow-a" />
        <div className="hero-glow hero-glow-b" />
        <div className="hero-grid" />
        <div className="hero-content">
          <p className="eyebrow">INNOVATION · CONNECTION · GROWTH</p>
          <h1>连接产业需求，<br />创造长期价值。</h1>
          <p className="hero-copy">打造兼具品牌表达、内容运营、微信服务与访客门禁能力的企业数字门户。</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#sections">探索业务</a>
            <a className="button button-ghost" href="#contact">联系我们</a>
          </div>
        </div>
        <div className="hero-metrics" aria-label="核心数据">
          <div><strong>20+</strong><span>专业服务场景</span></div>
          <div><strong>4</strong><span>统一访问终端</span></div>
          <div><strong>7×24</strong><span>平台稳定服务</span></div>
        </div>
        <a className="scroll-cue" href="#sections">SCROLL <span>↓</span></a>
      </section>

      <section className="intro section" id="sections">
        <div className="section-heading">
          <p className="eyebrow dark">ABOUT US</p>
          <h2>以清晰的品牌表达，<br />承载真实的业务能力。</h2>
        </div>
        <div className="intro-copy">
          <p>这是一套面向正式企业项目搭建的第一版视觉与工程骨架。后续可以根据实际品牌、图片、视频、产品资料和门禁接口逐步深化。</p>
          <a className="text-link" href="#contact">了解更多 <span>↗</span></a>
        </div>
      </section>

      <section className="sector-section section">
        <div className="section-heading row-heading">
          <div>
            <p className="eyebrow dark">BUSINESS</p>
            <h2>产业与服务</h2>
          </div>
          <p>采用模块化内容结构，既适合官网展示，也方便后台维护和移动端重排。</p>
        </div>
        <div className="sector-grid">
          {sectors.map((sector) => (
            <article className="sector-card" key={sector.index}>
              <span className="sector-index">{sector.index}</span>
              <div>
                <h3>{sector.title}</h3>
                <p>{sector.text}</p>
              </div>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="advantage-section">
        <div className="advantage-panel">
          <p className="eyebrow">ADVANTAGES</p>
          <h2>统一设计、统一数据、统一管理。</h2>
          <p>PC、手机、公众号 H5 与微信小程序共用业务后台；门禁能力通过独立适配层安全接入。</p>
          <div className="advantage-tags">
            <span>响应式官网</span><span>内容管理</span><span>访客预约</span><span>门禁对接</span>
          </div>
        </div>
      </section>

      <section className="news-section section">
        <div className="section-heading row-heading">
          <div><p className="eyebrow dark">NEWS</p><h2>新闻与洞察</h2></div>
          <a className="text-link" href="#">查看全部 <span>↗</span></a>
        </div>
        <div className="news-list">
          {news.map((item) => (
            <a className="news-item" href="#" key={item.title}>
              <span>{item.date}</span><span>{item.tag}</span><strong>{item.title}</strong><span>↗</span>
            </a>
          ))}
        </div>
      </section>

      <footer id="contact">
        <div>
          <p className="eyebrow">CONTACT</p>
          <h2>让网站成为业务入口，<br />而不只是企业名片。</h2>
        </div>
        <div className="footer-contact">
          <p>地址：企业实际地址待补充</p>
          <p>电话：400-000-0000</p>
          <p>邮箱：contact@example.com</p>
        </div>
        <div className="footer-bottom"><span>© 2026 COMPANY</span><span>隐私政策 · 法律声明 · 网站地图</span></div>
      </footer>
    </main>
  );
}
