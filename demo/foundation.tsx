import { useState } from "react";
import {
  Alert, Avatar, Badge, Button, Card, Checkbox, EmptyState, Input, List,
  Loading, PercentText, Progress, SearchField, Segmented, Skeleton, Tabs,
  Tag, Toast, Toggle,
} from "../src";
import type { ListValue } from "../src";
import { ComponentPage, DemoBlock, Row } from "./ui";

/* Foundation component pages. Example data only. */

export function ButtonPage() {
  const [count, setCount] = useState(0);
  return (
    <ComponentPage slug="button" title="Button 按钮" desc="触发操作的按钮，四种强调层级，手机桌面同一套参数。">
      <DemoBlock title="按钮类型" desc="primary 最强调，destructive 用于危险操作。" code={`<Button>主要按钮</Button>
<Button variant="secondary">次要按钮</Button>
<Button variant="plain">文字按钮</Button>
<Button variant="destructive">危险按钮</Button>`}>
        <Row>
          <Button>主要按钮</Button>
          <Button variant="secondary">次要按钮</Button>
          <Button variant="plain">文字按钮</Button>
          <Button variant="destructive">危险按钮</Button>
        </Row>
      </DemoBlock>
      <DemoBlock title="尺寸与状态" desc="sm md lg 三档，loading 与 disabled 状态。" code={`<Button size="sm">小</Button>
<Button size="md">中</Button>
<Button size="lg">大</Button>
<Button loading>加载中</Button>
<Button disabled>禁用</Button>`}>
        <Row>
          <Button size="sm">小</Button>
          <Button size="md">中</Button>
          <Button size="lg">大</Button>
          <Button loading>加载中</Button>
          <Button disabled>禁用</Button>
        </Row>
      </DemoBlock>
      <DemoBlock title="点击事件与整行宽度" desc="onPress 返回点击，width full 占满一行。" code={`const [count, setCount] = useState(0);
<Button width="full" onPress={() => setCount(count + 1)}>
  已点击 {count} 次
</Button>`}>
        <Button width="full" onPress={() => setCount(count + 1)}>已点击 {count} 次</Button>
      </DemoBlock>
    </ComponentPage>
  );
}

export function CardPage() {
  return (
    <ComponentPage slug="card" title="Card 卡片" desc="实底内容卡片，玻璃只上浮层，卡片不使用玻璃。">
      <DemoBlock title="标题与底部" code={`<Card title="卡片示例" subtitle="示例副标题"
  footer={<Button variant="plain">查看详情</Button>}>
  卡片内容示例
</Card>`}>
        <Card title="卡片示例" subtitle="示例副标题"
          footer={<Button variant="plain">查看详情</Button>}>
          卡片内容示例，实底不使用玻璃效果。
        </Card>
      </DemoBlock>
      <DemoBlock title="选中与色调" desc="selected 表示选中，tone 给语义色调。" code={`<Card selected title="已选中">示例内容</Card>
<Card tone="up" title="上涨色调">示例内容</Card>
<Card tone="down" title="下跌色调">示例内容</Card>`}>
        <Row>
          <Card selected title="已选中">示例内容</Card>
          <Card tone="up" title="上涨色调">示例内容</Card>
          <Card tone="down" title="下跌色调">示例内容</Card>
        </Row>
      </DemoBlock>
      <DemoBlock title="加载状态" code={`<Card loading title="加载中">示例内容</Card>`}>
        <Card loading title="加载中">示例内容</Card>
      </DemoBlock>
    </ComponentPage>
  );
}

const SECTOR_ITEMS = [
  { id: "power", title: "电力", subtitle: "领涨 示例股份 · 涨停 9 家", trailing: <PercentText value={2.84} />, tone: "up" as const },
  { id: "semi", title: "半导体材料", subtitle: "领涨 示例科技 · 涨停 5 家", trailing: <PercentText value={1.92} />, tone: "up" as const },
  { id: "tour", title: "旅游酒店", subtitle: "领涨 示例旅游 · 涨停 1 家", trailing: <PercentText value={-0.86} />, tone: "down" as const },
];

