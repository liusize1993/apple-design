import { useState } from "react";
import type { ReactNode } from "react";
import { API } from "./api";

/* Shared documentation building blocks, antd style: live demo, code, API. */

export function DemoBlock({ title, desc, code, children }: {
  title: string;
  desc?: string;
  code: string;
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <section className="doc-demo">
      <div className="doc-demo-live">{children}</div>
      <div className="doc-demo-meta">
        <h3>{title}</h3>
        {desc ? <p>{desc}</p> : null}
        <div className="doc-demo-actions">
          <button type="button" className="doc-code-action"
            aria-expanded={showCode} onClick={() => setShowCode(!showCode)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
              className={showCode ? "doc-chevron doc-chevron-open" : "doc-chevron"}>
              <path d="m9 6 6 6-6 6" />
            </svg>
            {showCode ? "收起代码" : "查看代码"}
          </button>
          <button type="button" className="doc-code-action" onClick={copy}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="11" height="11" rx="2.5" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            {copied ? "已复制" : "复制代码"}
          </button>
        </div>
      </div>
      {showCode ? <pre className="doc-code"><code>{code}</code></pre> : null}
    </section>
  );
}

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); } catch { /* clipboard unavailable */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className="doc-code-wrap">
      <button type="button" className="doc-code-action doc-code-copy" onClick={copy}>
        {copied ? "已复制" : "复制"}
      </button>
      <pre className="doc-code"><code>{code}</code></pre>
    </div>
  );
}

export function ApiTables({ slug }: { slug: string }) {
  const doc = API[slug];
  if (!doc) return null;
  return (
    <>
      <h2 className="doc-h2">API</h2>
      <h3 className="doc-h3">入参</h3>
      <div className="doc-table-card">
        <div className="doc-table-scroll">
          <table className="doc-table">
            <thead>
              <tr><th>参数</th><th>类型</th><th>默认值</th><th>必填</th><th>说明</th></tr>
            </thead>
            <tbody>
              {doc.props.map((row) => (
                <tr key={row[0]}>
                  <td><code>{row[0]}</code></td>
                  <td><code>{row[1]}</code></td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                  <td>{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <h3 className="doc-h3">出参</h3>
      {doc.events.length === 0 ? (
        <p className="doc-text">无</p>
      ) : (
        <div className="doc-table-card">
          <div className="doc-table-scroll">
            <table className="doc-table">
              <thead>
                <tr><th>事件</th><th>载荷</th><th>说明</th></tr>
              </thead>
              <tbody>
                {doc.events.map((row) => (
                  <tr key={row[0]}>
                    <td><code>{row[0]}</code></td>
                    <td><code>{row[1]}</code></td>
                    <td>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}

export function ComponentPage({ slug, title, desc, children }: {
  slug: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <article className="doc-page">
      <h1 className="doc-h1">{title}</h1>
      <p className="doc-lead">{desc}</p>
      <h2 className="doc-h2">代码演示</h2>
      {children}
      <ApiTables slug={slug} />
    </article>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="doc-row">{children}</div>;
}
