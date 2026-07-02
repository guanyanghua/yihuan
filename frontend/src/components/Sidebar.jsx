import logo from "../assets/official/logo.png";

export const navItems = [
  { id: "overview", code: "01", label: "总览" },
  { id: "anomalies", code: "02", label: "异象事件" },
  { id: "characters", code: "03", label: "角色档案" },
  { id: "commissions", code: "04", label: "委托任务" },
  { id: "events", code: "05", label: "卡池活动" },
  { id: "notices", code: "06", label: "公告发布" },
  { id: "backend", code: "07", label: "后端联调" },
  { id: "logs", code: "08", label: "权限日志" },
];

export function Sidebar({ activeSection, onSectionChange }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <img className="brand-logo" src={logo} alt="异环 Logo" />
        <div>
          <strong>Yihuan Ops</strong>
          <small>Hethereau Console</small>
        </div>
      </div>

      <nav className="nav-list" aria-label="后台导航">
        {navItems.map((item) => (
          <button
            className={item.id === activeSection ? "active" : ""}
            type="button"
            key={item.id}
            onClick={() => onSectionChange(item.id)}
          >
            <span>{item.code}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-note">
        <strong>素材库</strong>
        <p>当前已接入 logo、首页横幅和 3 张角色档案图。</p>
      </div>
    </aside>
  );
}
