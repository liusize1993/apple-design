import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  ActionSheet, ActivityView, Alert, Button, Checkbox, ComboBox, EmptyState, List, ListRow,
  ListSection, Menu, NavigationBar, Notification, PageControl, Picker,
  PopUpButton, Popover, ProgressIndicator, Radio, SearchField, SegmentedControl,
  Sheet, Sidebar, Slider, Stepper, TabBar, TextField, Toggle, Toolbar,
  Window,
} from "../src";
import "../src/base.css";
import "./demo.css";

/** Simple SF-like glyphs for the demo. Real apps pass their own icons. */
function Glyph({ d, size = 22 }: { d: string; size?: number }): ReactNode {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
const icons = {
  wifi: <Glyph d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01" />,
  plane: <Glyph d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />,
  moon: <Glyph d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />,
  bell: <Glyph d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10.3 21a2 2 0 0 0 3.4 0" />,
  gear: <Glyph d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z" />,
  home: <Glyph d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
  chart: <Glyph d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  person: <Glyph d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />,
  star: <Glyph d="m12 2 3 6.6 7 .8-5.2 4.8L18.2 21 12 17.5 5.8 21l1.4-6.8L2 9.4l7-.8z" />,
  share: <Glyph d="M12 3v13M7 8l5-5 5 5M5 13H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-1" />,
  trash: <Glyph d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15" />,
  copy: <Glyph d="M9 9h11v11H9zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />,
  plus: <Glyph d="M12 5v14M5 12h14" />,
  search: <Glyph d="m21 21-4.3-4.3M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />,
};

function Demo(): ReactNode {
  const [tab, setTab] = useState(0);
  const [seg, setSeg] = useState(0);
  const [wifi, setWifi] = useState(true);
  const [plane, setPlane] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [count, setCount] = useState(3);
  const [page, setPage] = useState(1);
  const [alert, setAlert] = useState(false);
  const [actions, setActions] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [activity, setActivity] = useState(false);
  const [notice, setNotice] = useState(false);
  const [sort, setSort] = useState("new");
  const [fruit, setFruit] = useState("apple");
  const [side, setSide] = useState("home");
  const [agree, setAgree] = useState(true);
  const [choice, setChoice] = useState("a");
  const [combo, setCombo] = useState("");

  return (
    <div className="demo ad-container">
      <NavigationBar title="设置" size="large" actions={[{ icon: icons.search, label: "搜索" }]} />
      <p className="sub">iOS 27 组件 · React 19 · 版本 27.0.11 · 一套参数适配手机平板桌面 · <a href="#design">设计图</a> · <a href="#compare">对照</a></p>

      <section>
        <h2>Colors</h2>
        <div className="card">
          <div className="swatches">
            {["--ad-red", "--ad-orange", "--ad-yellow", "--ad-green", "--ad-mint", "--ad-teal", "--ad-cyan", "--ad-blue", "--ad-indigo", "--ad-purple", "--ad-pink", "--ad-gray"].map((v) => (
              <div key={v} className="swatch" style={{ background: `var(${v})` }} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2>Buttons</h2>
        <div className="card">
          <div className="row">
            <Button>继续</Button>
            <Button variant="tinted">添加</Button>
            <Button variant="gray">稍后</Button>
            <Button variant="plain">取消</Button>
          </div>
          <div className="row">
            <Button size="small">小</Button>
            <Button size="regular" icon={icons.plus}>新建</Button>
            <Button size="large" role="destructive">删除</Button>
          </div>
          <Button size="large" fullWidth>立即开始</Button>
        </div>
        <div className="glass-stage" style={{ marginTop: 12 }}>
          <div className="row">
            <Button variant="glass">玻璃按钮</Button>
            <Button variant="glass" tint="var(--ad-blue)">着色玻璃</Button>
            <Button variant="glass" icon={icons.share} aria-label="分享" />
          </div>
        </div>
      </section>

      <section>
        <h2>Lists</h2>
        <List style="grouped">
          <ListSection header="连接" footer="飞行模式开启时关闭无线连接">
            <ListRow title="飞行模式" icon={icons.plane} iconBackground="var(--ad-orange)" trailing={<Toggle checked={plane} onChange={setPlane} />} />
            <ListRow title="无线局域网" icon={icons.wifi} iconBackground="var(--ad-blue)" value="HomeWiFi" accessory="chevron" onClick={() => {}} />
            <ListRow title="通知" icon={icons.bell} iconBackground="var(--ad-red)" accessory="chevron" onClick={() => setNotice(true)} />
          </ListSection>
          <ListSection>
            <ListRow title="通用" icon={icons.gear} iconBackground="var(--ad-gray)" accessory="chevron" onClick={() => {}} />
            <ListRow title="立即备份" variant="button" onClick={() => {}} />
          </ListSection>
        </List>
      </section>

      <section>
        <h2>长文字列表</h2>
        <List style="grouped">
          <ListSection header="任务" footer="长标题和副标题完整换行，右侧标签贴右">
            <ListRow title="指南针三把锁与接口" subtitle="长线和波段趋势生成公式还没破解，继续分段研究，直到数据九成像为止" value="长任务" accessory="chevron" onClick={() => setSheet(true)} />
            <ListRow title="Muse 管家设计与组件修复" subtitle="底部毛玻璃六段切换，任务、体检、记忆、清理、画像、时间轴合在一起" value="进行中" accessory="chevron" onClick={() => setSheet(true)} />
            <ListRow title="节奏" value="每 30 分钟检查一次，异常才汇报" />
          </ListSection>
        </List>
      </section>

      <section>
        <h2>Controls</h2>
        <div className="card">
          <SegmentedControl segments={[{ label: "日" }, { label: "周" }, { label: "月" }, { label: "年" }]} selectedIndex={seg} onChange={setSeg} />
          <SegmentedControl size="large" segments={[{ label: "日" }, { label: "周" }, { label: "月" }, { label: "年" }]} selectedIndex={seg} onChange={setSeg} />
          <div className="row between"><span className="label">Wi-Fi</span><Toggle checked={wifi} onChange={setWifi} /></div>
          <Slider value={volume} onValueChange={setVolume} />
          <div className="row between"><span className="label">数量 {count}</span><Stepper value={count} min={0} max={10} onValueChange={setCount} /></div>
          <div className="row between"><span className="label">排序</span>
            <PopUpButton label="排序" value={sort} onChange={setSort} options={[{ label: "最新", value: "new" }, { label: "最热", value: "hot" }, { label: "价格", value: "price" }]} />
          </div>
          <PageControl count={5} currentIndex={page} onChange={setPage} />
          <ProgressIndicator variant="linear" value={0.65} />
          <div className="row"><ProgressIndicator variant="circular" /><ProgressIndicator variant="circular" size={28} /><ProgressIndicator variant="linear" /></div>
        </div>
      </section>

      <section>
        <h2>Checkbox / Radio / ComboBox</h2>
        <div className="card">
          <div className="row">
            <Checkbox label="自动备份" checked={agree} onChange={setAgree} />
            <Checkbox label="半选" indeterminate />
            <Checkbox label="禁用" disabled />
          </div>
          <div className="row">
            <Radio label="选项一" value="a" checked={choice === "a"} onChange={setChoice} />
            <Radio label="选项二" value="b" checked={choice === "b"} onChange={setChoice} />
            <Radio label="禁用" value="c" disabled />
          </div>
          <div className="row">
            <ComboBox label="城市" placeholder="输入或选择" value={combo} onChange={setCombo} options={[
              { label: "北京", value: "bj" }, { label: "上海", value: "sh" },
              { label: "广州", value: "gz" }, { label: "深圳", value: "sz" },
            ]} />
          </div>
        </div>
      </section>

      <section>
        <h2>Text Fields</h2>
        <div className="card">
          <SearchField placeholder="搜索" showCancel />
          <TextField label="姓名" placeholder="输入姓名" clearButton />
          <TextField placeholder="备注" style="plain" />
        </div>
      </section>

      <section>
        <h2>Picker</h2>
        <div className="card">
          <Picker value={fruit} onChange={setFruit} options={[
            { label: "苹果", value: "apple" }, { label: "香蕉", value: "banana" },
            { label: "橙子", value: "orange" }, { label: "葡萄", value: "grape" },
            { label: "西瓜", value: "melon" }, { label: "桃子", value: "peach" },
          ]} />
        </div>
      </section>

      <section>
        <h2>Overlays</h2>
        <div className="card">
          <div className="row">
            <Button variant="tinted" onClick={() => setAlert(true)}>Alert</Button>
            <Button variant="tinted" onClick={() => setActions(true)}>Action Sheet</Button>
            <Button variant="tinted" onClick={() => setSheet(true)}>Sheet</Button>
            <Button variant="tinted" onClick={() => setActivity(true)}>分享</Button>
            <Menu trigger={<Button variant="tinted">Menu</Button>} items={[
              { label: "复制", icon: icons.copy },
              { label: "分享", icon: icons.share },
              { separator: true },
              { label: "删除", icon: icons.trash, role: "destructive" },
            ]} />
            <Popover trigger={<Button variant="tinted">Popover</Button>}>
              <div style={{ padding: 16 }}>
                <div className="ad-headline">标题</div>
                <div className="ad-subhead" style={{ color: "var(--ad-secondary-label)" }}>玻璃浮层内容</div>
              </div>
            </Popover>
          </div>
        </div>
      </section>

      <section>
        <h2>Empty State</h2>
        <div className="card">
          <EmptyState icon={icons.star} title="暂无收藏" message="收藏的内容会出现在这里" actionLabel="去看看" onAction={() => {}} />
        </div>
      </section>

      <section>
        <h2>Sidebar / Window</h2>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <Sidebar selectedId={side} onChange={setSide} sections={[
            { header: "资料库", items: [
              { id: "home", label: "首页", icon: icons.home },
              { id: "chart", label: "行情", icon: icons.chart, badge: "3" },
              { id: "me", label: "我的", icon: icons.person },
            ] },
          ]} />
        </div>
        <div style={{ marginTop: 12 }}>
          <Window title="窗口">
            <div style={{ padding: 16 }} className="ad-body">桌面窗口形态，红黄绿按钮，圆角阴影。</div>
          </Window>
        </div>
      </section>

      <section>
        <h2>Toolbar</h2>
        <Toolbar items={[
          { icon: icons.share, label: "分享" },
          { icon: icons.star, label: "收藏" },
          { icon: icons.plus, label: "新建", role: "prominent", group: "new" },
        ]} />
      </section>

      <div className="tabbar-wrap">
        <TabBar
          tabs={[
            { label: "任务", icon: icons.home, badge: "2" },
            { label: "体检", icon: icons.chart },
            { label: "记忆", icon: icons.star },
            { label: "清理", icon: icons.trash },
            { label: "画像", icon: icons.person },
            { label: "时间轴", icon: icons.bell },
          ]}
          selectedIndex={tab}
          onChange={setTab}
          separateSearch
          onSearch={() => {}}
        />
      </div>

      <Alert open={alert} onClose={() => setAlert(false)} title="删除这条记录" message="删除后无法恢复" actions={[
        { label: "取消", role: "cancel" },
        { label: "删除", role: "destructive", preferred: true },
      ]} />
      <ActionSheet open={actions} onClose={() => setActions(false)} title="选择操作" actions={[
        { label: "分享" }, { label: "复制链接" },
        { label: "删除", role: "destructive" }, { label: "取消", role: "cancel" },
      ]} />
      <Sheet open={sheet} onClose={() => setSheet(false)} detents={["medium", "large"]} initialDetent="large" title="指南针三把锁与接口"
        footer={<><Button size="large" variant="gray" onClick={() => setSheet(false)}>申请关闭</Button><Button size="large" onClick={() => setSheet(false)}>申请标完成</Button></>}>
        <List style="grouped">
          <ListSection header="状态">
            <ListRow title="节奏" value="每 30 分钟检查一次" />
            <ListRow title="上次" value="2026-12-27 下午完成双九成验收，继续研究趋势公式" />
            <ListRow title="完成条件" value="最终三把锁数据至少九成像，破解或自研都可以" />
            <ListRow title="下一步" value="分段并行研究长线和波段趋势生成公式" />
          </ListSection>
        </List>
      </Sheet>
      <ActivityView open={activity} onClose={() => setActivity(false)} title="分享"
        apps={[
          { label: "微信", icon: icons.share, iconBackground: "var(--ad-green)" },
          { label: "邮件", icon: icons.bell, iconBackground: "var(--ad-blue)" },
          { label: "信息", icon: icons.star, iconBackground: "var(--ad-orange)" },
        ]}
        actions={[{ label: "复制链接", icon: icons.copy }, { label: "收藏", icon: icons.star }]}
      />
      <Notification open={notice} onClose={() => setNotice(false)} title="提醒" message="这是一条 iOS 通知横幅" time="现在" icon={icons.bell} iconBackground="var(--ad-red)" />
    </div>
  );
}


/** Muse 管家 v7 设计图复刻 + iOS 27 组件包量取值。 */
function DesignPage(): ReactNode {
  const [tab, setTab] = useState(0);
  const [sheet, setSheet] = useState(false);
  const values: Array<[string, string, string]> = [
    ["分组卡片左右边距", "16", "设计图量取"],
    ["分区标题文字内缩", "16，与行内容对齐", "设计图量取"],
    ["分区间距", "20", "设计图量取"],
    ["行左右内边距", "16", "设计图量取"],
    ["行高", "Regular 52 / Large 68", "设计图量取"],
    ["行标题 / 副标题字号", "17 / 15", "设计图量取"],
    ["弹层抓手", "60×4，y=5", "设计图量取"],
    ["弹层标题", "y=27，高 22，17 Semibold 居中，工具栏高 70", "设计图量取"],
    ["底部大按钮高", "50", "设计图量取"],
    ["分区标题字号字重", "17 Semibold", "设计图 + Konsta / Framework7 一致"],
    ["分隔线左内缩", "16", "设计图未定，三家共识"],
    ["弹层底部操作区", "左右 16，上下 16，按钮间距 16 等宽", "设计图未定，三家共识"],
  ];
  return (
    <div className="demo ad-container">
      <NavigationBar title="设计图" size="large" />
      <p className="sub">Muse 管家 v7 定版复刻 · 用真组件搭 · <a href="./">返回组件展示</a></p>

      <section>
        <h2>任务页</h2>
        <div className="phone">
          <div className="phone-body">
            <p className="conclusion">3 件要留意</p>
            <List style="grouped">
              <ListSection header="异常">
                <ListRow title="指南针三把锁与接口" subtitle="趋势公式还没破解，继续分段研究" value="长任务" accessory="chevron" onClick={() => setSheet(true)} />
                <ListRow title="组件库在线字体" subtitle="安卓手机上确认 MiSans 是否生效" value="待确认" accessory="chevron" onClick={() => setSheet(true)} />
              </ListSection>
              <ListSection>
                <ListRow title="定时任务" accessory="chevron" onClick={() => {}} />
                <ListRow title="跟踪事项" accessory="chevron" onClick={() => {}} />
                <ListRow title="记录" accessory="chevron" onClick={() => {}} />
              </ListSection>
            </List>
          </div>
          <TabBar tabs={[
            { label: "任务", icon: icons.home, badge: "3" },
            { label: "体检", icon: icons.chart },
            { label: "记忆", icon: icons.star },
            { label: "清理", icon: icons.trash },
            { label: "画像", icon: icons.person },
            { label: "时间轴", icon: icons.bell },
          ]} selectedIndex={tab} onChange={setTab} />
        </div>
      </section>

      <section>
        <h2>体检页</h2>
        <div className="phone">
          <div className="phone-body center">
            <div className="ring"><span>92</span></div>
            <p className="sub" style={{ margin: 0 }}>健康分 = 真实公式结果，无比例弧、无百分比</p>
            <Button size="large" fullWidth>提交清理申请</Button>
            <List style="grouped">
              <ListSection header="计数">
                <ListRow title="记忆" value="85" />
                <ListRow title="任务" value="85" />
                <ListRow title="清理轮次" value="5" />
              </ListSection>
            </List>
          </div>
          <TabBar tabs={[
            { label: "任务", icon: icons.home, badge: "3" },
            { label: "体检", icon: icons.chart },
            { label: "记忆", icon: icons.star },
            { label: "清理", icon: icons.trash },
            { label: "画像", icon: icons.person },
            { label: "时间轴", icon: icons.bell },
          ]} selectedIndex={1} onChange={setTab} />
        </div>
      </section>

      <section>
        <h2>详情弹层</h2>
        <div className="card">
          <Button size="large" fullWidth onClick={() => setSheet(true)}>打开任务详情弹层</Button>
        </div>
      </section>

      <section>
        <h2>iOS 27 组件包量取值</h2>
        <List style="grouped">
          <ListSection header="数值" footer="只放咱们量到的数值，不放苹果组件包文件">
            {values.map(([name, value, source]) => (
              <ListRow key={name} title={name} subtitle={source} value={value} />
            ))}
          </ListSection>
        </List>
      </section>

      <Sheet open={sheet} onClose={() => setSheet(false)} detents={["medium", "large"]} initialDetent="large" title="指南针三把锁与接口"
        footer={<><Button size="large" variant="gray" onClick={() => setSheet(false)}>申请关闭</Button><Button size="large" onClick={() => setSheet(false)}>申请标完成</Button></>}>
        <List style="grouped">
          <ListSection header="状态">
            <ListRow title="节奏" value="每 30 分钟检查一次" />
            <ListRow title="上次" value="双九成验收完成，继续研究趋势公式" />
            <ListRow title="完成条件" value="最终三把锁数据至少九成像" />
            <ListRow title="下一步" value="分段并行研究长线和波段趋势" />
          </ListSection>
        </List>
      </Sheet>
    </div>
  );
}


/** 设计目标 vs 真组件并排对照，员工找差异用。 */
function ComparePage(): ReactNode {
  const [sheet, setSheet] = useState(false);
  const rows: Array<[string, string, string, string]> = [
    ["卡片左右边距", "16", "16", "一致"],
    ["分区标题", "17 Semibold，内缩 16", "17 Semibold，内缩 16", "一致"],
    ["分区间距", "20", "20", "一致"],
    ["行高 Regular / Large", "52 / 68", "52 / 68", "一致"],
    ["行标题 / 副标题", "17 / 15", "17 / 15", "一致"],
    ["分隔线左内缩", "16（三家共识）", "16", "一致"],
    ["弹层抓手", "60×4，y=5", "60×4，y=5", "一致"],
    ["弹层标题", "y=27，17 Semibold", "y=27，17 Semibold", "一致"],
    ["底部按钮", "高 50，间距 16，左右 16", "高 50，间距 16，左右 16", "一致"],
    ["长文字换行", "完整换行不截断", "完整换行不截断", "一致"],
    ["内容列宽度", "占满，右标签贴右", "占满，右标签贴右", "一致"],
  ];
  const phone = (live: boolean): ReactNode => (
    <div className="phone">
      <div className="phone-body">
        <p className="conclusion">3 件要留意</p>
        <List style="grouped">
          <ListSection header="异常">
            <ListRow title="指南针三把锁与接口" subtitle="趋势公式还没破解，继续分段研究" value="长任务" accessory="chevron" onClick={() => live && setSheet(true)} />
            <ListRow title="组件库在线字体" subtitle="安卓手机上确认 MiSans 是否生效" value="待确认" accessory="chevron" onClick={() => live && setSheet(true)} />
          </ListSection>
          <ListSection>
            <ListRow title="定时任务" accessory="chevron" onClick={() => {}} />
            <ListRow title="记录" accessory="chevron" onClick={() => {}} />
          </ListSection>
        </List>
        <div className="annot">卡片边距 16 · 分区标题 17 · 行高 52/68 · 分隔线内缩 16</div>
      </div>
      <TabBar tabs={[
        { label: "任务", icon: icons.home, badge: "3" },
        { label: "体检", icon: icons.chart },
        { label: "记忆", icon: icons.star },
        { label: "清理", icon: icons.trash },
        { label: "画像", icon: icons.person },
        { label: "时间轴", icon: icons.bell },
      ]} selectedIndex={0} onChange={() => {}} />
    </div>
  );
  return (
    <div className="demo compare ad-container">
      <NavigationBar title="对照" size="large" />
      <p className="sub">左设计目标，右真组件，同内容同宽 390 · <a href="./">组件展示</a> · <a href="#design">设计图</a> · <a href="#compare">对照</a></p>
      <div className="compare-grid">
        <div><h2 className="compare-h">设计目标 v7</h2>{phone(false)}</div>
        <div><h2 className="compare-h">真组件 27.0.11（点行开弹层）</h2>{phone(true)}</div>
      </div>
      <section style={{ marginTop: 28 }}>
        <h2>差异清单</h2>
        <List style="grouped">
          <ListSection header="目标 vs 实际" footer="员工发现不一致，在这里对数值">
            {rows.map(([name, target, actual, verdict]) => (
              <ListRow key={name} title={name} subtitle={`目标 ${target}`} value={`${actual} · ${verdict}`} />
            ))}
          </ListSection>
        </List>
      </section>
      <Sheet open={sheet} onClose={() => setSheet(false)} detents={["medium", "large"]} initialDetent="large" title="指南针三把锁与接口"
        footer={<><Button size="large" variant="gray" onClick={() => setSheet(false)}>申请关闭</Button><Button size="large" onClick={() => setSheet(false)}>申请标完成</Button></>}>
        <List style="grouped">
          <ListSection header="状态" footer="抓手 y=5 · 标题 y=27 17 Semibold · 按钮高 50 间距 16">
            <ListRow title="节奏" value="每 30 分钟检查一次" />
            <ListRow title="完成条件" value="最终三把锁数据至少九成像" />
          </ListSection>
        </List>
      </Sheet>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {window.location.hash === "#design" ? <DesignPage /> : window.location.hash === "#compare" ? <ComparePage /> : <Demo />}
  </StrictMode>,
);
