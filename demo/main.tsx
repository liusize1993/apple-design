import { StrictMode, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import type { ComponentType } from "react";
import {
  AmountText, Button, Drawer, FingerMark, PercentText, PositionBar,
  PriceText, ProbabilityCard, RiskBanner, SearchField, Select, SignalBadge,
  Sparkline, Table, Tooltip, YangGauge,
} from "../src";
import type { SortState, TableColumn } from "../src";
import { CodeBlock, Row } from "./ui";
import {
  AlertPage, AvatarPage, BadgePage, ButtonPage, CardPage, CheckboxPage,
  EmptyStatePage, InputPage, ListPage, LoadingPage, ProgressPage,
  SearchFieldPage, SegmentedPage, SkeletonPage, TabsPage, TagPage,
  ToastPage, TogglePage,
} from "./foundation";
import {
  AppShellPage, DialogPage, DrawerPage, MenuPage, NumberInputPage,
  PopoverPage, SelectPage, SidebarPage, TabBarPage, TablePage, ToolbarPage,
  TooltipPage,
} from "./core";
import {
  AmountTextPage, FingerMarkPage, PercentTextPage, PositionBarPage,
  PriceTextPage, ProbabilityCardPage, RiskBannerPage, SignalBadgePage,
  SparklinePage, YangGaugePage,
} from "./market";
/* MiSans loads from CDN in index.html, subsetted woff2 with
   unicode-range so browsers download only the slices a page uses.
   Apple devices keep native SF/PingFang via the --ad-font stack. */
/* Library styles imported explicitly: the package sideEffects field
   lets bundlers drop the css imports inside src/index.ts. */
import "../src/tokens.css";
import "../src/core.css";
import "../src/foundation/foundation.css";
import "./demo.css";

/* Ant Design style documentation site. Hash routing keeps GitHub Pages
   working without server rewrites. Example data only. */

interface NavEntry {
  slug: string;
  label: string;
  icon: string;
  page: ComponentType;
}

interface NavGroup {
  title: string;
  entries: NavEntry[];
}

/* Small SF-symbol-like inline icons, stroke style, currentColor. */
const ICON_PATHS: Record<string, string> = {
  intro: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 7.5v.3",
  bolt: "M13 2 5 13h5l-1 9 8-11h-5z",
  sliders: "M5 7h9 M18 7h1 M5 12h3 M12 12h7 M5 17h11 M20 17h-1 M16 5v4 M10 10v4 M18 15v4",
  events: "M5 19 19 5 M10 5h9v9",
  palette: "M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3.5 3H15a2.5 2.5 0 0 0-1.8 4.2c.5.8-.2 1.8-1.2 1.8z M7.5 10h.3 M11 7h.3 M15.5 9h.3",
  button: "M4 8h16a4 4 0 0 1 0 8H4a4 4 0 0 1 0-8z",
  card: "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z M4 10h16",
  list: "M9 6h11 M9 12h11 M9 18h11 M4.5 6h.3 M4.5 12h.3 M4.5 18h.3",
  segmented: "M4 8h16v8H4z M9.3 8v8 M14.7 8v8",
  tabs: "M4 7h6l2 3h8v9H4z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M16.5 16.5 21 21",
  input: "M4 6h16v12H4z M8 10v4 M11 15h5",
  toggle: "M3 8h18a4 4 0 0 1 0 8H3a4 4 0 0 1 0-8z M16.5 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  checkbox: "M5 4h14v16H5z M8.5 12.5l2.5 2.5 4.5-5.5",
  tag: "M4 4h7l9 9-7 7-9-9z M8 8h.3",
  badge: "M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z M10 21a2.2 2.2 0 0 0 4 0",
  avatar: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M5 20c1.2-3.2 3.8-4.5 7-4.5s5.8 1.3 7 4.5",
  progress: "M4 10h16v4H4z M4 10h9v4H4z",
  skeleton: "M4 5h16 M4 10h10 M4 15h13 M4 20h7",
  empty: "M4 13h5l1.5 2h3L15 13h5v6H4z M4 13l2-8h12l2 8",
  loading: "M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2.1 2.1 M16.3 16.3l2.1 2.1 M18.4 5.6l-2.1 2.1 M7.7 16.3l-2.1 2.1",
  toast: "M5 5h14v10H9l-4 4z",
  alert: "M12 4 21 20H3z M12 10v4 M12 17.2v.3",
  shell: "M4 4h16v16H4z M4 9h16 M9 9v11",
  sidebar: "M4 4h16v16H4z M9 4v16 M6.5 8h.3 M6.5 12h.3",
  tabbar: "M4 15h16v5H4z M7.5 17.5h.3 M12 17.5h.3 M16.5 17.5h.3 M5 10h14",
  toolbar: "M4 5h16v5H4z M7 7.5h.3 M17 7.5h.3 M6 15h12 M6 19h8",
  drawer: "M4 4h16v16H4z M15 4v16 M11 9l-3 3 3 3",
  dialog: "M7 6h10v12H7z M4 4h16v16H4z",
  table: "M4 5h16v14H4z M4 10h16 M4 15h16 M10 5v14 M16 5v14",
  menu: "M5 7h14 M5 12h14 M5 17h14",
  select: "M4 6h16v12H4z M9 10l3 3 3-3",
  number: "M9 4 7 20 M17 4l-2 16 M4 9h17 M3 15h17",
  tooltip: "M5 5h14v9H12l-3 3v-3H5z M9 9.5h6",
  popover: "M5 7h14v10H5z M12 7l-2-3h4z M9 12h.3 M12 12h.3 M15 12h.3",
  price: "M7 4l5 6 5-6 M12 10v10 M8 13h8 M8 16.5h8",
  percent: "M18 5 6 19 M7.5 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M16.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  amount: "M5 8a7 3 0 0 1 14 0v8a7 3 0 0 1-14 0z M5 8a7 3 0 0 0 14 0 M5 12a7 3 0 0 0 14 0",
  sparkline: "M3 17l5-6 4 3 6-8 3 4 M3 21h18",
  signal: "M6 21V4 M6 5h11l-2.5 3.5L17 12H6",
  gauge: "M4 18a8 8 0 0 1 16 0 M12 18l4-6 M12 18h.3",
  finger: "M9 21v-8a2 2 0 0 1 4 0V6a1.8 1.8 0 0 1 3.6 0v7 M9 13l-2.8-2.2a1.8 1.8 0 0 0-2.6 2.4L7 18c1 2 2.6 3 5 3h1c3 0 5-2 5-5v-3",
  position: "M4 8h16 M4 16h16 M9 5v6 M15 13v6",
  risk: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M12 8v5 M12 16.2v.3",
  probability: "M12 12V4a8 8 0 1 0 8 8z M14 3.5A8 8 0 0 1 20.5 10H14z",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  grid: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
  doc: "M7 3h7l4 4v14H7z M14 3v4h4",
  chart: "M4 20V10 M10 20V4 M16 20v-8 M21 20H3",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.3",
};
function NavIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name] ?? ICON_PATHS.grid} />
    </svg>
  );
}

