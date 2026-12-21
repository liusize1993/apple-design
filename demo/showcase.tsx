import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  Alert, AmountText, Avatar, Badge, Button, Card, Checkbox, EmptyState,
  FingerMark, Input, List, Loading, NumberInput, PercentText, PositionBar,
  PriceText, ProbabilityCard, Progress, RiskBanner, SearchField, Segmented,
  Select, SignalBadge, Skeleton, Sparkline, Table, Tabs, Tag, Toggle,
  Toolbar, YangGauge,
} from "../src";
import type { TableColumn } from "../src";

/* Approved showcase home. Borrows the DawnUI composition skeleton
   (bento hero, numbered component grid, app-combination cards) with
   original content and strict iOS anatomy. Detail pages keep the
   live demos, code and API tables; grid cards link into them.
   Example data only, no holdings, no algorithm values. */

/** Component category shown in the filter track. */
type Category = "foundation" | "market" | "decision";

/** Filter value, including the all-components view. */
type Filter = "all" | Category;

/** One component card in the showcase grid. */
interface ShowcaseEntry {
  /** Hash-route slug of the existing detail page. */
  slug: string;
  /** English component name, plain, no prefix. */
  en: string;
  /** Chinese component name. */
  zh: string;
  /** Category the card belongs to. */
  category: Category;
  /** Live miniature preview. Must fit its stage at phone width. */
  preview: ReactNode;
}

/** Small inline icon set for mock previews of floating components. */
function MockIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICON = {
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  grid: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
  radar: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.3",
  bolt: "M13 2 5 13h5l-1 9 8-11h-5z",
  check: "m5 12.5 4.5 4.5L19 7.5",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z M10 21a2.2 2.2 0 0 0 4 0",
};

/** Miniature table rows for the Table preview. */
interface PreviewRow {
  /** Sector name. */
  name: string;
  /** Signed percent change, red up and green down. */
  change: number;
}

const PREVIEW_ROWS: PreviewRow[] = [
  { name: "电力", change: 2.84 },
  { name: "半导体材料", change: 1.92 },
  { name: "旅游酒店", change: -0.86 },
];

const PREVIEW_COLUMNS: TableColumn<PreviewRow>[] = [
  { key: "name", title: "板块", priority: "primary" },
  {
    key: "change", title: "涨幅", align: "right", priority: "primary",
    render: (row) => <PercentText value={row.change} />,
  },
];

/* Floating-layer components render fixed overlays, so their grid
   previews are static miniature replicas. The detail pages carry
   the real interactive versions. */
