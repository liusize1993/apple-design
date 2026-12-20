import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AppShell, Sidebar, TabBar, Toolbar, Drawer, Dialog, Table, Menu, Select,
  NumberInput, Tooltip, Popover, PriceText, PercentText, AmountText,
  Sparkline, SignalBadge, YangGauge, FingerMark, PositionBar, RiskBanner,
  ProbabilityCard,
  Button, Card, List, Segmented, Tabs, SearchField, Input, Toggle, Checkbox,
  Tag, Badge, Avatar, Progress, Skeleton, EmptyState, Loading, Toast, Alert,
} from "../src";
import type { SortState, TableColumn } from "../src";
import "./demo.css";

/* Example data only. No real quotes, holdings, formulas or thresholds. */

const NAV = [
  { key: "dianjin", label: "智能点金" },
  { key: "panorama", label: "市场全景" },
  { key: "radar", label: "板块雷达" },
  { key: "hotspot", label: "热点轮动" },
  { key: "strategy", label: "策略选股" },
];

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

function Demo() {
  const [page, setPage] = useState("dianjin");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sort, setSort] = useState<SortState>({ key: "change", direction: "desc" });
  const [rows, setRows] = useState(SECTORS);
  const [range, setRange] = useState("3m");
  const [cap, setCap] = useState<number | null>(20);
  const [dark, setDark] = useState(false);
  /* Foundation gallery state, example data only. */
  const [seg, setSeg] = useState("1m");
  const [tab, setTab] = useState("overview");
  const [keyword, setKeyword] = useState("");
  const [note, setNote] = useState("");
  const [notify, setNotify] = useState(true);
  const [onlyWatch, setOnlyWatch] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(true);
  const [picked, setPicked] = useState<string | string[] | null>("power");

  const applySort = (next: SortState) => {
    setSort(next);
    const sorted = [...rows].sort((a, b) => {
      const av = a[next.key as keyof SectorRow] as number;
      const bv = b[next.key as keyof SectorRow] as number;
      return next.direction === "asc" ? av - bv : bv - av;
    });
    setRows(sorted);
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  };

  return (
    <AppShell
      sidebar={<Sidebar items={NAV} value={page} onSelect={setPage} header="潮汐" footer="示例数据" />}
      tabBar={<TabBar items={NAV} value={page} onSelect={setPage} />}
      toolbar={
        <Toolbar
          title="智能点金"
          actions={
            <>
              <button type="button" className="demo-chip" onClick={toggleTheme}>
                {dark ? "浅色" : "深色预览"}
              </button>
              <Menu
                trigger="更多"
                items={[
                  { key: "detail", label: "板块详情" },
                  { key: "confirm", label: "确认弹窗" },
                ]}
                onSelect={(key) => {
                  if (key === "detail") setDrawerOpen(true);
                  if (key === "confirm") setDialogOpen(true);
                }}
              />
            </>
          }
        />
      }
    >
      <p className="demo-date">12月20日 星期日 · 示例数据</p>
      <h1 className="demo-title">智能点金</h1>

      <section className="demo-card demo-decision">
        <div>
          <SignalBadge state="observe" detail="总仓上限 20%" />
          <p className="demo-note">短线空头，中线多头。翻转条件示例：阳谱站上中枢且量能放大。</p>
          <PositionBar value={18} cap={cap ?? undefined} label="示例总仓" />
          <div className="demo-row">
            <FingerMark kind="gold2" detail="示例日期" />
            <Tooltip label="银手指出现时只提示危险">
              <span className="demo-hint">银手指说明</span>
            </Tooltip>
          </div>
        </div>
        <ProbabilityCard value={62} detail="示例值，后端计算" />
      </section>

      <RiskBanner>危险窗口示例：未来两日波动放大，控制仓位。</RiskBanner>

      <section className="demo-card">
        <YangGauge value={89.5} background="红背景" />
        <div className="demo-row demo-index">
          <span>上证指数 <PriceText value={3412.36} change={0.42} /></span>
          <PercentText value={0.42} />
          <Sparkline data={[3380, 3395, 3388, 3402, 3408, 3412]} width={110} height={36} />
          <Select
            label="时间范围"
            value={range}
            onChange={setRange}
            options={[
              { value: "1m", label: "近1月" },
              { value: "2m", label: "近2月" },
              { value: "3m", label: "近3月" },
              { value: "6m", label: "近6月" },
            ]}
          />
        </div>
      </section>

      <h2 className="demo-section">热门板块</h2>
      <Table columns={COLUMNS} data={rows} rowKey={(row) => row.name} sort={sort}
        onSortChange={applySort} onRowClick={() => setDrawerOpen(true)} />

      <h2 className="demo-section">组件画廊</h2>
      <section className="demo-card demo-gallery">
        <SignalBadge state="open" />
        <SignalBadge state="strong" />
        <SignalBadge state="danger" />
        <FingerMark kind="silver" />
        <AmountText value={123456789} signed />
        <NumberInput label="仓位上限" value={cap} min={0} max={100} step={5} onChange={setCap} />
        <Popover trigger="说明">
          组件只显示传入的值，算法在后端。
        </Popover>
        <button type="button" className="demo-chip" onClick={() => setDrawerOpen(true)}>打开抽屉</button>
        <button type="button" className="demo-chip" onClick={() => setDialogOpen(true)}>打开弹窗</button>
      </section>


      <h2 className="demo-section">基础组件画廊</h2>
      <p className="demo-note">豆包编写的基础组件，共 18 件，全部示例数据。</p>

      <section className="demo-card">
        <div className="demo-row">
          <Button onPress={() => setToastOpen(true)}>主要按钮</Button>
          <Button variant="secondary">次要按钮</Button>
          <Button variant="plain">文字按钮</Button>
          <Button variant="destructive">危险按钮</Button>
          <Button loading>加载中</Button>
          <Button disabled>禁用</Button>
        </div>
        <div className="demo-row">
          <Segmented
            ariaLabel="时间范围示例"
            value={seg}
            onChange={setSeg}
            items={[
              { value: "1m", label: "近1月" },
              { value: "3m", label: "近3月" },
              { value: "6m", label: "近6月" },
            ]}
          />
          <Tag tone="up" value={2.84} formatValue={(v) => `${v > 0 ? "+" : ""}${v}%`}>电力</Tag>
          <Tag tone="down" value={-0.86} formatValue={(v) => `${v}%`}>旅游酒店</Tag>
          <Tag selected onPress={() => setToastOpen(true)}>可点标签</Tag>
          <Badge value={3} formatValue={(v) => `${v}`}>
            <span>提醒</span>
          </Badge>
          <Avatar name="示例用户" />
          <Avatar name="刘" selected />
        </div>
      </section>

      <section className="demo-card">
        <Tabs
          ariaLabel="示例页签"
          value={tab}
          onChange={setTab}
          items={[
            { value: "overview", label: "概览", content: <p className="demo-note">概览示例内容，数值由后端传入。</p> },
            { value: "fund", label: "资金", content: <p className="demo-note">资金示例内容，红涨绿跌带正负号。</p> },
            { value: "risk", label: "风险", content: <p className="demo-note">风险示例内容，危险窗口提前提示。</p> },
          ]}
        />
        <div className="demo-row">
          <SearchField label="搜索示例" placeholder="搜索板块" value={keyword} onChange={setKeyword} />
          <Input label="备注示例" placeholder="输入备注" value={note} onChange={setNote} helperText="示例辅助文字" />
        </div>
        <div className="demo-row">
          <Toggle label="危险提醒" description="示例开关" value={notify} onChange={setNotify} />
          <Checkbox label="只看自选" description="示例勾选" value={onlyWatch} onChange={setOnlyWatch} />
        </div>
      </section>

      <Card title="卡片示例" subtitle="示例副标题" footer={<Button variant="plain" onPress={() => setToastOpen(true)}>查看详情</Button>}>
        卡片内容示例，实底不使用玻璃效果。
      </Card>

      <section className="demo-card">
        <List
          ariaLabel="板块示例列表"
          selectionMode="single"
          value={picked}
          onSelect={setPicked}
          items={SECTORS.map((row) => ({
            id: row.name === "电力" ? "power" : row.name,
            title: row.name,
            subtitle: `领涨 ${row.leader} · 涨停 ${row.limitUp} 家`,
            trailing: <PercentText value={row.change} />,
            tone: row.change >= 0 ? "up" : "down",
          }))}
        />
      </section>

      <section className="demo-card">
        <Progress label="示例进度" value={62} showValue valueFormatter={(v) => `${v}%`} />
        <div className="demo-row">
          <Loading label="加载示例" />
          <Skeleton shape="text" lines={2} ariaLabel="骨架示例" />
        </div>
        <EmptyState
          title="暂无示例数据"
          description="这里演示空状态排版"
          action={<Button variant="secondary" onPress={() => setToastOpen(true)}>重新加载</Button>}
        />
      </section>

      {alertOpen ? (
        <Alert
          tone="warning"
          title="提醒示例"
          description="这是警告提示示例，可关闭"
          onDismiss={() => setAlertOpen(false)}
        />
      ) : (
        <div className="demo-row">
          <Button variant="plain" onPress={() => setAlertOpen(true)}>恢复提示示例</Button>
        </div>
      )}

      <Toast
        open={toastOpen}
        message="操作完成示例"
        description="这是轻提示示例"
        actionLabel="知道了"
        onAction={() => setToastOpen(false)}
        onDismiss={() => setToastOpen(false)}
      />

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="板块详情">
        <p>示例内容。手机上是底部抽屉，桌面上是右侧面板，代码和参数完全一样。</p>
        <YangGauge value={72.4} background="红背景" />
      </Drawer>
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="确认示例"
        confirmLabel="确定"
        onConfirm={() => setDialogOpen(false)}
      >
        手机上是底部弹窗，桌面上是居中弹窗。
      </Dialog>
    </AppShell>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
);