function IntroPage() {
  return (
    <article className="doc-page">
      <h1 className="doc-h1">Apple Design</h1>
      <p className="doc-lead">
        手机、平板、桌面通用的一套 React 组件。一个组件，一套参数，
        形态差异在组件内部处理，不分移动版与桌面版入口。
      </p>
      <h2 className="doc-h2">特点</h2>
      <div className="doc-grouped">
        {[
          ["grid", "纯名字组件", "无前缀，如 Button、Card、Drawer、Table"],
          ["sliders", "一套参数", "同一份代码跑手机与桌面，形态自动切换"],
          ["spark", "浅色默认", "深色只预留语义令牌，切换不改组件代码"],
          ["chart", "红涨绿跌", "带正负号，颜色不单独传达信息"],
          ["doc", "玻璃浮层", "导航与弹窗用玻璃，内容卡片实底"],
          ["target", "算法在后端", "基础组件公开，组件只渲染传入的值"],
        ].map(([icon, title, sub]) => (
          <div className="doc-grouped-row" key={title}>
            <span className="doc-grouped-icon"><NavIcon name={icon} /></span>
            <span>{title}<small>{sub}</small></span>
          </div>
        ))}
      </div>
      <h2 className="doc-h2">组件总览</h2>
      <p className="doc-text">
        共 40 个组件。基础组件 30 个，行情组件 4 个，决策组件 6 个。
        左侧导航逐个查看演示、代码与 API。
      </p>
      <Row>
        <Button onPress={() => { window.location.hash = "#/quick-start"; }}>快速上手</Button>
        <Button variant="secondary" onPress={() => { window.location.hash = "#/button"; }}>看 Button</Button>
        <Button variant="plain" onPress={() => { window.location.hash = "#/example"; }}>智能点金示例</Button>
      </Row>
    </article>
  );
}

