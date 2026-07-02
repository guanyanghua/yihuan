import { useState } from "react";

import { createAnomaly, listAnomalies } from "../services/anomalyApi.js";
import { getCurrentUser } from "../services/authApi.js";
import { API_BASE_URL, getHealth } from "../services/api.js";

export function BackendDebugPage({ token, onNotify }) {
  const [healthResult, setHealthResult] = useState("");
  const [meResult, setMeResult] = useState("");
  const [anomalyResult, setAnomalyResult] = useState("");
  const [loading, setLoading] = useState("");

  async function runCheck(label, action, setResult) {
    setLoading(label);
    try {
      const result = await action();
      const text = JSON.stringify(result, null, 2);
      setResult(text);
      onNotify(`${label} 成功`);
    } catch (error) {
      const text = `状态：${error.status ?? "网络错误"}\n${error.message}`;
      setResult(text);
      onNotify(`${label} 失败`);
    } finally {
      setLoading("");
    }
  }

  function testHealth() {
    runCheck("健康检查", getHealth, setHealthResult);
  }

  function testMe() {
    runCheck("当前用户", () => getCurrentUser(token), setMeResult);
  }

  function testListAnomalies() {
    runCheck("查询异象", () => listAnomalies(token), setAnomalyResult);
  }

  function testCreateAnomaly() {
    const now = Date.now().toString().slice(-5);
    runCheck(
      "新增异象",
      () =>
        createAnomaly(token, {
          code: `AE-${now}`,
          title: "联调测试异象",
          city_zone: "后端联调区",
          danger_level: "B",
          status: "tracking",
          description: "这个数据由前端后端联调页面创建。",
        }),
      setAnomalyResult,
    );
  }

  return (
    <section className="debug-grid">
      <article className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Connection</p>
            <h3>后端连接信息</h3>
          </div>
        </div>
        <div className="debug-info">
          <p><strong>后端地址：</strong>{API_BASE_URL}</p>
          <p><strong>Token：</strong>{token ? "已存在" : "不存在"}</p>
          <p><strong>说明：</strong>健康检查不需要登录；当前用户和异象接口需要 token。</p>
        </div>
      </article>

      <article className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">GET /api/health</p>
            <h3>健康检查</h3>
          </div>
          <button type="button" onClick={testHealth} disabled={loading === "健康检查"}>
            测试
          </button>
        </div>
        <pre className="debug-output">{healthResult || "还没有测试"}</pre>
      </article>

      <article className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">GET /api/auth/me</p>
            <h3>当前登录用户</h3>
          </div>
          <button type="button" onClick={testMe} disabled={loading === "当前用户"}>
            测试
          </button>
        </div>
        <pre className="debug-output">{meResult || "还没有测试"}</pre>
      </article>

      <article className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">/api/anomalies</p>
            <h3>异象接口联调</h3>
          </div>
          <div className="button-row">
            <button type="button" onClick={testListAnomalies} disabled={loading === "查询异象"}>
              查询
            </button>
            <button type="button" onClick={testCreateAnomaly} disabled={loading === "新增异象"}>
              新增测试数据
            </button>
          </div>
        </div>
        <pre className="debug-output">{anomalyResult || "还没有测试"}</pre>
      </article>
    </section>
  );
}