const ENTRIES: ShowcaseEntry[] = [
  {
    slug: "button", en: "Button", zh: "按钮", category: "foundation",
    preview: (
      <div className="show-preview-row">
        <Button>确认</Button>
        <Button variant="secondary">取消</Button>
      </div>
    ),
  },
  {
    slug: "card", en: "Card", zh: "卡片", category: "foundation",
    preview: (
      <Card title="今日概览" subtitle="示例数据" className="show-preview-wide">
        内容实底，玻璃只上浮层。
      </Card>
    ),
  },
  {
    slug: "list", en: "List", zh: "列表", category: "foundation",
    preview: (
      <List className="show-preview-wide" items={[
        { id: "a", title: "电力", subtitle: "示例板块", trailing: <PercentText value={2.84} /> },
        { id: "b", title: "旅游酒店", subtitle: "示例板块", trailing: <PercentText value={-0.86} /> },
      ]} />
    ),
  },
  {
    slug: "segmented", en: "Segmented", zh: "分段器", category: "foundation",
    preview: (
      <Segmented defaultValue="week" items={[
        { value: "day", label: "日" },
        { value: "week", label: "周" },
        { value: "month", label: "月" },
      ]} />
    ),
  },
  {
    slug: "tabs", en: "Tabs", zh: "页签", category: "foundation",
    preview: (
      <Tabs defaultValue="a" items={[
        { value: "a", label: "概览", content: <p className="show-preview-note">概览内容示例</p> },
        { value: "b", label: "明细", content: <p className="show-preview-note">明细内容示例</p> },
      ]} />
    ),
  },
  {
    slug: "search-field", en: "SearchField", zh: "搜索框", category: "foundation",
    preview: <SearchField placeholder="搜索股票、板块" className="show-preview-wide" />,
  },
  {
    slug: "input", en: "Input", zh: "输入框", category: "foundation",
    preview: <Input label="名称" placeholder="输入名称" className="show-preview-wide" />,
  },
  {
    slug: "toggle", en: "Toggle", zh: "开关", category: "foundation",
    preview: <Toggle label="盘中提醒" defaultValue />,
  },
  {
    slug: "checkbox", en: "Checkbox", zh: "复选框", category: "foundation",
    preview: (
      <div className="show-preview-stack">
        <Checkbox label="只看自选" defaultValue />
        <Checkbox label="隐藏停牌" />
      </div>
    ),
  },
  {
    slug: "tag", en: "Tag", zh: "标签", category: "foundation",
    preview: (
      <div className="show-preview-row">
        <Tag tone="up">强势</Tag>
        <Tag tone="warning">观察</Tag>
        <Tag tone="down">弱势</Tag>
      </div>
    ),
  },
  {
    slug: "badge", en: "Badge", zh: "角标", category: "foundation",
    preview: (
      <div className="show-preview-row">
        <Badge value={3} tone="danger"><span className="show-preview-icon"><MockIcon d={ICON.bell} /></span></Badge>
        <Badge value={12} />
      </div>
    ),
  },
  {
    slug: "avatar", en: "Avatar", zh: "头像", category: "foundation",
    preview: (
      <div className="show-preview-row">
        <Avatar name="豆包" size="sm" />
        <Avatar name="研究" size="sm" />
        <Avatar name="复核" size="sm" />
      </div>
    ),
  },
  {
    slug: "progress", en: "Progress", zh: "进度条", category: "foundation",
    preview: <Progress label="任务进度" value={72} showValue className="show-preview-wide" />,
  },
  {
    slug: "skeleton", en: "Skeleton", zh: "骨架屏", category: "foundation",
    preview: <span className="show-preview-wide"><Skeleton lines={3} /></span>,
  },
  {
    slug: "empty-state", en: "EmptyState", zh: "空状态", category: "foundation",
    preview: <EmptyState title="暂无内容" description="有新结果时显示在这里" size="sm" />,
  },
  {
    slug: "loading", en: "Loading", zh: "加载", category: "foundation",
    preview: <Loading label="加载中" />,
  },
  {
    slug: "toast", en: "Toast", zh: "轻提示", category: "foundation",
    preview: (
      <div className="show-mock-toast">
        <span className="show-mock-toast-dot" aria-hidden="true" />
        <span>已保存<strong>示例提示</strong></span>
      </div>
    ),
  },
  {
    slug: "alert", en: "Alert", zh: "提示条", category: "foundation",
    preview: <Alert title="注意波动" description="示例提示内容" tone="warning" className="show-preview-wide" />,
  },
  {
    slug: "app-shell", en: "AppShell", zh: "应用框架", category: "foundation",
    preview: (
      <div className="show-mock-shell" aria-hidden="true">
        <span className="show-mock-shell-side"><i data-on /><i /><i /></span>
        <span className="show-mock-shell-main"><i className="show-mock-bar" /><i className="show-mock-line" /><i className="show-mock-line show-mock-line-short" /></span>
      </div>
    ),
  },
  {
    slug: "sidebar", en: "Sidebar", zh: "侧边栏", category: "foundation",
    preview: (
      <div className="show-mock-sidebar" aria-hidden="true">
        <strong>潮汐</strong>
        <span data-on><MockIcon d={ICON.spark} />智能点金</span>
        <span><MockIcon d={ICON.grid} />市场全景</span>
        <span><MockIcon d={ICON.radar} />板块雷达</span>
      </div>
    ),
  },
  {
    slug: "tab-bar", en: "TabBar", zh: "底部导航", category: "foundation",
    preview: (
      <div className="show-mock-tabbar" aria-hidden="true">
        <span data-on><MockIcon d={ICON.spark} />点金</span>
        <span><MockIcon d={ICON.grid} />全景</span>
        <span><MockIcon d={ICON.radar} />雷达</span>
        <span><MockIcon d={ICON.bolt} />热点</span>
      </div>
    ),
  },
  {
    slug: "toolbar", en: "Toolbar", zh: "工具栏", category: "foundation",
    preview: (
      <Toolbar title="智能点金"
        leading={<Button variant="plain" size="sm">返回</Button>}
        actions={<Button variant="plain" size="sm">更多</Button>} />
    ),
  },
  {
    slug: "drawer", en: "Drawer", zh: "抽屉", category: "foundation",
    preview: (
      <div className="show-mock-sheet" aria-hidden="true">
        <i className="show-mock-handle" />
        <strong>板块详情</strong>
        <span>手机底部抽屉，桌面右侧面板</span>
      </div>
    ),
  },
  {
    slug: "dialog", en: "Dialog", zh: "弹窗", category: "foundation",
    preview: (
      <div className="show-mock-dialog" aria-hidden="true">
        <strong>确认示例</strong>
        <span>示例正文</span>
        <span className="show-mock-dialog-actions"><i>取消</i><i data-primary>确定</i></span>
      </div>
    ),
  },
  {
    slug: "table", en: "Table", zh: "表格", category: "foundation",
    preview: (
      <Table columns={PREVIEW_COLUMNS} data={PREVIEW_ROWS}
        rowKey={(row) => row.name} />
    ),
  },
  {
    slug: "menu", en: "Menu", zh: "菜单", category: "foundation",
    preview: (
      <div className="show-mock-menu" aria-hidden="true">
        <span>排序方式</span>
        <span data-on>涨幅优先<MockIcon d={ICON.check} /></span>
        <span>资金优先</span>
      </div>
    ),
  },
  {
    slug: "select", en: "Select", zh: "选择器", category: "foundation",
    preview: (
      <span className="show-preview-stack show-preview-center">
        <Select label="时间范围" defaultValue="3m" options={[
        { value: "1m", label: "近1月" },
        { value: "3m", label: "近3月" },
        { value: "6m", label: "近6月" },
        ]} />
      </span>
    ),
  },
  {
    slug: "number-input", en: "NumberInput", zh: "数字输入", category: "foundation",
    preview: <NumberInput defaultValue={20} min={0} max={100} />,
  },
  {
    slug: "tooltip", en: "Tooltip", zh: "文字提示", category: "foundation",
    preview: (
      <div className="show-mock-tooltip" aria-hidden="true">
        <span className="show-mock-tooltip-bubble">银手指只提示危险</span>
        <span className="show-mock-tooltip-target">银手指说明</span>
      </div>
    ),
  },
  {
    slug: "popover", en: "Popover", zh: "气泡面板", category: "foundation",
    preview: (
      <div className="show-mock-popover" aria-hidden="true">
        <strong>口径说明</strong>
        <span>数值由后端传入，组件只显示。</span>
      </div>
    ),
  },
  {
    slug: "price-text", en: "PriceText", zh: "价格", category: "market",
    preview: (
      <div className="show-preview-stack show-preview-center">
        <span className="show-preview-price"><PriceText value={18.42} change={1.42} /></span>
        <span className="show-preview-note">示例价格</span>
      </div>
    ),
  },
  {
    slug: "percent-text", en: "PercentText", zh: "涨跌幅", category: "market",
    preview: (
      <div className="show-preview-row show-preview-nums">
        <PercentText value={1.42} />
        <PercentText value={-1.08} />
      </div>
    ),
  },
  {
    slug: "amount-text", en: "AmountText", zh: "金额", category: "market",
    preview: (
      <div className="show-preview-stack show-preview-center">
        <span className="show-preview-price"><AmountText value={126000000} signed /></span>
        <span className="show-preview-note">主力净流入示例</span>
      </div>
    ),
  },
  {
    slug: "sparkline", en: "Sparkline", zh: "迷你走势", category: "market",
    preview: <Sparkline data={[3380, 3395, 3388, 3402, 3408, 3412]} width={180} height={48} />,
  },
  {
    slug: "signal-badge", en: "SignalBadge", zh: "状态徽标", category: "decision",
    preview: (
      <div className="show-preview-row">
        <SignalBadge state="observe" />
        <SignalBadge state="open" />
        <SignalBadge state="danger" />
      </div>
    ),
  },
  {
    slug: "yang-gauge", en: "YangGauge", zh: "阳谱仪表", category: "decision",
    preview: <YangGauge value={68} background="红背景" />,
  },
  {
    slug: "finger-mark", en: "FingerMark", zh: "金银手指", category: "decision",
    preview: (
      <div className="show-preview-stack">
        <FingerMark kind="gold2" detail="示例日期" />
        <FingerMark kind="silver" />
      </div>
    ),
  },
  {
    slug: "position-bar", en: "PositionBar", zh: "仓位条", category: "decision",
    preview: <PositionBar value={46} cap={80} label="示例总仓" />,
  },
  {
    slug: "risk-banner", en: "RiskBanner", zh: "风险横幅", category: "decision",
    preview: <RiskBanner>危险窗口示例，控制仓位。</RiskBanner>,
  },
  {
    slug: "probability-card", en: "ProbabilityCard", zh: "概率卡", category: "decision",
    preview: <ProbabilityCard value={72} detail="示例值" />,
  },
];

