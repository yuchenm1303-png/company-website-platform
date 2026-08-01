import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const modules = ["官网内容", "产品与服务", "新闻资讯", "留言反馈", "访客预约", "审批管理", "门禁记录", "系统设置"];
const stats = [
  ["今日预约", "18", "+4"],
  ["待审批", "6", "需处理"],
  ["当前在场", "11", "正常"],
  ["接口状态", "99.9%", "稳定"]
];

function App() {
  return (
    <div className="shell">
      <aside>
        <div className="logo"><span>C</span> 企业平台</div>
        <nav>{modules.map((item, index) => <button className={index === 0 ? "active" : ""} key={item}>{item}</button>)}</nav>
        <div className="user">管理员<br /><small>系统管理角色</small></div>
      </aside>
      <main>
        <header><div><p>运营工作台</p><h1>下午好，欢迎回来</h1></div><button>+ 发布内容</button></header>
        <section className="stats">{stats.map(([label, value, tip]) => <article key={label}><span>{label}</span><strong>{value}</strong><small>{tip}</small></article>)}</section>
        <section className="panels">
          <article className="panel wide"><div className="panel-title"><h2>近期内容</h2><a href="#">查看全部</a></div><div className="table"><div><b>首页品牌首屏</b><span>页面内容</span><time>刚刚更新</time></div><div><b>访客预约服务介绍</b><span>服务内容</span><time>昨天</time></div><div><b>企业新闻示例</b><span>新闻资讯</span><time>3 天前</time></div></div></article>
          <article className="panel"><div className="panel-title"><h2>待办事项</h2></div><ul><li><span>6</span> 条访客预约待审批</li><li><span>2</span> 条留言待回复</li><li><span>1</span> 个门禁接口待配置</li></ul></article>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);