export function ListPage() {
  const [picked, setPicked] = useState<ListValue>("power");
  const [multi, setMulti] = useState<ListValue>(["power"]);
  return (
    <ComponentPage slug="list" title="List 列表" desc="分组列表行，支持单选与多选，示例数据。">
      <DemoBlock title="单选列表" desc="selectionMode single，onSelect 返回选中 id。" code={`const [picked, setPicked] = useState("power");
<List selectionMode="single" value={picked} onSelect={setPicked}
  items={items} />`}>
        <List ariaLabel="板块示例" selectionMode="single" value={picked} onSelect={setPicked} items={SECTOR_ITEMS} />
        <p className="doc-text">当前选中 {String(picked)}</p>
      </DemoBlock>
      <DemoBlock title="多选列表" code={`<List selectionMode="multiple" value={multi} onSelect={setMulti}
  items={items} />`}>
        <List ariaLabel="板块多选示例" selectionMode="multiple" value={multi} onSelect={setMulti} items={SECTOR_ITEMS} />
      </DemoBlock>
      <DemoBlock title="只读列表" desc="默认 none，不可选择。" code={`<List items={items} />`}>
        <List ariaLabel="板块只读示例" items={SECTOR_ITEMS} />
      </DemoBlock>
    </ComponentPage>
  );
}