function QuickStartPage() {
  return (
    <article className="doc-page">
      <h1 className="doc-h1">快速上手</h1>
      <p className="doc-lead">安装、引入样式、写第一个页面。</p>
      <h2 className="doc-h2">安装</h2>
      <CodeBlock code="npm install @liusize1993/apple-design" />
      <h2 className="doc-h2">引入</h2>
      <CodeBlock code={`import { AppShell, Sidebar, TabBar, Drawer, Table } from "@liusize1993/apple-design";
import "@liusize1993/apple-design/style.css";`} />
      <h2 className="doc-h2">最小示例</h2>
      <p className="doc-text">同一份 JSX 跑手机与桌面，抽屉形态自动切换。</p>
      <CodeBlock code={`import { useState } from "react";
import { Button, Drawer } from "@liusize1993/apple-design";
import "@liusize1993/apple-design/style.css";

export function Page() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onPress={() => setOpen(true)}>打开抽屉</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="板块详情">
        示例内容
      </Drawer>
    </>
  );
}`} />
      <h2 className="doc-h2">形态判定</h2>
      <p className="doc-text">
        AppShell 按容器宽度判定 compact 与 regular，不看设备型号，
        不用构建时标记。预览或测试时可用 form 手动指定。
      </p>
      <CodeBlock code={`<AppShell form="auto">页面内容</AppShell>`} />
    </article>
  );
}

function PropsSpecPage() {
  return (
    <article className="doc-page">
      <h1 className="doc-h1">入参规范</h1>
      <p className="doc-lead">一个功能一个名字，手机桌面完全一致。</p>
      <ul className="doc-list">
        <li>参数名小驼峰，如 defaultValue、onSortChange</li>
        <li>布尔状态用状态词，如 open、disabled、selected、loading</li>
        <li>值统一叫 value，默认值统一叫 defaultValue</li>
        <li>受控与非受控都支持</li>
        <li>size 只用 sm、md、lg 三档</li>
        <li>variant 只用 primary、secondary、plain、destructive</li>
        <li>tone 只用 neutral、up、down、warning、danger</li>
        <li>必填参数在类型注释标明，其余都有文档化默认值</li>
        <li>内容插槽统一叫 children、header、footer、actions</li>
        <li>参数名不带平台名，字段重要性用 priority 表达</li>
      </ul>
    </article>
  );
}

function EventsSpecPage() {
  return (
    <article className="doc-page">
      <h1 className="doc-h1">出参规范</h1>
      <p className="doc-lead">组件不改外部数据，只通过事件通知页面。</p>
      <ul className="doc-list">
        <li>事件名是 on 加动作，如 onChange、onClose、onSelect</li>
        <li>简单事件直接返回新值</li>
        <li>复杂事件返回一个对象，如排序返回 key 与 direction</li>
        <li>关闭事件返回原因，区分 mask、escape、button、swipe</li>
        <li>数据归页面持有，组件只渲染与通知</li>
        <li>异步失败用 loading 入参与重试事件配合</li>
      </ul>
    </article>
  );
}

