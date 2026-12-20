import { useState } from "react";
import {
  AppShell, Button, Dialog, Drawer, Menu, NumberInput, PercentText,
  Popover, Select, Sidebar, TabBar, Table, Toolbar, Tooltip,
} from "../src";
import type { SortState, TableColumn } from "../src";
import { ComponentPage, DemoBlock, Row } from "./ui";

/* Core component pages. Example data only. */

const NAV_ICON = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const NAV = [
  { key: "dianjin", label: "智能点金", icon: NAV_ICON("M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z") },
  { key: "panorama", label: "市场全景", icon: NAV_ICON("M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z") },
  { key: "radar", label: "板块雷达", badge: 3, icon: NAV_ICON("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.3") },
  { key: "hotspot", label: "热点轮动", icon: NAV_ICON("M13 2 5 13h5l-1 9 8-11h-5z") },
];

export function AppShellPage() {
  const [page, setPage] = useState("dianjin");
  return (
    <ComponentPage slug="app-shell" title="AppShell 应用框架" desc="一棵组件树跑手机平板桌面，形态按容器宽度判定。">
      <DemoBlock title="完整框架" desc="桌面显示侧边栏，手机显示底部胶囊，内容代码不变。" code={`<AppShell
  sidebar={<Sidebar items={NAV} value={page} onSelect={setPage} />}
  tabBar={<TabBar items={NAV} value={page} onSelect={setPage} />}
  toolbar={<Toolbar title="智能点金" />}>
  <p>页面内容示例</p>
</AppShell>`}>
        <div className="doc-frame">
          <AppShell
            sidebar={<Sidebar items={NAV} value={page} onSelect={setPage} header="潮汐" />}
            tabBar={<TabBar items={NAV} value={page} onSelect={setPage} />}
            toolbar={<Toolbar title="智能点金" actions={<span className="doc-text">示例数据</span>} />}
          >
            <p className="doc-text">当前页面 {NAV.find((n) => n.key === page)?.label}，示例内容。缩放窗口看形态变化。</p>
          </AppShell>
        </div>
      </DemoBlock>
      <DemoBlock title="强制形态" desc="form 只在预览与测试时手动指定，页面代码不变。" code={`<AppShell form="compact" tabBar={<TabBar items={NAV} />}>
  <p>紧凑形态示例</p>
</AppShell>`}>
        <div className="doc-frame doc-frame-narrow">
          <AppShell form="compact" tabBar={<TabBar items={NAV} />}>
            <p className="doc-text">紧凑形态示例内容</p>
          </AppShell>
        </div>
      </DemoBlock>
    </ComponentPage>
  );
}

export function SidebarPage() {
  const [page, setPage] = useState("dianjin");
  return (
    <ComponentPage slug="sidebar" title="Sidebar 侧边栏" desc="桌面玻璃侧边导航，手机自动隐藏。">
      <DemoBlock title="基础侧边栏" desc="badge 显示角标数量，零时隐藏。" code={`const [page, setPage] = useState("dianjin");
<Sidebar items={NAV} value={page} onSelect={setPage}
  header="潮汐" footer="示例数据" />`}>
        <div className="doc-frame">
          <Sidebar items={NAV} value={page} onSelect={setPage} header="潮汐" footer="示例数据" />
        </div>
        <p className="doc-text">当前选中 {page}</p>
      </DemoBlock>
    </ComponentPage>
  );
}

export function TabBarPage() {
  const [page, setPage] = useState("dianjin");
  return (
    <ComponentPage slug="tab-bar" title="TabBar 底部导航" desc="手机悬浮玻璃胶囊导航，桌面自动隐藏。">
      <DemoBlock title="基础底部导航" desc="与 Sidebar 共用同一份 items 与选中状态。" code={`const [page, setPage] = useState("dianjin");
<TabBar items={NAV} value={page} onSelect={setPage} />`}>
        <div className="doc-frame doc-frame-narrow">
          <AppShell form="compact" tabBar={<TabBar items={NAV} value={page} onSelect={setPage} />}>
            <p className="doc-text">当前选中 {NAV.find((n) => n.key === page)?.label}，示例内容</p>
          </AppShell>
        </div>
      </DemoBlock>
    </ComponentPage>
  );
}

