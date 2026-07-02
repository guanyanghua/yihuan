import { useEffect, useMemo, useState } from "react";

import anhunquImage from "../assets/official/anhunqu.png";
import nanaliImage from "../assets/official/nanali.png";
import cityBackground from "../assets/official/shouye.png";
import xunImage from "../assets/official/xun.png";
import { Sidebar } from "../components/Sidebar.jsx";
import { StatCard } from "../components/StatCard.jsx";
import { Toast } from "../components/Toast.jsx";
import { createAnomaly, deleteAnomaly, listAnomalies, updateAnomaly } from "../services/anomalyApi.js";
import { getHealth } from "../services/api.js";
import { BackendDebugPage } from "./BackendDebugPage.jsx";

const fallbackAnomalies = [
  {
    id: "local-1",
    code: "AE-019",
    title: "午夜轨道回声",
    city_zone: "海特洛环城线",
    danger_level: "A",
    status: "tracking",
    description: "列车末班后仍有回声信号，需要派遣异象猎人复核。",
  },
  {
    id: "local-2",
    code: "AE-024",
    title: "镜面街区重复行人",
    city_zone: "旧商业区",
    danger_level: "B",
    status: "pending",
    description: "监控画面出现重复路径行人，疑似空间折叠。",
  },
  {
    id: "local-3",
    code: "AE-031",
    title: "雨夜霓虹信号失真",
    city_zone: "临海高架",
    danger_level: "S",
    status: "processing",
    description: "雨夜广告屏出现未知求救信号，风险等级临时上调。",
  },
];

const characters = [
  {
    id: "nanali",
    name: "娜娜莉",
    fullName: "娜娜莉·柯林斯",
    role: "伊波恩古董店成员 / 柯林斯家族一代目",
    trust: 86,
    tag: "S Rank",
    image: nanaliImage,
    source: "官方角色介绍",
    summary:
      "娜娜莉是伊波恩古董店的核心成员，也以柯林斯家族一代目的身份自居。公开设定中，她带有夸张但热血的家族领袖气质，参与过多起异象收容行动，适合在后台中归类为高关注度角色档案。",
    operations: ["角色展示位维护", "限定活动配置", "玩家关注度统计", "角色培养攻略索引"],
  },
  {
    id: "xun",
    name: "浔",
    fullName: "浔",
    role: "伊波恩店长 / 都市委托负责人",
    trust: 91,
    tag: "S Rank",
    image: xunImage,
    source: "官网首页公开资料与玩家攻略整理",
    summary:
      "浔在公开资料中与伊波恩古董店、鉴定师引导和都市生活展开相关。后台里可以把她设计成委托任务与店铺经营线的关键角色，用来串联角色档案、委托任务和运营活动。",
    operations: ["委托任务入口", "店铺经营活动", "角色剧情标签", "攻略内容聚合"],
  },
  {
    id: "requiem",
    name: "安魂曲",
    fullName: "安魂曲",
    role: "E.T.D 相关角色 / 高危异象处理对象",
    trust: 78,
    tag: "S Rank",
    image: anhunquImage,
    source: "官方角色介绍与 1.1 活动公告",
    summary:
      "安魂曲的公开介绍强调怪力、怪癖和番茄相关的鲜明记忆点；1.1 活动中也出现了与她相关的限定棋盘。后台里适合把她作为限定活动、角色卡池和异常行为监控的重点档案。",
    operations: ["限定棋盘配置", "角色时装活动", "异常反馈追踪", "活动热度监控"],
  },
];

const poolEvents = [
  {
    id: "dream-corridor",
    title: "久梦初醒时",
    type: "限定棋盘",
    featured: "S级角色：安魂曲",
    period: "2026-06-03 版本更新后至 2026-06-24 05:59",
    status: "已结束",
    source: "官方 1.1 版本公告 / 限定棋盘公告",
    summary:
      "活动围绕安魂曲展开，限定棋盘内包含角色获取、装扮礼遇和相关外观内容。公开公告提到连续未获得限定 S 级角色时会触发保底机制。",
    rules: ["限定 S 级角色安魂曲", "装扮礼遇同步开放", "最多 90 次获得当期限定 S 级角色", "活动结束后暂无常规获取途径"],
  },
  {
    id: "last-rose",
    title: "最后一朵玫瑰",
    type: "限定弧盘",
    featured: "S级弧盘：最后一朵玫瑰",
    period: "2026-06-03 版本更新后至 2026-06-24 05:59",
    status: "已结束",
    source: "官方 1.1 版本公告",
    summary:
      "该弧盘与 1.1 版本活动同期开放，需要通过弧盘研募计划获取。后台中可以作为卡池资源、活动入口和活动结束状态的管理样例。",
    rules: ["消耗三重钥匙参与", "限定 S 级弧盘", "活动结束后暂无获取途径", "适合做活动倒计时与库存展示"],
  },
  {
    id: "fight-club",
    title: "格斗争霸赛",
    type: "限时活动",
    featured: "玩法任务：格斗俱乐部",
    period: "2026-06-24 维护后至 2026-07-08 05:59",
    status: "进行中",
    source: "2026年6月24日维护公告",
    summary:
      "维护公告中公开了格斗争霸赛活动，玩家参与格斗俱乐部玩法并完成限时任务可获得奖励。后台中适合作为活动任务进度、奖励发放和公告发布样例。",
    rules: ["参与格斗俱乐部", "完成限时任务", "可获得环石奖励", "适合联动公告和运营日历"],
  },
];