function DesignSpecPage() {
  return (
    <article className="doc-page">
      <h1 className="doc-h1">设计规范</h1>
      <p className="doc-lead">遵循 Apple 人机界面规范，数值走语义令牌。</p>
      <ul className="doc-list">
        <li>颜色只走语义令牌，组件不写死色值</li>
        <li>浅色默认，深色预留在令牌里，启用只切 data-theme</li>
        <li>红涨绿跌带正负号，颜色不单独传达信息</li>
        <li>玻璃只上导航、工具栏、抽屉、弹窗、菜单、气泡面板</li>
        <li>内容卡片实底</li>
        <li>手机触控目标至少 44px，桌面有悬停与键盘焦点</li>
        <li>形态按容器宽度运行时判定，无构建时平台标记</li>
        <li>尊重减弱动态与减弱透明度设置</li>
      </ul>
    </article>
  );
}

interface SectorRow {
  name: string;
  change: number;
  fund: number;
  limitUp: number;
  leader: string;
  spark: number[];
}

const SECTORS: SectorRow[] = [
  { name: "电力", change: 2.84, fund: 1160000000, limitUp: 9, leader: "示例股份", spark: [1, 1.4, 1.2, 1.9, 2.4, 2.84] },
  { name: "半导体材料", change: 1.92, fund: 680000000, limitUp: 5, leader: "示例科技", spark: [0.4, 0.9, 0.7, 1.3, 1.6, 1.92] },
  { name: "旅游酒店", change: -0.86, fund: -320000000, limitUp: 1, leader: "示例旅游", spark: [0.6, 0.2, -0.1, -0.5, -0.7, -0.86] },
];

const COLUMNS: TableColumn<SectorRow>[] = [
  { key: "name", title: "板块", priority: "primary" },
  {
    key: "change", title: "涨幅", align: "right", sortable: true, priority: "primary",
    render: (row) => <PercentText value={row.change} />,
  },
  {
    key: "fund", title: "主力净流入", align: "right", sortable: true, priority: "secondary",
    render: (row) => <AmountText value={row.fund} signed />,
  },
  { key: "limitUp", title: "涨停家数", align: "right", priority: "secondary" },
  { key: "leader", title: "领涨股", priority: "detail" },
  {
    key: "spark", title: "分时", align: "right", priority: "detail",
    render: (row) => <Sparkline data={row.spark} />,
  },
];

function ExamplePage() {
  const [sort, setSort] = useState<SortState>({ key: "change", direction: "desc" });
  const [rows, setRows] = useState(SECTORS);
  const [range, setRange] = useState("3m");
  const applySort = (next: SortState) => {
    setSort(next);
    const sorted = [...rows].sort((a, b) => {
      const av = a[next.key as keyof SectorRow] as number;
      const bv = b[next.key as keyof SectorRow] as number;
      return next.direction === "asc" ? av - bv : bv - av;
    });
    setRows(sorted);
  };
  return (
    <article className="doc-page">
      <p className="doc-text">示例数据，数值由后端传入，组件只负责显示。</p>
      <h1 className="doc-h1">智能点金</h1>
      <section className="doc-example-card doc-example-decision">
        <div>
          <SignalBadge state="observe" detail="总仓上限 20%" />
          <p className="doc-text">短线空头，中线多头。翻转条件示例：阳谱站上中枢且量能放大。</p>
          <PositionBar value={18} cap={20} label="示例总仓" />
          <Row>
            <FingerMark kind="gold2" detail="示例日期" />
            <Tooltip label="银手指出现时只提示危险">
              <span className="doc-hint">银手指说明</span>
            </Tooltip>
          </Row>
        </div>
        <ProbabilityCard value={62} detail="示例值，后端计算" />
      </section>
      <RiskBanner>危险窗口示例：未来两日波动放大，控制仓位。</RiskBanner>
      <section className="doc-example-card">
        <YangGauge value={89.5} background="红背景" />
        <Row>
          <span>上证指数 <PriceText value={3412.36} change={0.42} /></span>
          <PercentText value={0.42} />
          <Sparkline data={[3380, 3395, 3388, 3402, 3408, 3412]} width={110} height={36} />
          <Select label="时间范围示例" value={range} onChange={setRange} options={[
            { value: "1m", label: "近1月" },
            { value: "2m", label: "近2月" },
            { value: "3m", label: "近3月" },
            { value: "6m", label: "近6月" },
          ]} />
        </Row>
      </section>
      <h2 className="doc-h2">热门板块</h2>
      <Table columns={COLUMNS} data={rows} rowKey={(row) => row.name}
        sort={sort} onSortChange={applySort} />
    </article>
  );
}