export function ToolbarPage() {
  return (
    <ComponentPage slug="toolbar" title="Toolbar 工具栏" desc="顶部玻璃工具栏，玻璃只上浮层。">
      <DemoBlock title="标题与操作" code={`<Toolbar title="智能点金"
  leading={<Button variant="plain" size="sm">返回</Button>}
  actions={<Button variant="plain" size="sm">更多</Button>} />`}>
        <Toolbar title="智能点金"
          leading={<Button variant="plain" size="sm">返回</Button>}
          actions={<Button variant="plain" size="sm">更多</Button>} />
      </DemoBlock>
      <DemoBlock title="标题下附加行" desc="children 放搜索等附加内容。" code={`<Toolbar title="市场全景">
  <p>附加行示例</p>
</Toolbar>`}>
        <Toolbar title="市场全景">
          <p className="doc-text">附加行示例，示例数据</p>
        </Toolbar>
      </DemoBlock>
    </ComponentPage>
  );
}

export function DrawerPage() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  return (
    <ComponentPage slug="drawer" title="Drawer 抽屉" desc="手机底部抽屉带把手，桌面右侧面板，同一套参数。">
      <DemoBlock title="自动位置" desc="onClose 返回关闭原因，区分遮罩、Esc、按钮与下滑。" code={`const [open, setOpen] = useState(false);
<Button onPress={() => setOpen(true)}>打开抽屉</Button>
<Drawer open={open} onClose={() => setOpen(false)} title="板块详情">
  <p>示例内容</p>
</Drawer>`}>
        <Button onPress={() => setOpen(true)}>打开抽屉</Button>
        {reason ? <p className="doc-text">上次关闭原因 {reason}</p> : null}
        <Drawer open={open} title="板块详情"
          onClose={(r) => { setReason(r); setOpen(false); }}
          footer={<Button width="full" onPress={() => setOpen(false)}>完成</Button>}>
          <p className="doc-text">示例内容。手机上是底部抽屉可下滑关闭，桌面上是右侧面板。</p>
        </Drawer>
      </DemoBlock>
      <DemoBlock title="尺寸档位" desc="size 控制宽度或高度档位。" code={`<Drawer open={open} size="lg" title="大抽屉">示例内容</Drawer>`}>
        <DrawerSizeDemo />
      </DemoBlock>
    </ComponentPage>
  );
}

function DrawerSizeDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>打开大抽屉</Button>
      <Drawer open={open} size="lg" title="大抽屉" onClose={() => setOpen(false)}>
        <p className="doc-text">大尺寸示例内容</p>
      </Drawer>
    </>
  );
}

export function DialogPage() {
  const [open, setOpen] = useState(false);
  const [dangerOpen, setDangerOpen] = useState(false);
  return (
    <ComponentPage slug="dialog" title="Dialog 弹窗" desc="桌面居中弹窗，手机底部弹窗。">
      <DemoBlock title="确认弹窗" code={`const [open, setOpen] = useState(false);
<Dialog open={open} onClose={() => setOpen(false)}
  title="确认示例" confirmLabel="确定"
  onConfirm={() => setOpen(false)}>
  示例正文
</Dialog>`}>
        <Button onPress={() => setOpen(true)}>打开弹窗</Button>
        <Dialog open={open} onClose={() => setOpen(false)} title="确认示例"
          confirmLabel="确定" onConfirm={() => setOpen(false)}>
          手机上是底部弹窗，桌面上是居中弹窗，示例正文。
        </Dialog>
      </DemoBlock>
      <DemoBlock title="危险确认" desc="destructive 让确认按钮用危险样式。" code={`<Dialog open={open} destructive title="删除示例"
  confirmLabel="删除" onConfirm={remove}>
  删除后不可恢复示例
</Dialog>`}>
        <Button variant="destructive" onPress={() => setDangerOpen(true)}>打开危险弹窗</Button>
        <Dialog open={dangerOpen} destructive onClose={() => setDangerOpen(false)}
          title="删除示例" confirmLabel="删除" onConfirm={() => setDangerOpen(false)}>
          删除后不可恢复，示例正文。
        </Dialog>
      </DemoBlock>
    </ComponentPage>
  );
}