export function SegmentedPage() {
  const [range, setRange] = useState("3m");
  return (
    <ComponentPage slug="segmented" title="Segmented 分段器" desc="少量互斥选项切换，如时间范围。">
      <DemoBlock title="时间范围" code={`const [range, setRange] = useState("3m");
<Segmented value={range} onChange={setRange} items={[
  { value: "1m", label: "近1月" },
  { value: "3m", label: "近3月" },
  { value: "6m", label: "近6月" },
]} />`}>
        <Segmented ariaLabel="时间范围示例" value={range} onChange={setRange} items={[
          { value: "1m", label: "近1月" },
          { value: "3m", label: "近3月" },
          { value: "6m", label: "近6月" },
        ]} />
      </DemoBlock>
      <DemoBlock title="整行宽度与禁用项" code={`<Segmented width="full" items={[
  { value: "a", label: "概览" },
  { value: "b", label: "资金" },
  { value: "c", label: "风险", disabled: true },
]} />`}>
        <Segmented ariaLabel="整行示例" width="full" items={[
          { value: "a", label: "概览" },
          { value: "b", label: "资金" },
          { value: "c", label: "风险", disabled: true },
        ]} />
      </DemoBlock>
      <DemoBlock title="尺寸" code={`<Segmented size="sm" items={items} />
<Segmented size="lg" items={items} />`}>
        <Row>
          <Segmented ariaLabel="小尺寸示例" size="sm" items={[{ value: "a", label: "小" }, { value: "b", label: "尺寸" }]} />
          <Segmented ariaLabel="大尺寸示例" size="lg" items={[{ value: "a", label: "大" }, { value: "b", label: "尺寸" }]} />
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function TabsPage() {
  const [tab, setTab] = useState("overview");
  const items = [
    { value: "overview", label: "概览", content: <p className="doc-text">概览示例内容，数值由后端传入。</p> },
    { value: "fund", label: "资金", content: <p className="doc-text">资金示例内容，红涨绿跌带正负号。</p> },
    { value: "risk", label: "风险", content: <p className="doc-text">风险示例内容，危险窗口提前提示。</p> },
  ];
  return (
    <ComponentPage slug="tabs" title="Tabs 页签" desc="同级内容切换，一页只用一套导航。">
      <DemoBlock title="带内容页签" code={`const [tab, setTab] = useState("overview");
<Tabs value={tab} onChange={setTab} items={items} />`}>
        <Tabs ariaLabel="示例页签" value={tab} onChange={setTab} items={items} />
      </DemoBlock>
      <DemoBlock title="禁用页签" code={`<Tabs items={[
  { value: "a", label: "可用" },
  { value: "b", label: "禁用", disabled: true },
]} />`}>
        <Tabs ariaLabel="禁用示例" items={[
          { value: "a", label: "可用", content: <p className="doc-text">可用页签内容示例。</p> },
          { value: "b", label: "禁用", disabled: true },
        ]} />
      </DemoBlock>
    </ComponentPage>
  );
}

export function SearchFieldPage() {
  const [keyword, setKeyword] = useState("");
  const [submitted, setSubmitted] = useState("");
  return (
    <ComponentPage slug="search-field" title="SearchField 搜索框" desc="搜索输入，带清除与提交事件。">
      <DemoBlock title="受控搜索" desc="onChange 实时返回，onSearch 提交返回。" code={`const [keyword, setKeyword] = useState("");
<SearchField placeholder="搜索板块" value={keyword}
  onChange={setKeyword} onSearch={setSubmitted} />`}>
        <SearchField label="搜索示例" placeholder="搜索板块" value={keyword}
          onChange={setKeyword} onSearch={setSubmitted} onClear={() => setSubmitted("")} />
        <p className="doc-text">{submitted ? `已搜索 ${submitted}` : "输入后回车提交示例"}</p>
      </DemoBlock>
      <DemoBlock title="禁用与加载" code={`<SearchField placeholder="禁用示例" disabled />
<SearchField placeholder="加载示例" loading />`}>
        <Row>
          <SearchField label="禁用示例" placeholder="禁用示例" disabled />
          <SearchField label="加载示例" placeholder="加载示例" loading />
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function InputPage() {
  const [note, setNote] = useState("");
  return (
    <ComponentPage slug="input" title="Input 输入框" desc="文本输入，带标签、辅助文字与清除。">
      <DemoBlock title="基础输入" code={`const [note, setNote] = useState("");
<Input label="备注" placeholder="输入备注" value={note}
  onChange={setNote} helperText="示例辅助文字" />`}>
        <Input label="备注示例" placeholder="输入备注" value={note} onChange={setNote} helperText="示例辅助文字" />
      </DemoBlock>
      <DemoBlock title="色调与类型" desc="tone warning 表示提醒，type 决定键盘类型。" code={`<Input label="提醒示例" tone="warning" helperText="请核对输入" />
<Input label="密码示例" type="password" placeholder="输入密码" />`}>
        <Row>
          <Input label="提醒示例" tone="warning" placeholder="提醒状态" helperText="请核对输入示例" />
          <Input label="密码示例" type="password" placeholder="输入密码" />
        </Row>
      </DemoBlock>
      <DemoBlock title="禁用" code={`<Input label="禁用示例" disabled placeholder="不可输入" />`}>
        <Input label="禁用示例" disabled placeholder="不可输入" />
      </DemoBlock>
    </ComponentPage>
  );
}

export function TogglePage() {
  const [notify, setNotify] = useState(true);
  return (
    <ComponentPage slug="toggle" title="Toggle 开关" desc="二选一开关状态。">
      <DemoBlock title="基础开关" code={`const [notify, setNotify] = useState(true);
<Toggle label="危险提醒" description="示例开关"
  value={notify} onChange={setNotify} />`}>
        <Toggle label="危险提醒" description="示例开关" value={notify} onChange={setNotify} />
        <p className="doc-text">当前状态 {notify ? "开" : "关"}</p>
      </DemoBlock>
      <DemoBlock title="尺寸与禁用" code={`<Toggle size="sm" label="小开关" />
<Toggle size="lg" label="大开关" defaultValue />
<Toggle label="禁用开关" disabled />`}>
        <Row>
          <Toggle size="sm" label="小开关" />
          <Toggle size="lg" label="大开关" defaultValue />
          <Toggle label="禁用开关" disabled />
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function CheckboxPage() {
  const [onlyWatch, setOnlyWatch] = useState(false);
  return (
    <ComponentPage slug="checkbox" title="Checkbox 复选框" desc="多选勾选状态。">
      <DemoBlock title="基础勾选" code={`const [onlyWatch, setOnlyWatch] = useState(false);
<Checkbox label="只看自选" description="示例勾选"
  value={onlyWatch} onChange={setOnlyWatch} />`}>
        <Checkbox label="只看自选" description="示例勾选" value={onlyWatch} onChange={setOnlyWatch} />
      </DemoBlock>
      <DemoBlock title="一组选项" code={`<Checkbox label="涨停" defaultValue />
<Checkbox label="连板" />
<Checkbox label="禁用项" disabled />`}>
        <Row>
          <Checkbox label="涨停" defaultValue />
          <Checkbox label="连板" />
          <Checkbox label="禁用项" disabled />
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function TagPage() {
  const [tags, setTags] = useState(["电力", "半导体材料"]);
  return (
    <ComponentPage slug="tag" title="Tag 标签" desc="小标签，涨跌色调带正负号。">
      <DemoBlock title="涨跌标签" desc="up 红 down 绿，数值带正负号。" code={`<Tag tone="up" value={2.84}
  formatValue={(v) => "+" + v + "%"}>电力</Tag>
<Tag tone="down" value={-0.86}
  formatValue={(v) => v + "%"}>旅游酒店</Tag>`}>
        <Row>
          <Tag tone="up" value={2.84} formatValue={(v) => `+${v}%`}>电力</Tag>
          <Tag tone="down" value={-0.86} formatValue={(v) => `${v}%`}>旅游酒店</Tag>
          <Tag>中性标签</Tag>
          <Tag selected>已选中</Tag>
        </Row>
      </DemoBlock>
      <DemoBlock title="可移除标签" code={`<Tag onRemove={() => remove(name)}>{name}</Tag>`}>
        <Row>
          {tags.map((name) => (
            <Tag key={name} onRemove={() => setTags(tags.filter((t) => t !== name))}>{name}</Tag>
          ))}
          {tags.length === 0 ? (
            <Button variant="plain" size="sm" onPress={() => setTags(["电力", "半导体材料"])}>恢复示例</Button>
          ) : null}
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function BadgePage() {
  return (
    <ComponentPage slug="badge" title="Badge 角标" desc="数量角标，附在内容旁。">
      <DemoBlock title="数量角标" code={`<Badge value={3} formatValue={(v) => String(v)}>
  <span>提醒</span>
</Badge>
<Badge value={12} tone="danger" formatValue={(v) => String(v)}>
  <span>危险</span>
</Badge>`}>
        <Row>
          <Badge value={3} formatValue={(v) => `${v}`}><span>提醒</span></Badge>
          <Badge value={12} tone="danger" formatValue={(v) => `${v}`}><span>危险</span></Badge>
          <Badge tone="up"><span>上涨</span></Badge>
        </Row>
      </DemoBlock>
      <DemoBlock title="尺寸" code={`<Badge size="sm" value={1} formatValue={String}><span>小</span></Badge>
<Badge size="lg" value={9} formatValue={String}><span>大</span></Badge>`}>
        <Row>
          <Badge size="sm" value={1} formatValue={(v) => `${v}`}><span>小</span></Badge>
          <Badge size="lg" value={9} formatValue={(v) => `${v}`}><span>大</span></Badge>
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function AvatarPage() {
  return (
    <ComponentPage slug="avatar" title="Avatar 头像" desc="姓名首字占位头像，可选中可点。">
      <DemoBlock title="姓名头像" code={`<Avatar name="示例用户" />
<Avatar name="刘" selected />
<Avatar name="王" disabled />`}>
        <Row>
          <Avatar name="示例用户" />
          <Avatar name="刘" selected />
          <Avatar name="王" disabled />
        </Row>
      </DemoBlock>
      <DemoBlock title="尺寸" code={`<Avatar size="sm" name="小" />
<Avatar size="md" name="中" />
<Avatar size="lg" name="大" />`}>
        <Row>
          <Avatar size="sm" name="小" />
          <Avatar size="md" name="中" />
          <Avatar size="lg" name="大" />
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function ProgressPage() {
  const [value, setValue] = useState(62);
  return (
    <ComponentPage slug="progress" title="Progress 进度条" desc="进度显示，数值由外部传入。">
      <DemoBlock title="带数值进度" code={`<Progress label="示例进度" value={62} showValue
  valueFormatter={(v) => v + "%"} />`}>
        <Progress label="示例进度" value={value} showValue valueFormatter={(v) => `${v}%`} />
        <Row>
          <Button variant="secondary" size="sm" onPress={() => setValue(Math.max(0, value - 10))}>减少</Button>
          <Button variant="secondary" size="sm" onPress={() => setValue(Math.min(100, value + 10))}>增加</Button>
        </Row>
      </DemoBlock>
      <DemoBlock title="色调" code={`<Progress value={80} tone="up" />
<Progress value={30} tone="down" />
<Progress value={50} tone="warning" />`}>
        <Progress value={80} tone="up" label="上涨色调示例" />
        <Progress value={30} tone="down" label="下跌色调示例" />
        <Progress value={50} tone="warning" label="警告色调示例" />
      </DemoBlock>
    </ComponentPage>
  );
}

export function SkeletonPage() {
  const [loading, setLoading] = useState(true);
  return (
    <ComponentPage slug="skeleton" title="Skeleton 骨架屏" desc="加载占位，加载完显示内容。">
      <DemoBlock title="文本骨架" code={`<Skeleton shape="text" lines={3} />`}>
        <Skeleton shape="text" lines={3} ariaLabel="骨架示例" />
      </DemoBlock>
      <DemoBlock title="形状" code={`<Skeleton shape="circle" />
<Skeleton shape="rect" height={64} />`}>
        <Row>
          <Skeleton shape="circle" ariaLabel="圆形骨架示例" />
          <Skeleton shape="rect" height={64} ariaLabel="矩形骨架示例" />
        </Row>
      </DemoBlock>
      <DemoBlock title="加载切换" desc="loading 为假时显示 children。" code={`<Skeleton loading={loading} lines={2}>
  <p>加载完成示例内容</p>
</Skeleton>`}>
        <Skeleton loading={loading} lines={2} ariaLabel="切换骨架示例">
          <p className="doc-text">加载完成示例内容</p>
        </Skeleton>
        <Row>
          <Button variant="secondary" size="sm" onPress={() => setLoading(!loading)}>
            {loading ? "模拟加载完成" : "回到骨架"}
          </Button>
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function EmptyStatePage() {
  return (
    <ComponentPage slug="empty-state" title="EmptyState 空状态" desc="无数据时的占位说明与操作入口。">
      <DemoBlock title="基础空状态" code={`<EmptyState title="暂无示例数据"
  description="这里演示空状态排版"
  action={<Button variant="secondary">重新加载</Button>} />`}>
        <EmptyState title="暂无示例数据" description="这里演示空状态排版"
          action={<Button variant="secondary">重新加载</Button>} />
      </DemoBlock>
      <DemoBlock title="小尺寸" code={`<EmptyState size="sm" title="暂无信号" />`}>
        <EmptyState size="sm" title="暂无信号" description="示例小尺寸空状态" />
      </DemoBlock>
    </ComponentPage>
  );
}

export function LoadingPage() {
  return (
    <ComponentPage slug="loading" title="Loading 加载" desc="加载指示，行内或堆叠排列。">
      <DemoBlock title="行内加载" code={`<Loading label="加载示例" />`}>
        <Loading label="加载示例" />
      </DemoBlock>
      <DemoBlock title="堆叠与尺寸" code={`<Loading layout="stacked" size="lg" label="大尺寸示例" />
<Loading size="sm" label="小尺寸示例" />`}>
        <Row>
          <Loading layout="stacked" size="lg" label="大尺寸示例" />
          <Loading size="sm" label="小尺寸示例" />
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function ToastPage() {
  const [open, setOpen] = useState(false);
  const [topOpen, setTopOpen] = useState(false);
  return (
    <ComponentPage slug="toast" title="Toast 轻提示" desc="短暂提示，带操作按钮。">
      <DemoBlock title="底部提示" code={`const [open, setOpen] = useState(false);
<Button onPress={() => setOpen(true)}>显示提示</Button>
<Toast open={open} message="操作完成示例"
  actionLabel="知道了" onAction={() => setOpen(false)}
  onDismiss={() => setOpen(false)} />`}>
        <Button onPress={() => setOpen(true)}>显示提示</Button>
        <Toast open={open} message="操作完成示例" description="这是轻提示示例"
          actionLabel="知道了" onAction={() => setOpen(false)} onDismiss={() => setOpen(false)} />
      </DemoBlock>
      <DemoBlock title="顶部警告提示" code={`<Toast placement="top" tone="warning" message="警告示例" />`}>
        <Button variant="secondary" onPress={() => setTopOpen(true)}>显示顶部提示</Button>
        <Toast open={topOpen} placement="top" tone="warning" message="警告示例"
          onDismiss={() => setTopOpen(false)} />
      </DemoBlock>
    </ComponentPage>
  );
}

export function AlertPage() {
  const [open, setOpen] = useState(true);
  return (
    <ComponentPage slug="alert" title="Alert 提示条" desc="页面内提示，可关闭。">
      <DemoBlock title="警告提示" code={`const [open, setOpen] = useState(true);
<Alert tone="warning" title="提醒示例"
  description="这是警告提示示例，可关闭"
  open={open} onDismiss={() => setOpen(false)} />`}>
        {open ? (
          <Alert tone="warning" title="提醒示例" description="这是警告提示示例，可关闭"
            open={open} onDismiss={() => setOpen(false)} />
        ) : (
          <Button variant="plain" onPress={() => setOpen(true)}>恢复提示示例</Button>
        )}
      </DemoBlock>
      <DemoBlock title="色调" code={`<Alert tone="up" title="上涨提示示例" />
<Alert tone="down" title="下跌提示示例" />
<Alert tone="danger" title="危险提示示例" />`}>
        <Alert tone="up" title="上涨提示示例" description="红涨示例" />
        <Alert tone="down" title="下跌提示示例" description="绿跌示例" />
        <Alert tone="danger" title="危险提示示例" description="危险窗口示例" />
      </DemoBlock>
    </ComponentPage>
  );
}