/** Category labels with live counts for the filter track. */
const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: `全部 ${ENTRIES.length}` },
  { value: "foundation", label: `基础 ${ENTRIES.filter((e) => e.category === "foundation").length}` },
  { value: "market", label: `行情 ${ENTRIES.filter((e) => e.category === "market").length}` },
  { value: "decision", label: `决策 ${ENTRIES.filter((e) => e.category === "decision").length}` },
];

/** Scrolls to a showcase section without touching the hash route. */
function scrollToId(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** One numbered component card. The whole card opens the detail page. */
function ComponentCard({ entry, index }: { entry: ShowcaseEntry; index: number }) {
  return (
    <article className="show-card show-component-card">
      <div className="show-stage" aria-hidden="true">
        <div className="show-stage-inner">{entry.preview}</div>
      </div>
      <div className="show-component-meta">
        <span className="show-component-index">{String(index + 1).padStart(2, "0")}</span>
        <a className="show-component-link" href={`#/${entry.slug}`}>
          <strong>{entry.zh}</strong>
          <span>{entry.en}</span>
        </a>
      </div>
    </article>
  );
}

/** Agent row used in the bento hero and the operations combination. */
function AgentRow({ name, task, state, tone }: {
  name: string;
  task: string;
  state: string;
  tone: "down" | "warning" | "neutral";
}) {
  return (
    <div className="show-agent-row">
      <Avatar name={name} size="sm" />
      <span className="show-agent-copy">
        <strong>{name}</strong>
        <small>{task}</small>
      </span>
      <Tag tone={tone === "neutral" ? undefined : tone}>{state}</Tag>
    </div>
  );
}

/** Approved showcase home page. */
export function ShowcasePage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENTRIES.filter((entry) => {
      if (filter !== "all" && entry.category !== filter) return false;
      if (!q) return true;
      return entry.en.toLowerCase().includes(q)
        || entry.zh.includes(q)
        || entry.slug.includes(q);
    });
  }, [filter, query]);

  const pickFilter = (next: string) => {
    setFilter(next as Filter);
    scrollToId("show-components");
  };

  return (
    <div className="show-page">
      <section className="show-hero">
        <h1 className="show-title">
          40 个组件
          <span>拼成好用的应用</span>
        </h1>
        <p className="show-lead">
          一套参数跑手机、平板、桌面。点开组件看演示、代码与入参出参。
        </p>
        <div className="show-hero-filter">
          <Segmented value={filter} onChange={pickFilter}
            items={FILTERS.map((f) => ({ value: f.value, label: f.label }))} />
        </div>

        <div className="show-bento">
          <article className="show-card show-bento-main">
            <div className="show-card-head">
              <span>上证指数<small>示例数据</small></span>
              <Tag tone="up">+0.42%</Tag>
            </div>
            <p className="show-bento-number">3,412.58</p>
            <Sparkline data={[3380, 3395, 3388, 3402, 3408, 3412, 3412.58]} width={520} height={72} />
            <div className="show-bento-metrics">
              <span><strong className="show-num-up">2,848</strong><small>上涨家数</small></span>
              <span><strong className="show-num-down">1,902</strong><small>下跌家数</small></span>
              <span><strong>68</strong><small>涨停家数</small></span>
            </div>
          </article>

          <article className="show-card show-bento-side">
            <div className="show-card-head">
              <span>智能体状态<small>示例</small></span>
              <Tag tone="warning">待确认</Tag>
            </div>
            <AgentRow name="研究" task="回测进行中" state="工作中" tone="down" />
            <AgentRow name="复核" task="等待确认结果" state="待确认" tone="warning" />
            <div className="show-bento-actions">
              <Button size="sm">确认</Button>
              <Button size="sm" variant="secondary">查看</Button>
            </div>
          </article>

          <article className="show-card show-bento-probability">
            <ProbabilityCard value={72} detail="示例值，后端计算" />
            <Progress label="示例进度" value={72} showValue size="sm" valueFormatter={(v) => `${v}%`} />
          </article>

          <article className="show-card show-bento-controls">
            <div className="show-card-head">
              <span>常用控件</span>
            </div>
            <div className="show-preview-row">
              <Button size="sm">主要动作</Button>
              <Button size="sm" variant="secondary">次要</Button>
            </div>
            <Segmented defaultValue="week" items={[
              { value: "day", label: "日" },
              { value: "week", label: "周" },
              { value: "month", label: "月" },
            ]} />
            <Toggle label="盘中提醒" defaultValue />
            <SearchField placeholder="搜索股票、板块" />
          </article>
        </div>
      </section>

      <section className="show-section" id="show-components">
        <h2 className="show-section-title">全部组件<span>点开看演示与代码</span></h2>
        <div className="show-tools">
          <SearchField placeholder="搜索组件" value={query}
            onChange={setQuery} onClear={() => setQuery("")} />
          <Segmented value={filter} onChange={(next) => setFilter(next as Filter)}
            items={FILTERS.map((f) => ({ value: f.value, label: f.label }))} />
        </div>
        {visible.length === 0 ? (
          <EmptyState title="没有匹配的组件" description="换个关键词试试" />
        ) : (
          <div className="show-grid">
            {visible.map((entry) => (
              <ComponentCard key={entry.slug} entry={entry}
                index={ENTRIES.indexOf(entry)} />
            ))}
          </div>
        )}
      </section>

      <section className="show-section" id="show-apps">
        <h2 className="show-section-title">应用组合<span>组件拼起来长这样</span></h2>

        <article className="show-app">
          <header className="show-app-head">
            <span className="show-component-index">01</span>
            <div>
              <h3>AI 工作台</h3>
              <p>简报、待确认、团队状态一屏看完</p>
            </div>
            <span className="show-app-tags">
              <Tag>Card</Tag><Tag>List</Tag><Tag>Avatar</Tag><Tag>SearchField</Tag>
            </span>
          </header>
          <div className="show-app-body">
            <div className="show-card show-app-brief">
              <div className="show-card-head">
                <span>晨间简报<small>示例</small></span>
                <Tag tone="down">已更新</Tag>
              </div>
              <p className="show-app-brief-text">
                今天三件事需要确认。两笔示例任务已完成，一项结果等你确认。
              </p>
              <div className="show-preview-row">
                <Button size="sm" variant="secondary">什么被卡住了</Button>
                <Button size="sm" variant="plain">阅读完整简报</Button>
              </div>
            </div>
            <div className="show-card">
              <div className="show-card-head">
                <span>团队状态</span>
                <Tag tone="down">3 个工作中</Tag>
              </div>
              <AgentRow name="研究" task="回测进行中" state="工作中" tone="down" />
              <AgentRow name="复核" task="等待确认结果" state="待确认" tone="warning" />
              <AgentRow name="整理" task="撰写示例稿件" state="工作中" tone="down" />
            </div>
            <div className="show-app-input" aria-hidden="true">
              <span>向工作台提问</span>
              <i>+</i>
            </div>
          </div>
        </article>

        <article className="show-app">
          <header className="show-app-head">
            <span className="show-component-index">02</span>
            <div>
              <h3>智能体运维</h3>
              <p>状态、进度、审批分工明确</p>
            </div>
            <span className="show-app-tags">
              <Tag>Progress</Tag><Tag>Tag</Tag><Tag>Button</Tag><Tag>List</Tag>
            </span>
          </header>
          <div className="show-app-body">
            <div className="show-card">
              <div className="show-card-head"><span>运行总览</span></div>
              <div className="show-bento-metrics">
                <span><strong>6</strong><small>运行中</small></span>
                <span><strong>2</strong><small>等待中</small></span>
                <span><strong>98%</strong><small>成功率</small></span>
                <span><strong>1</strong><small>异常</small></span>
              </div>
            </div>
            <div className="show-card">
              <div className="show-card-head">
                <span>任务队列</span>
                <Tag>示例数据</Tag>
              </div>
              <div className="show-agent-row">
                <span className="show-status-dot" data-tone="up" aria-hidden="true" />
                <span className="show-agent-copy"><strong>数据整理</strong><small>正在处理示例批次</small></span>
                <span className="show-agent-time">1分20秒</span>
              </div>
              <Progress value={64} size="sm" />
              <div className="show-agent-row">
                <span className="show-status-dot" data-tone="warning" aria-hidden="true" />
                <span className="show-agent-copy"><strong>结果复核</strong><small>等待审批后继续</small></span>
                <span className="show-agent-time">待审批</span>
              </div>
              <div className="show-bento-actions">
                <Button size="sm">批准</Button>
                <Button size="sm" variant="secondary">拒绝</Button>
              </div>
            </div>
          </div>
        </article>

        <article className="show-app">
          <header className="show-app-head">
            <span className="show-component-index">03</span>
            <div>
              <h3>智能点金</h3>
              <p>决策先行，数值由后端传入</p>
            </div>
            <span className="show-app-tags">
              <Tag>Sparkline</Tag><Tag>ProbabilityCard</Tag><Tag>PositionBar</Tag><Tag>Table</Tag>
            </span>
          </header>
          <div className="show-app-body">
            <div className="show-card show-app-brief">
              <div className="show-card-head">
                <span>大盘状态<small>示例</small></span>
                <SignalBadge state="observe" />
              </div>
              <ProbabilityCard value={72} detail="示例值，后端计算" />
              <Sparkline data={[3380, 3395, 3388, 3402, 3408, 3412]} width={520} height={64} />
              <div className="show-app-rows">
                <span>电力<PercentText value={2.84} /></span>
                <span>半导体材料<PercentText value={1.92} /></span>
                <span>旅游酒店<PercentText value={-0.86} /></span>
              </div>
            </div>
            <div className="show-card">
              <div className="show-card-head">
                <span>仓位与风险</span>
                <Tag tone="warning">示例</Tag>
              </div>
              <PositionBar value={46} cap={80} label="示例总仓" />
              <RiskBanner>危险窗口示例，控制仓位。</RiskBanner>
              <div className="show-bento-actions">
                <Button size="sm" onPress={() => { window.location.hash = "#/example"; }}>
                  打开智能点金示例
                </Button>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="show-section show-start">
        <h2 className="show-section-title">开始使用<span>安装与规范</span></h2>
        <div className="show-card show-start-card">
          <code>npm install @liusize1993/apple-design</code>
          <div className="show-preview-row">
            <Button onPress={() => { window.location.hash = "#/quick-start"; }}>快速上手</Button>
            <Button variant="secondary" onPress={() => { window.location.hash = "#/props-spec"; }}>入参规范</Button>
            <Button variant="secondary" onPress={() => { window.location.hash = "#/events-spec"; }}>出参规范</Button>
            <Button variant="secondary" onPress={() => { window.location.hash = "#/design-spec"; }}>设计规范</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