interface SectorRow {
  name: string;
  change: number;
  limitUp: number;
  leader: string;
}

const SECTORS: SectorRow[] = [
  { name: "电力", change: 2.84, limitUp: 9, leader: "示例股份" },
  { name: "半导体材料", change: 1.92, limitUp: 5, leader: "示例科技" },
  { name: "旅游酒店", change: -0.86, limitUp: 1, leader: "示例旅游" },
];

const COLUMNS: TableColumn<SectorRow>[] = [
  { key: "name", title: "板块", priority: "primary" },
  {
    key: "change", title: "涨幅", align: "right", sortable: true, priority: "primary",
    render: (row) => <PercentText value={row.change} />,
  },
  { key: "limitUp", title: "涨停家数", align: "right", sortable: true, priority: "secondary" },
  { key: "leader", title: "领涨股", priority: "detail" },
];

export function TablePage() {
  const [sort, setSort] = useState<SortState>({ key: "change", direction: "desc" });
  const [rows, setRows] = useState(SECTORS);
  const [clicked, setClicked] = useState("");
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
    <ComponentPage slug="table" title="Table 表格" desc="桌面完整表格，手机卡片列表，列定义与排序状态同一份。">
      <DemoBlock title="排序与行点击" desc="priority 决定手机上字段层级，detail 展开查看。" code={`const [sort, setSort] = useState({ key: "change", direction: "desc" });
<Table columns={COLUMNS} data={rows} rowKey={(row) => row.name}
  sort={sort} onSortChange={applySort}
  onRowClick={(row) => setClicked(row.name)} />`}>
        <Table columns={COLUMNS} data={rows} rowKey={(row) => row.name}
          sort={sort} onSortChange={applySort} onRowClick={(row) => setClicked(row.name)} />
        {clicked ? <p className="doc-text">已点击 {clicked}，示例数据</p> : null}
      </DemoBlock>
      <DemoBlock title="加载与空状态" code={`<Table columns={COLUMNS} data={[]} rowKey={(row) => row.name} loading />
<Table columns={COLUMNS} data={[]} rowKey={(row) => row.name}
  emptyText="暂无示例板块" />`}>
        <Table columns={COLUMNS} data={[]} rowKey={(row) => row.name} loading />
        <Table columns={COLUMNS} data={[]} rowKey={(row) => row.name} emptyText="暂无示例板块" />
      </DemoBlock>
    </ComponentPage>
  );
}

export function MenuPage() {
  const [picked, setPicked] = useState("");
  return (
    <ComponentPage slug="menu" title="Menu 菜单" desc="锚定触发器的玻璃菜单。">
      <DemoBlock title="基础菜单" desc="onSelect 返回选中项 key，destructive 用危险色。" code={`<Menu trigger="更多" onSelect={setPicked} items={[
  { key: "detail", label: "板块详情" },
  { key: "share", label: "分享" },
  { key: "delete", label: "删除", destructive: true },
]} />`}>
        <Menu trigger="更多" onSelect={setPicked} items={[
          { key: "detail", label: "板块详情" },
          { key: "share", label: "分享" },
          { key: "delete", label: "删除", destructive: true },
        ]} />
        {picked ? <p className="doc-text">已选择 {picked}</p> : null}
      </DemoBlock>
      <DemoBlock title="禁用项" code={`<Menu trigger="操作" items={[
  { key: "a", label: "可用" },
  { key: "b", label: "禁用", disabled: true },
]} />`}>
        <Menu trigger="操作" items={[
          { key: "a", label: "可用" },
          { key: "b", label: "禁用", disabled: true },
        ]} />
      </DemoBlock>
    </ComponentPage>
  );
}