const commissions = [
  { title: "回收异常信标", owner: "伊波恩古董店", progress: "进行中" },
  { title: "核查午夜轨道", owner: "环城交通局", progress: "待派遣" },
  { title: "整理街区影像", owner: "城市观测站", progress: "已完成" },
];

const notices = ["海特洛异常天气补偿公告", "限时委托活动开放预告", "异象猎人档案同步说明"];

const emptyForm = {
  code: "",
  title: "",
  city_zone: "",
  danger_level: "B",
  status: "tracking",
  description: "",
};

function statusText(status) {
  const map = {
    tracking: "追踪中",
    pending: "待派遣",
    processing: "处理中",
    closed: "已归档",
  };
  return map[status] ?? status;
}

export function DashboardPage({ token, user, onLogout }) {
  const [activeSection, setActiveSection] = useState("overview");
  const [apiStatus, setApiStatus] = useState("checking");
  const [anomalies, setAnomalies] = useState(fallbackAnomalies);
  const [loading, setLoading] = useState(false);
  const [modalMode, setModalMode] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [toast, setToast] = useState("");
  const [logs, setLogs] = useState(["系统已进入异象运营控制台"]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [selectedPool, setSelectedPool] = useState(null);

  const highRiskCount = useMemo(
    () => anomalies.filter((item) => ["A", "S"].includes(item.danger_level)).length,
    [anomalies],
  );

  useEffect(() => {
    getHealth()
      .then((result) => setApiStatus(result.status))
      .catch(() => setApiStatus("offline"));
    loadAnomalies();
  }, []);

  function notify(message) {
    setToast(message);
    setLogs((current) => [message, ...current].slice(0, 8));
  }

  function goSection(sectionId) {
    setSelectedCharacter(null);
    setSelectedPool(null);
    setActiveSection(sectionId);
  }

  async function loadAnomalies() {
    setLoading(true);
    try {
      const result = await listAnomalies(token);
      setAnomalies(result);
      notify("异象事件已从后端同步");
    } catch (error) {
      if (error.status === 401 || error.status === 403) {
        notify("登录状态无效，请退出后重新登录");
      } else {
        notify("异象接口暂时不可用，当前显示本地演示数据");
      }
    } finally {
      setLoading(false);
    }
  }

  function openCreateModal() {
    setEditingId(null);
    setForm({
      ...emptyForm,
      code: `AE-${String(anomalies.length + 41).padStart(3, "0")}`,
    });
    setModalMode("create");
  }

  function openEditModal(item) {
    setEditingId(item.id);
    setForm({
      code: item.code,
      title: item.title,
      city_zone: item.city_zone,
      danger_level: item.danger_level,
      status: item.status,
      description: item.description ?? "",
    });
    setModalMode("edit");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const payload = { ...form, description: form.description || null };

    try {
      if (modalMode === "edit" && Number.isInteger(editingId)) {
        const updated = await updateAnomaly(token, editingId, payload);
        setAnomalies((current) => current.map((item) => (item.id === editingId ? updated : item)));
        notify(`已更新异象事件：${payload.title}`);
      } else if (modalMode === "create") {
        const created = await createAnomaly(token, payload);
        setAnomalies((current) => [created, ...current]);
        notify(`已新建异象事件：${payload.title}`);
      } else {
        throw new Error("local");
      }
    } catch {
      if (modalMode === "edit") {
        setAnomalies((current) => current.map((item) => (item.id === editingId ? { ...item, ...payload } : item)));
        notify(`已在本地更新：${payload.title}`);
      } else {
        setAnomalies((current) => [{ id: `local-${Date.now()}`, ...payload }, ...current]);
        notify(`已在本地新建：${payload.title}`);
      }
    } finally {
      setModalMode("");
    }
  }

  async function handleDelete(item) {
    const confirmed = window.confirm(`确定删除 ${item.title} 吗？`);
    if (!confirmed) {
      return;
    }

    try {
      if (Number.isInteger(item.id)) {
        await deleteAnomaly(token, item.id);
      }
      setAnomalies((current) => current.filter((row) => row.id !== item.id));
      notify(`已删除异象事件：${item.title}`);
    } catch {
      setAnomalies((current) => current.filter((row) => row.id !== item.id));
      notify(`后端删除失败，已从本地列表移除：${item.title}`);
    }
  }

  function exportReport() {
    const text = anomalies.map((item) => `${item.code} ${item.title} ${item.city_zone}`).join("\n");
    navigator.clipboard?.writeText(text);
    notify("异象事件报表已复制到剪贴板");
  }

  function publishNotice(title) {
    notify(`已发布公告：${title}`);
  }

  function completeCommission(title) {
    notify(`已处理委托：${title}`);
  }

  function openCharacter(character) {
    setSelectedCharacter(character);
    setSelectedPool(null);
    setActiveSection("character-detail");
    notify(`已打开角色档案：${character.name}`);
  }

  function openPool(pool) {
    setSelectedPool(pool);
    setSelectedCharacter(null);
    setActiveSection("pool-detail");
    notify(`已打开活动详情：${pool.title}`);
  }

  return (
    <div className="app-shell">
      <Sidebar activeSection={activeSection} onSectionChange={goSection} />

      <main className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Supernatural Urban Operations</p>
            <h1>异环风格运营后台</h1>
          </div>
          <div className="top-actions">
            <span className={`api-pill api-${apiStatus}`}>API: {apiStatus === "ok" ? "Online" : apiStatus}</span>
            <span className="user-pill">{user?.display_name ?? user?.username ?? "管理员"}</span>
            <button type="button" onClick={onLogout}>退出登录</button>
          </div>
        </header>

        {activeSection === "overview" && (
          <>
            <section
              className="hero-panel hero-panel-image"
              style={{
                backgroundImage: `linear-gradient(120deg, rgba(16, 24, 39, 0.78), rgba(16, 24, 39, 0.26)), url(${cityBackground})`,
              }}
            >
              <div>
                <p className="eyebrow">Hethereau Control Center</p>
                <h2>追踪城市异象、派遣异象猎人、管理委托与限时活动。</h2>
                <p>当前页面已接入 official 目录中的学习素材，并补充了角色档案与卡池活动详情页。</p>
              </div>
              <div className="hero-actions">
                <button type="button" onClick={openCreateModal}>新建异象事件</button>
                <button type="button" onClick={exportReport}>导出报表</button>
              </div>
            </section>

            <section className="stats-grid" aria-label="核心指标">
              <StatCard label="今日活跃玩家" value="128,409" trend="+12.8%" tone="blue" />
              <StatCard label="待处理异象" value={String(anomalies.length)} trend={`${highRiskCount} 个高危`} tone="red" />
              <StatCard label="委托完成率" value="91.4%" trend="+3.2%" tone="green" />
              <StatCard label="活动收入" value="842,900" trend="+18.6%" tone="gold" />
            </section>
          </>
        )}

        {(activeSection === "anomalies" || activeSection === "overview") && (
          <section className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Anomaly Events</p>
                <h3>异象事件管理</h3>
              </div>
              <div className="button-row">
                <button type="button" onClick={loadAnomalies}>{loading ? "同步中..." : "刷新"}</button>
                <button type="button" onClick={openCreateModal}>新增</button>
              </div>
            </div>

            <div className="table">
              <div className="table-row table-head">
                <span>编号</span>
                <span>事件</span>
                <span>区域</span>
                <span>等级</span>
                <span>状态</span>
                <span>操作</span>
              </div>
              {anomalies.map((item) => (
                <div className="table-row" key={item.id}>
                  <span>{item.code}</span>
                  <strong>{item.title}</strong>
                  <span>{item.city_zone}</span>
                  <span className={`level level-${String(item.danger_level).toLowerCase()}`}>{item.danger_level}</span>
                  <span>{statusText(item.status)}</span>
                  <span className="row-actions">
                    <button type="button" onClick={() => openEditModal(item)}>编辑</button>
                    <button type="button" onClick={() => handleDelete(item)}>删除</button>
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeSection === "characters" && (
          <section className="card-grid">
            {characters.map((item) => (
              <article className="profile-card" key={item.id}>
                <img className="profile-image" src={item.image} alt={item.name} />
                <span>{item.tag}</span>
                <h3>{item.name}</h3>
                <p>{item.role}</p>
                <strong>信赖度 {item.trust}%</strong>
                <button type="button" onClick={() => openCharacter(item)}>查看档案</button>
              </article>
            ))}
          </section>
        )}

        {activeSection === "character-detail" && selectedCharacter && (
          <section className="detail-layout">
            <article className="panel detail-hero">
              <img className="detail-image" src={selectedCharacter.image} alt={selectedCharacter.name} />
              <div>
                <p className="eyebrow">Character Archive</p>
                <h2>{selectedCharacter.fullName}</h2>
                <p>{selectedCharacter.summary}</p>
                <div className="button-row">
                  <button type="button" onClick={() => goSection("characters")}>返回角色列表</button>
                  <button type="button" onClick={() => notify(`已标记 ${selectedCharacter.name} 为重点运营角色`)}>
                    标记重点
                  </button>
                </div>
              </div>
            </article>
            <article className="panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Operations</p>
                  <h3>后台可管理事项</h3>
                </div>
                <span className="user-pill">{selectedCharacter.source}</span>
              </div>
              <div className="task-list">
                {selectedCharacter.operations.map((item) => (
                  <div className="task-item" key={item}>
                    <strong>{item}</strong>
                    <button type="button" onClick={() => notify(`已处理：${item}`)}>处理</button>
                  </div>
                ))}
              </div>
            </article>
          </section>
        )}

        {activeSection === "commissions" && (
          <section className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Commissions</p>
                <h3>委托任务</h3>
              </div>
            </div>
            <div className="task-list">
              {commissions.map((item) => (
                <article className="task-item" key={item.title}>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.owner} / {item.progress}</p>
                  </div>
                  <button type="button" onClick={() => completeCommission(item.title)}>处理</button>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeSection === "events" && (
          <section className="card-grid">
            {poolEvents.map((item) => (
              <article className="profile-card pool-card" key={item.id}>
                <span>{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.featured}</p>
                <strong>{item.status}</strong>
                <button type="button" onClick={() => openPool(item)}>查看活动详情</button>
              </article>
            ))}
          </section>
        )}

        {activeSection === "pool-detail" && selectedPool && (
          <section className="detail-layout">
            <article className="panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Pool Event</p>
                  <h2>{selectedPool.title}</h2>
                </div>
                <span className="api-pill">{selectedPool.status}</span>
              </div>
              <div className="debug-info">
                <p><strong>类型：</strong>{selectedPool.type}</p>
                <p><strong>主推内容：</strong>{selectedPool.featured}</p>
                <p><strong>活动时间：</strong>{selectedPool.period}</p>
                <p><strong>资料来源：</strong>{selectedPool.source}</p>
              </div>
            </article>
            <article className="panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Event Brief</p>
                  <h3>运营说明</h3>
                </div>
                <button type="button" onClick={() => goSection("events")}>返回活动列表</button>
              </div>
              <p className="detail-text">{selectedPool.summary}</p>
              <div className="task-list">
                {selectedPool.rules.map((rule) => (
                  <div className="task-item" key={rule}>
                    <strong>{rule}</strong>
                    <button type="button" onClick={() => notify(`已记录活动规则：${rule}`)}>记录</button>
                  </div>
                ))}
              </div>
            </article>
          </section>
        )}

        {activeSection === "notices" && (
          <section className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Notices</p>
                <h3>公告发布</h3>
              </div>
            </div>
            <div className="task-list">
              {notices.map((item) => (
                <article className="task-item" key={item}>
                  <strong>{item}</strong>
                  <button type="button" onClick={() => publishNotice(item)}>发布</button>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeSection === "backend" && <BackendDebugPage token={token} onNotify={notify} />}

        {activeSection === "logs" && (
          <section className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Operation Logs</p>
                <h3>操作日志</h3>
              </div>
              <button type="button" onClick={() => setLogs([])}>清空</button>
            </div>
            <div className="log-list">
              {logs.length === 0 ? <p>暂无日志</p> : logs.map((item, index) => <p key={`${item}-${index}`}>{item}</p>)}
            </div>
          </section>
        )}
      </main>

      {modalMode && (
        <div className="modal-backdrop">
          <form className="modal-card" onSubmit={handleSubmit}>
            <div className="panel-header">
              <h3>{modalMode === "edit" ? "编辑异象事件" : "新建异象事件"}</h3>
              <button type="button" onClick={() => setModalMode("")}>关闭</button>
            </div>
            <label>
              <span>编号</span>
              <input value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value })} />
            </label>
            <label>
              <span>事件名称</span>
              <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
            </label>
            <label>
              <span>城市区域</span>
              <input value={form.city_zone} onChange={(event) => setForm({ ...form, city_zone: event.target.value })} />
            </label>
            <div className="form-grid">
              <label>
                <span>风险等级</span>
                <select value={form.danger_level} onChange={(event) => setForm({ ...form, danger_level: event.target.value })}>
                  <option value="S">S</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
              </label>
              <label>
                <span>状态</span>
                <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                  <option value="tracking">追踪中</option>
                  <option value="pending">待派遣</option>
                  <option value="processing">处理中</option>
                  <option value="closed">已归档</option>
                </select>
              </label>
            </div>
            <label>
              <span>说明</span>
              <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            </label>
            <button className="primary-action" type="submit">保存</button>
          </form>
        </div>
      )}

      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}
