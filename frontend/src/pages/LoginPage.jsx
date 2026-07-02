import { useState } from "react";

import cityBackground from "../assets/official/shouye.png";
import { login, register } from "../services/authApi.js";

export function LoginPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = isRegister
        ? { username, password, display_name: displayName }
        : { username, password };
      const result = isRegister ? await register(payload) : await login(payload);
      onLogin(result.access_token, result.user);
    } catch (requestError) {
      setError(requestError.message || (isRegister ? "注册失败" : "登录失败"));
    } finally {
      setLoading(false);
    }
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
    if (nextMode === "login") {
      setUsername("admin");
      setPassword("admin123");
      setDisplayName("");
    } else {
      setUsername("");
      setPassword("");
      setDisplayName("");
    }
  }

  return (
    <main className="auth-page">
      <section
        className="auth-visual auth-visual-image"
        style={{
          backgroundImage: `linear-gradient(120deg, rgba(16, 24, 39, 0.72), rgba(16, 24, 39, 0.34)), url(${cityBackground})`,
        }}
      >
        <div className="visual-copy">
          <p className="eyebrow">Neverness to Everness Admin Demo</p>
          <h1>异环运营控制台</h1>
          <p>管理海特洛都市中的异象事件、委托任务、角色档案、卡池活动和公告发布。</p>
        </div>
      </section>

      <section className="auth-card">
        <div className="auth-tabs">
          <button className={!isRegister ? "active" : ""} type="button" onClick={() => switchMode("login")}>
            登录
          </button>
          <button className={isRegister ? "active" : ""} type="button" onClick={() => switchMode("register")}>
            注册
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            <span>用户名</span>
            <input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="admin" />
          </label>

          {isRegister && (
            <label>
              <span>显示名称</span>
              <input
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="例如：异象管理员"
              />
            </label>
          )}

          <label>
            <span>密码</span>
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={isRegister ? "至少 6 位" : "admin123"}
              type="password"
            />
          </label>

          {error && <div className="error-box">{error}</div>}

          <button className="primary-action" type="submit" disabled={loading}>
            {loading ? "提交中..." : isRegister ? "注册并进入系统" : "进入控制台"}
          </button>

          <small>{isRegister ? "注册成功后会自动登录。" : "如果还没有账号，请先切换到注册。"}</small>
        </form>
      </section>
    </main>
  );
}