export function SelectPage() {
  const [range, setRange] = useState("3m");
  return (
    <ComponentPage slug="select" title="Select 选择器" desc="手机原生选择，桌面样式化字段，同一套参数。">
      <DemoBlock title="时间范围" code={`const [range, setRange] = useState("3m");
<Select label="时间范围" value={range} onChange={setRange}
  options={[
    { value: "1m", label: "近1月" },
    { value: "3m", label: "近3月" },
    { value: "6m", label: "近6月" },
  ]} />`}>
        <Select label="时间范围示例" value={range} onChange={setRange} options={[
          { value: "1m", label: "近1月" },
          { value: "3m", label: "近3月" },
          { value: "6m", label: "近6月" },
        ]} />
        <p className="doc-text">当前选择 {range}</p>
      </DemoBlock>
      <DemoBlock title="占位与禁用" code={`<Select placeholder="请选择板块" options={options} />
<Select disabled options={options} />`}>
        <Row>
          <Select label="占位示例" placeholder="请选择板块" options={[
            { value: "power", label: "电力" },
            { value: "semi", label: "半导体材料" },
          ]} />
          <Select label="禁用示例" disabled options={[{ value: "a", label: "禁用示例" }]} />
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function NumberInputPage() {
  const [cap, setCap] = useState<number | null>(20);
  const [price, setPrice] = useState<number | null>(12.5);
  return (
    <ComponentPage slug="number-input" title="NumberInput 数字输入" desc="带步进的数字输入，提交时钳制范围。">
      <DemoBlock title="仓位上限示例" desc="清空返回 null，步进按 step 增减。" code={`const [cap, setCap] = useState(20);
<NumberInput label="仓位上限" value={cap}
  min={0} max={100} step={5} onChange={setCap} />`}>
        <NumberInput label="仓位上限示例" value={cap} min={0} max={100} step={5} onChange={setCap} />
        <p className="doc-text">当前值 {cap === null ? "空" : `${cap}%`}，示例数值</p>
      </DemoBlock>
      <DemoBlock title="小数精度" code={`<NumberInput label="价格示例" value={price}
  step={0.1} precision={2} onChange={setPrice} />`}>
        <NumberInput label="价格示例" value={price} step={0.1} precision={2} onChange={setPrice} />
      </DemoBlock>
    </ComponentPage>
  );
}

export function TooltipPage() {
  return (
    <ComponentPage slug="tooltip" title="Tooltip 文字提示" desc="悬停与键盘焦点时显示。">
      <DemoBlock title="基础提示" code={`<Tooltip label="银手指出现时只提示危险">
  <span>银手指说明</span>
</Tooltip>`}>
        <Row>
          <Tooltip label="银手指出现时只提示危险">
            <span className="doc-hint">银手指说明</span>
          </Tooltip>
          <Tooltip label="示例提示文字">
            <Button variant="secondary" size="sm">悬停查看</Button>
          </Tooltip>
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function PopoverPage() {
  const [open, setOpen] = useState(false);
  return (
    <ComponentPage slug="popover" title="Popover 气泡面板" desc="锚定触发器的玻璃面板，点外部关闭。">
      <DemoBlock title="说明面板" code={`<Popover trigger="说明">
  组件只显示传入的值，算法在后端。
</Popover>`}>
        <Popover trigger="说明">
          <p className="doc-text">组件只显示传入的值，算法在后端。示例说明。</p>
        </Popover>
      </DemoBlock>
      <DemoBlock title="受控打开" desc="open 受控，onOpenChange 返回应变化的新状态。" code={`const [open, setOpen] = useState(false);
<Popover trigger="受控示例" open={open} onOpenChange={setOpen}>
  <p>受控面板示例</p>
</Popover>`}>
        <Popover trigger="受控示例" open={open} onOpenChange={setOpen}>
          <p className="doc-text">受控面板示例，当前状态 {open ? "开" : "关"}</p>
        </Popover>
      </DemoBlock>
    </ComponentPage>
  );
}