const GROUPS: NavGroup[] = [
  {
    title: "开始",
    entries: [
      { slug: "intro", icon: "intro", label: "介绍", page: IntroPage },
      { slug: "quick-start", icon: "bolt", label: "快速上手", page: QuickStartPage },
      { slug: "props-spec", icon: "sliders", label: "入参规范", page: PropsSpecPage },
      { slug: "events-spec", icon: "events", label: "出参规范", page: EventsSpecPage },
      { slug: "design-spec", icon: "palette", label: "设计规范", page: DesignSpecPage },
    ],
  },
  {
    title: "基础组件",
    entries: [
      { slug: "button", icon: "button", label: "Button 按钮", page: ButtonPage },
      { slug: "card", icon: "card", label: "Card 卡片", page: CardPage },
      { slug: "list", icon: "list", label: "List 列表", page: ListPage },
      { slug: "segmented", icon: "segmented", label: "Segmented 分段器", page: SegmentedPage },
      { slug: "tabs", icon: "tabs", label: "Tabs 页签", page: TabsPage },
      { slug: "search-field", icon: "search", label: "SearchField 搜索框", page: SearchFieldPage },
      { slug: "input", icon: "input", label: "Input 输入框", page: InputPage },
      { slug: "toggle", icon: "toggle", label: "Toggle 开关", page: TogglePage },
      { slug: "checkbox", icon: "checkbox", label: "Checkbox 复选框", page: CheckboxPage },
      { slug: "tag", icon: "tag", label: "Tag 标签", page: TagPage },
      { slug: "badge", icon: "badge", label: "Badge 角标", page: BadgePage },
      { slug: "avatar", icon: "avatar", label: "Avatar 头像", page: AvatarPage },
      { slug: "progress", icon: "progress", label: "Progress 进度条", page: ProgressPage },
      { slug: "skeleton", icon: "skeleton", label: "Skeleton 骨架屏", page: SkeletonPage },
      { slug: "empty-state", icon: "empty", label: "EmptyState 空状态", page: EmptyStatePage },
      { slug: "loading", icon: "loading", label: "Loading 加载", page: LoadingPage },
      { slug: "toast", icon: "toast", label: "Toast 轻提示", page: ToastPage },
      { slug: "alert", icon: "alert", label: "Alert 提示条", page: AlertPage },
      { slug: "app-shell", icon: "shell", label: "AppShell 应用框架", page: AppShellPage },
      { slug: "sidebar", icon: "sidebar", label: "Sidebar 侧边栏", page: SidebarPage },
      { slug: "tab-bar", icon: "tabbar", label: "TabBar 底部导航", page: TabBarPage },
      { slug: "toolbar", icon: "toolbar", label: "Toolbar 工具栏", page: ToolbarPage },
      { slug: "drawer", icon: "drawer", label: "Drawer 抽屉", page: DrawerPage },
      { slug: "dialog", icon: "dialog", label: "Dialog 弹窗", page: DialogPage },
      { slug: "table", icon: "table", label: "Table 表格", page: TablePage },
      { slug: "menu", icon: "menu", label: "Menu 菜单", page: MenuPage },
      { slug: "select", icon: "select", label: "Select 选择器", page: SelectPage },
      { slug: "number-input", icon: "number", label: "NumberInput 数字输入", page: NumberInputPage },
      { slug: "tooltip", icon: "tooltip", label: "Tooltip 文字提示", page: TooltipPage },
      { slug: "popover", icon: "popover", label: "Popover 气泡面板", page: PopoverPage },
    ],
  },
  {
    title: "行情组件",
    entries: [
      { slug: "price-text", icon: "price", label: "PriceText 价格", page: PriceTextPage },
      { slug: "percent-text", icon: "percent", label: "PercentText 涨跌幅", page: PercentTextPage },
      { slug: "amount-text", icon: "amount", label: "AmountText 金额", page: AmountTextPage },
      { slug: "sparkline", icon: "sparkline", label: "Sparkline 迷你走势", page: SparklinePage },
    ],
  },
  {
    title: "决策组件",
    entries: [
      { slug: "signal-badge", icon: "signal", label: "SignalBadge 状态徽标", page: SignalBadgePage },
      { slug: "yang-gauge", icon: "gauge", label: "YangGauge 阳谱仪表", page: YangGaugePage },
      { slug: "finger-mark", icon: "finger", label: "FingerMark 金银手指", page: FingerMarkPage },
      { slug: "position-bar", icon: "position", label: "PositionBar 仓位条", page: PositionBarPage },
      { slug: "risk-banner", icon: "risk", label: "RiskBanner 风险横幅", page: RiskBannerPage },
      { slug: "probability-card", icon: "probability", label: "ProbabilityCard 概率卡", page: ProbabilityCardPage },
    ],
  },
  {
    title: "示例",
    entries: [
      { slug: "example", icon: "spark", label: "智能点金", page: ExamplePage },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.entries);

function slugFromHash(): string {
  const raw = window.location.hash.replace(/^#\/?/, "");
  return ALL.some((e) => e.slug === raw) ? raw : "intro";
}

function NavList({ current, query, onNavigate }: {
  current: string;
  query: string;
  onNavigate: () => void;
}) {
  const q = query.trim().toLowerCase();
  return (
    <nav className="doc-nav" aria-label="文档导航">
      {GROUPS.map((group) => {
        const entries = q
          ? group.entries.filter((e) => e.label.toLowerCase().includes(q) || e.slug.includes(q))
          : group.entries;
        if (entries.length === 0) return null;
        return (
          <div key={group.title} className="doc-nav-group">
            <p className="doc-nav-title">{group.title}</p>
            <ul>
              {entries.map((entry) => (
                <li key={entry.slug}>
                  <a
                    href={`#/${entry.slug}`}
                    aria-current={current === entry.slug ? "page" : undefined}
                    data-selected={current === entry.slug || undefined}
                    onClick={onNavigate}
                  >
                    <NavIcon name={entry.icon} />
                    {entry.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      {q && ALL.every((e) => !e.label.toLowerCase().includes(q) && !e.slug.includes(q)) ? (
        <p className="doc-text">没有匹配的组件</p>
      ) : null}
    </nav>
  );
}

function Docs() {
  const [slug, setSlug] = useState(slugFromHash);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const onHash = () => {
      setSlug(slugFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const entry = useMemo(() => ALL.find((e) => e.slug === slug) ?? ALL[0], [slug]);
  const Page = entry.page;

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  };

  return (
    <div className="doc-shell">
      <header className="doc-topbar">
        <button type="button" className="doc-icon-button doc-menu-button" aria-label="打开导航"
          onClick={() => setNavOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16 M4 12h16 M4 17h16" />
          </svg>
        </button>
        <a className="doc-brand" href="#/intro">Apple Design</a>
        <div className="doc-search">
          <SearchField placeholder="搜索组件"
            value={query} onChange={setQuery} onClear={() => setQuery("")} />
        </div>
        <button type="button" className="doc-icon-button" onClick={toggleTheme}
          aria-label={dark ? "切到浅色" : "深色预览"}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
          </svg>
        </button>
        <a className="doc-icon-button" href="https://github.com/liusize1993/apple-design"
          target="_blank" rel="noreferrer" aria-label="GitHub 仓库">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 6 3.5 12 8 18 M16 6l4.5 6L16 18" />
          </svg>
        </a>
      </header>
      <aside className="doc-sidebar">
        <NavList current={slug} query={query} onNavigate={() => setQuery("")} />
      </aside>
      <main className="doc-main">
        <Page />
        <footer className="doc-footer">
          Apple Design 组件库，示例数据。基础组件公开，算法在后端。
        </footer>
      </main>
      <Drawer open={navOpen} onClose={() => setNavOpen(false)} title="文档导航" placement="left">
        <NavList current={slug} query={query}
          onNavigate={() => { setNavOpen(false); setQuery(""); }} />
      </Drawer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Docs />
  </StrictMode>,
);
