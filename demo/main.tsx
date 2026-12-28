import { memo, StrictMode, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  ActionSheet, ActivityView, Alert, Button, Checkbox, ColorPicker, ComboBox,
  DateTimePicker, EmptyState, FaceID, Keyboard, List, ListRow,
  Layout, ListSection, Menu, NavigationBar, Notification, PageControl, Picker,
  PopUpButton, Popover, ProductBezel, ProgressIndicator, Radio, SearchField, SegmentedControl,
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
  play: <Glyph d="M7 4.5v15l13-7.5z" />,
  close: <Glyph d="M6 6l12 12M18 6L6 18" />,
  check: <Glyph d="M4.5 12.5l5 5L19.5 7" />,
};

/** 每个区自带状态：点哪个控件只重渲染那个区，不整页刷新。 */
const ColorsSection = memo(function ColorsSection(): ReactNode {
  return (
      <section id="colors">
        <h2>Colors</h2>
        <div className="card">
          <div className="swatches">{["--ad-red","--ad-orange","--ad-yellow","--ad-green","--ad-mint","--ad-teal","--ad-cyan","--ad-blue","--ad-indigo","--ad-purple","--ad-pink","--ad-gray"].map((v)=>(<div key={v} className="swatch" style={{background:`var(${v})`}} />))}</div>
          <div className="label">Dark</div>
          <div className="swatches">{["#ff4245","#ff9230","#ffd600","#30d158","#00dac3","#00d2e0","#3cd3fe","#0091ff","#6d7cff","#db34f2","#ff375f","#8e8e93"].map((v)=>(<div key={v} className="swatch" style={{background:v}} />))}</div>
          <div className="label">Grays</div>
          <div className="swatches">{["#8e8e93","#aeaeb2","#c7c7cc","#d1d1d6","#e5e5ea","#f2f2f7"].map((v)=>(<div key={v} className="swatch" style={{background:v}} />))}</div>
        </div>
      </section>
  );
});

const MaterialsSection = memo(function MaterialsSection(): ReactNode {
  return (
      <section id="materials">
        <h2>Materials</h2>
        <div className="glass-stage"><div className="row"><Button variant="glass">Glass</Button><Button variant="glass" tint="var(--ad-blue)">Tinted Glass</Button><Button variant="glass" icon={icons.share} aria-label="Share" /></div></div>
      </section>
  );
});

const TextStylesSection = memo(function TextStylesSection(): ReactNode {
  return (
      <section id="text-styles">
        <h2>Text Styles and Dynamic Type</h2>
        <div className="card">
          <div className="ad-large-title">Large Title</div><div className="ad-title1">Title 1</div><div className="ad-title2">Title 2</div><div className="ad-title3">Title 3</div><div className="ad-headline">Headline</div><div className="ad-body">Body</div><div className="ad-callout">Callout</div><div className="ad-subhead">Subhead</div><div className="ad-footnote">Footnote</div><div className="ad-caption1">Caption 1</div><div className="ad-caption2">Caption 2</div>
        </div>
      </section>
  );
});

const LayoutGuidesSection = memo(function LayoutGuidesSection(): ReactNode {
  const [plane, setPlane] = useState(false);
  return (
      <section id="layout-guides">
        <h2>Layout Guides</h2>
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          <Layout fullHeight={false}>
            <List style="grouped">
              <ListSection header="Header" footer="Footer">
                <ListRow title="Title" subtitle="Subtitle" value="Detail" accessory="chevron" onClick={() => {}} />
                <ListRow title="Title" value="Detail" trailing={<Toggle checked={plane} onChange={setPlane} />} />
              </ListSection>
            </List>
          </Layout>
        </div>
      </section>
  );
});

const ProductBezelsSection = memo(function ProductBezelsSection(): ReactNode {
  return (
      <section id="product-bezels">
        <h2>Product Bezels</h2>
        <ProductBezel style={{ maxWidth: 340 }} />
      </section>
  );
});

const NotificationSection = memo(function NotificationSection(): ReactNode {
  const [notice, setNotice] = useState(false);
  return (
      <section id="notification">
        <h2>Notification</h2>
        <div className="card">
          <div className="row"><Button variant="gray" onClick={()=>setNotice(true)}>Notification</Button></div>
        </div>
      <Notification open={notice} onClose={() => setNotice(false)} title="App Name" message="Notification Content" time="now" icon={icons.bell} iconBackground="var(--ad-red)" />
      </section>
  );
});

const ActivityViewsSection = memo(function ActivityViewsSection(): ReactNode {
  const [actions, setActions] = useState(false);
  const [activity, setActivity] = useState(false);
  return (
      <section id="activity-views">
        <h2>Activity Views</h2>
        <div className="card">
          <div className="row"><Button variant="gray" onClick={()=>setActivity(true)}>Share</Button></div>
        </div>
      <ActivityView open={activity} onClose={() => setActivity(false)} title="Share"
        apps={[
          { label: "Messages", icon: icons.share, iconBackground: "var(--ad-green)" },
          { label: "Mail", icon: icons.bell, iconBackground: "var(--ad-blue)" },
          { label: "Notes", icon: icons.star, iconBackground: "var(--ad-orange)" },
        ]}
        actions={[{ label: "Copy", icon: icons.copy }, { label: "Add to Favorites", icon: icons.star }]}
      />
      </section>
  );
});

const ActionSheetsSection = memo(function ActionSheetsSection(): ReactNode {
  const [actions, setActions] = useState(false);
  return (
      <section id="action-sheets">
        <h2>Action Sheets</h2>
        <div className="card">
          <div className="row"><Button variant="gray" onClick={()=>setActions(true)}>Action Sheet</Button></div>
        </div>
      <ActionSheet open={actions} onClose={() => setActions(false)} title="A Short Title Is Best" message="A message should be a short, complete sentence." actions={[
        { label: "Action 1", role: "destructive" }, { label: "Action 2" }, { label: "Action 3" },
        { label: "Action 4" }, { label: "Action 5" }, { label: "Action 6" }, { label: "Action 7" },
      ]} />
      </section>
  );
});

const AlertsSection = memo(function AlertsSection(): ReactNode {
  const [alert, setAlert] = useState(false);
  const [actions, setActions] = useState(false);
  return (
      <section id="alerts">
        <h2>Alerts</h2>
        <div className="card">
          <div className="row"><Button variant="gray" onClick={()=>setAlert(true)}>Alert</Button></div>
        </div>
      <Alert open={alert} onClose={() => setAlert(false)} title="A Short Title Is Best" message="A message should be a short, complete sentence." actions={[
        { label: "Label", role: "cancel" },
        { label: "Label", preferred: true },
      ]} />
      </section>
  );
});

const ButtonsSection = memo(function ButtonsSection(): ReactNode {
  return (
      <section id="buttons">
        <h2>Buttons</h2>
        <div className="card">
          <div className="row"><Button size="small">Play</Button><Button>Play</Button><Button size="large">Play</Button><Button icon={icons.play}>Play</Button><Button icon={icons.play} aria-label="Play" /><Button disabled>Play</Button></div>
          <div className="row"><Button variant="gray" size="small">Play</Button><Button variant="gray">Play</Button><Button variant="gray" size="large">Play</Button><Button variant="gray" icon={icons.play}>Play</Button><Button variant="gray" icon={icons.play} aria-label="Play" /><Button variant="gray" disabled>Play</Button></div>
          <div className="row"><Button variant="plain" size="small">Play</Button><Button variant="plain">Play</Button><Button variant="plain" size="large">Play</Button><Button variant="plain" icon={icons.play}>Play</Button><Button variant="plain" disabled>Play</Button></div>
          <div className="row"><Button variant="gray" role="destructive">Play</Button><Button variant="plain" role="destructive">Play</Button><Button role="destructive">Play</Button></div>
          <div className="glass-stage"><div className="row"><Button variant="glass" size="small">Label</Button><Button variant="glass">Label</Button><Button variant="glass" size="large">Label</Button><Button variant="glass" tint="var(--ad-blue)">Label</Button><Button variant="glass" role="destructive">Label</Button><Button variant="glass" disabled>Label</Button></div></div>
        </div>
      </section>
  );
});

const ColorPickersSection = memo(function ColorPickersSection(): ReactNode {
  return (
      <section id="color-pickers">
        <h2>Color Pickers</h2>
        <ColorPicker />
      </section>
  );
});

const DateTimePickersSection = memo(function DateTimePickersSection(): ReactNode {
  const [fruit, setFruit] = useState("apple");
  return (
      <section id="date-time-pickers">
        <h2>Date and Time Pickers</h2>
        <div className="card" style={{padding:0,overflow:"hidden"}}><DateTimePicker /></div>
        <div className="card" style={{marginTop:12}}><DateTimePicker variant="compact" /></div>
        <div className="card" style={{marginTop:12}}><Picker value={fruit} onChange={setFruit} options={[{label:"Apple",value:"apple"},{label:"Banana",value:"banana"},{label:"Orange",value:"orange"},{label:"Grape",value:"grape"},{label:"Melon",value:"melon"},{label:"Peach",value:"peach"}]} /></div>
      </section>
  );
});

const EmptyStatesSection = memo(function EmptyStatesSection(): ReactNode {
  return (
      <section id="empty-states">
        <h2>Empty States</h2>
        <div className="card">
          <EmptyState icon={icons.star} title="VIP" message="Quickly access mail from important people in your VIP mailbox." />
          <EmptyState icon={icons.bell} title="No Reminders" message="You’ve completed all tasks." />
          <EmptyState icon={icons.plus} title="No Notes" message="Start by adding a note." />
        </div>
      </section>
  );
});

const FaceidSection = memo(function FaceidSection(): ReactNode {
  return (
      <section id="faceid">
        <h2>FaceID</h2>
        <div className="card"><FaceID /><FaceID state="success" /></div>
      </section>
  );
});

const KeyboardsSection = memo(function KeyboardsSection(): ReactNode {
  return (
      <section id="keyboards">
        <h2>Keyboards</h2>
        <div className="card" style={{padding:0,overflow:"hidden"}}><Keyboard /></div>
      </section>
  );
});

const ListsSection = memo(function ListsSection(): ReactNode {
  const [wifi, setWifi] = useState(true);
  const [plane, setPlane] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [count, setCount] = useState(3);
  const [sheet, setSheet] = useState(false);
  return (
      <section id="lists">
        <h2>Lists</h2>
        <List style="grouped">
          <ListSection header="Header" footer="Footer">
            <ListRow title="Title" subtitle="Subtitle" value="Detail" accessory="chevron" onClick={() => {}} />
            <ListRow title="Title" value="Detail" accessory="chevron" onClick={() => {}} />
            <ListRow title="Pop-up button" value="Label" accessory="chevron" onClick={() => {}} />
          </ListSection>
          <ListSection header="Header" footer="Footer">
            <ListRow title="Title" trailing={<Stepper value={count} min={0} max={10} onValueChange={setCount} />} />
            <ListRow title="Title" trailing={<Toggle checked={wifi} onChange={setWifi} />} />
            <ListRow title="Title" trailing={<Toggle checked={plane} onChange={setPlane} />} />
            <ListRow title="Title" trailing={<span style={{width:160,display:"block"}}><Slider value={volume} onValueChange={setVolume} /></span>} />
          </ListSection>
          <ListSection>
            <ListRow title="Action" variant="button" onClick={() => {}} />
            <ListRow title="Destructive Action" variant="button" destructive onClick={() => {}} />
            <ListRow title="Disabled Action" variant="button" disabled />
          </ListSection>
        </List>
        <div className="label" style={{margin:"20px 20px 8px"}}>Large</div>
        <List style="grouped">
          <ListSection header="Header" footer="Footer">
            <ListRow title="Title" subtitle="Subtitle text that wraps onto a second line so the full text stays visible" value="Detail" accessory="chevron" onClick={() => setSheet(true)} />
            <ListRow title="Title" subtitle="Subtitle text that wraps onto a second line so the full text stays visible" value="Detail" accessory="chevron" onClick={() => setSheet(true)} />
            <ListRow title="Title" value="Detail text that wraps onto a second line" />
          </ListSection>
        </List>
      </section>
  );
});

const MenusSection = memo(function MenusSection(): ReactNode {
  return (
      <section id="menus">
        <h2>Menus</h2>
        <div className="card">
          <div className="row"><Menu trigger={<Button variant="gray">Menu</Button>} items={[{label:"Copy",icon:icons.copy},{label:"Share",icon:icons.share},{separator:true},{label:"Delete",icon:icons.trash,role:"destructive"}]} /></div>
        </div>
      </section>
  );
});

const PageControlsSection = memo(function PageControlsSection(): ReactNode {
  const [count, setCount] = useState(3);
  const [page, setPage] = useState(1);
  return (
      <section id="page-controls">
        <h2>Page Controls</h2>
        <div className="card">
          <PageControl count={5} currentIndex={page} onChange={setPage} />
        </div>
      </section>
  );
});

const PopoversSection = memo(function PopoversSection(): ReactNode {
  return (
      <section id="popovers">
        <h2>Popovers</h2>
        <div className="card">
          <div className="row"><Popover trigger={<Button variant="gray">Popover</Button>}><div style={{padding:16}}><div className="ad-headline">Title</div><div className="ad-subhead" style={{color:"var(--ad-secondary-label)"}}>Subtitle</div></div></Popover></div>
        </div>
      </section>
  );
});

const ProgressIndicatorsSection = memo(function ProgressIndicatorsSection(): ReactNode {
  return (
      <section id="progress-indicators">
        <h2>Progress Indicators</h2>
        <div className="card">
          <ProgressIndicator variant="linear" value={0.65} /><div className="row"><ProgressIndicator variant="circular" /><ProgressIndicator variant="circular" size={28} /><ProgressIndicator variant="linear" /></div>
        </div>
      </section>
  );
});

const SegmentedControlsSection = memo(function SegmentedControlsSection(): ReactNode {
  const [seg, setSeg] = useState(0);
  return (
      <section id="segmented-controls">
        <h2>Segmented Controls</h2>
        <div className="card">
          <SegmentedControl segments={[{label:"Day"},{label:"Week"},{label:"Month"},{label:"Year"}]} selectedIndex={seg} onChange={setSeg} /><SegmentedControl size="large" segments={[{label:"Day"},{label:"Week"},{label:"Month"},{label:"Year"}]} selectedIndex={seg} onChange={setSeg} />
        </div>
      </section>
  );
});

const SheetsSection = memo(function SheetsSection(): ReactNode {
  const [sheet, setSheet] = useState(false);
  const [sheetDetent, setSheetDetent] = useState<"inspector" | "medium" | "large">("large");
  return (
      <section id="sheets">
        <h2>Sheets</h2>
        <div className="card">
          <div className="row"><Button variant="gray" onClick={()=>{setSheetDetent("large");setSheet(true);}}>Sheet</Button><Button variant="gray" onClick={()=>{setSheetDetent("inspector");setSheet(true);}}>Inspector</Button></div>
        </div>
      <Sheet key={sheetDetent} open={sheet} onClose={() => setSheet(false)} detents={["inspector", "medium", "large"]} initialDetent={sheetDetent} title="Title"
        leadingAction={<button type="button" className="ad-sheet-action" aria-label="Close" onClick={() => setSheet(false)}>{icons.close}</button>}
        trailingAction={<button type="button" className="ad-sheet-action ad-sheet-action--primary" aria-label="Done" onClick={() => setSheet(false)}>{icons.check}</button>}>
        <List style="grouped">
          <ListSection header="Header">
            <ListRow title="Title" value="Detail text that wraps onto a second line" />
            <ListRow title="Title" value="Detail text that wraps onto a second line" />
            <ListRow title="Title" value="Detail text that wraps onto a second line" />
            <ListRow title="Title" value="Detail text that wraps onto a second line" />
          </ListSection>
        </List>
      </Sheet>
      </section>
  );
});

const SidebarsSection = memo(function SidebarsSection(): ReactNode {
  const [side, setSide] = useState("home");
  return (
      <section id="sidebars">
        <h2>Sidebars</h2>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <Sidebar selectedId={side} onChange={setSide} sections={[
            { header: "Library", items: [
              { id: "home", label: "Recents", icon: icons.home },
              { id: "chart", label: "Favorites", icon: icons.chart, badge: "3" },
              { id: "me", label: "Shared", icon: icons.person },
            ] },
          ]} />
        </div>
        </section>
  );
});

const SlidersSection = memo(function SlidersSection(): ReactNode {
  const [volume, setVolume] = useState(0.6);
  return (
      <section id="sliders">
        <h2>Sliders</h2>
        <div className="card">
          <Slider value={volume} onValueChange={setVolume} />
        </div>
      </section>
  );
});

const SteppersSection = memo(function SteppersSection(): ReactNode {
  const [count, setCount] = useState(3);
  return (
      <section id="steppers">
        <h2>Steppers</h2>
        <div className="card">
          <div className="row between"><span className="label">Quantity {count}</span><Stepper value={count} min={0} max={10} onValueChange={setCount} /></div>
        </div>
      </section>
  );
});

const TabBarsSection = memo(function TabBarsSection(): ReactNode {
  const [tab, setTab] = useState(0);
  return (
      <section id="tab-bars">
        <h2>Tab Bars</h2>
        <div className="glass-stage">
          <TabBar className="specimen" tabs={[
            { label: "Label", icon: icons.home },
            { label: "Label", icon: icons.home },
            { label: "Label", icon: icons.home },
            { label: "Label", icon: icons.home },
          ]} selectedIndex={tab} onChange={setTab} />
          <TabBar className="specimen" tabs={[
            { label: "Label", icon: icons.home },
            { label: "Label", icon: icons.home },
            { label: "Label", icon: icons.home },
          ]} selectedIndex={tab} onChange={setTab} separateSearch onSearch={() => {}} />
        </div>
      </section>
  );
});

const TextFieldsSection = memo(function TextFieldsSection(): ReactNode {
  return (
      <section id="text-fields">
        <h2>Text Fields</h2>
        <div className="card">
          <SearchField placeholder="Search" showCancel /><TextField label="Label" placeholder="Label" clearButton /><TextField placeholder="Label" style="plain" />
        </div>
      </section>
  );
});

const TogglesSection = memo(function TogglesSection(): ReactNode {
  const [wifi, setWifi] = useState(true);
  return (
      <section id="toggles">
        <h2>Toggles</h2>
        <div className="card">
          <div className="row between"><span className="label">Wi-Fi</span><Toggle checked={wifi} onChange={setWifi} /></div>
        </div>
      </section>
  );
});

const ToolbarsSection = memo(function ToolbarsSection(): ReactNode {
  return (
      <section id="toolbars">
        <h2>Toolbars</h2>
        <Toolbar items={[
          { icon: icons.share, label: "Share" },
          { icon: icons.star, label: "Favorite" },
          { icon: icons.plus, label: "New", role: "prominent", group: "new" },
        ]} />
      </section>
  );
});

const MacosExtraSection = memo(function MacosExtraSection(): ReactNode {
  const [sort, setSort] = useState("new");
  const [agree, setAgree] = useState(true);
  const [choice, setChoice] = useState("a");
  const [combo, setCombo] = useState("");
  return (
      <section id="macos-extra">
        <h2>macOS Extra Components</h2>
        <div className="card">
          <div className="row"><Checkbox label="Label" checked={agree} onChange={setAgree} /><Checkbox label="Label" indeterminate /><Checkbox label="Disabled" disabled /></div>
          <div className="row"><Radio label="Label" value="a" checked={choice==="a"} onChange={setChoice} /><Radio label="Label" value="b" checked={choice==="b"} onChange={setChoice} /><Radio label="Disabled" value="c" disabled /></div>
          <div className="row"><ComboBox label="Label" placeholder="Label" value={combo} onChange={setCombo} options={[{label:"Label 1",value:"bj"},{label:"Label 2",value:"sh"},{label:"Label 3",value:"gz"},{label:"Label 4",value:"sz"}]} /></div>
          <div className="row between"><span className="label">Label</span><PopUpButton label="Label" value={sort} onChange={setSort} options={[{label:"Label 1",value:"new"},{label:"Label 2",value:"hot"},{label:"Label 3",value:"price"}]} /></div>
        </div>
        <div style={{marginTop:12}}><Window title="Window"><div style={{padding:16}} className="ad-body">Body</div></Window></div>
      </section>
  );
});

const BottomTabBar = memo(function BottomTabBar(): ReactNode {
  const [tab, setTab] = useState(0);
  return (
      <div className="tabbar-wrap">
        <TabBar
          tabs={[
            { label: "Label", icon: icons.home },
            { label: "Label", icon: icons.home },
            { label: "Label", icon: icons.home },
          ]}
          selectedIndex={tab}
          onChange={setTab}
          separateSearch
          onSearch={() => {}}
        />
      </div>
  );
});

function Demo(): ReactNode {

  return (
    <div className="demo ad-container">
      <NavigationBar title="Settings" size="large" actions={[{ icon: icons.search, label: "Search" }]} />
      <p className="sub">iOS 27 Components · React 19 · Version 27.0.19 · <a href="#design">Design</a> · <a href="#compare">Compare</a></p>

      <nav className="cat-nav"><a href="#colors">Colors</a><a href="#materials">Materials</a><a href="#text-styles">Text Styles</a><a href="#layout-guides">Layout Guides</a><a href="#product-bezels">Product Bezels</a><a href="#notification">Notification</a><a href="#activity-views">Activity Views</a><a href="#action-sheets">Action Sheets</a><a href="#alerts">Alerts</a><a href="#buttons">Buttons</a><a href="#color-pickers">Color Pickers</a><a href="#date-time-pickers">Date/Time Pickers</a><a href="#empty-states">Empty States</a><a href="#faceid">FaceID</a><a href="#keyboards">Keyboards</a><a href="#lists">Lists</a><a href="#menus">Menus</a><a href="#page-controls">Page Controls</a><a href="#popovers">Popovers</a><a href="#progress-indicators">Progress Indicators</a><a href="#segmented-controls">Segmented Controls</a><a href="#sheets">Sheets</a><a href="#sidebars">Sidebars</a><a href="#sliders">Sliders</a><a href="#steppers">Steppers</a><a href="#tab-bars">Tab Bars</a><a href="#text-fields">Text Fields</a><a href="#toggles">Toggles</a><a href="#toolbars">Toolbars</a><a href="#macos-extra">macOS Extra</a></nav>

      <ColorsSection />
      <MaterialsSection />
      <TextStylesSection />
      <LayoutGuidesSection />
      <ProductBezelsSection />
      <NotificationSection />
      <ActivityViewsSection />
      <ActionSheetsSection />
      <AlertsSection />
      <ButtonsSection />
      <ColorPickersSection />
      <DateTimePickersSection />
      <EmptyStatesSection />
      <FaceidSection />
      <KeyboardsSection />
      <ListsSection />
      <MenusSection />
      <PageControlsSection />
      <PopoversSection />
      <ProgressIndicatorsSection />
      <SegmentedControlsSection />
      <SheetsSection />
      <SidebarsSection />
      <SlidersSection />
      <SteppersSection />
      <TabBarsSection />
      <TextFieldsSection />
      <TogglesSection />
      <ToolbarsSection />
      <MacosExtraSection />
      <BottomTabBar />
    </div>
  );
}

/** Muse 管家 v7 设计图复刻 + iOS 27 组件包量取值。 */
function DesignPage(): ReactNode {
  const [tab, setTab] = useState(0);
  const [sheet, setSheet] = useState(false);
  const [sheetDetent, setSheetDetent] = useState<"inspector" | "medium" | "large">("large");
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
    ["分隔线左内缩", "16（取舍）", "行 Stack 底边框 1px 黑 12%，尾部内缩 16"],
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


/** 设计目标 vs 真组件对照。左列是独立规格 fixture：纯 div + 量取值
 *  内联样式，不用组件库组件；右列是真组件。差异表在运行时实测
 *  右列 DOM 计算 PASS/FAIL，不写死结论。 */
interface Metric {
  name: string;
  target: string;
  live: string;
  delta: string;
  verdict: "PASS" | "FAIL" | "说明" | "未量";
}

function SpecFixture(): ReactNode {
  // Measured Apple iOS 27 kit values, hand-rendered. No library code.
  const row = (title: string, sub: string | null, value: string, tall: boolean, sep: boolean): ReactNode => (
    <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, padding: "8px 16px", minHeight: tall ? 68 : 52, boxSizing: "border-box" }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ font: "400 17px/22px var(--ad-font)", letterSpacing: -0.43 }}>{title}</div>
        {sub && <div style={{ font: "400 15px/20px var(--ad-font)", letterSpacing: -0.24, color: "rgba(60,60,67,.6)" }}>{sub}</div>}
      </div>
      {value && <div style={{ font: "400 17px/22px var(--ad-font)", color: "rgba(60,60,67,.6)", textAlign: "right" }}>{value}</div>}
      <div style={{ color: "rgba(60,60,67,.3)", fontSize: 20, lineHeight: 1 }}>›</div>
      {sep && <div style={{ position: "absolute", left: 16, right: 0, bottom: 0, height: 0.5, background: "rgba(60,60,67,.18)" }} />}
    </div>
  );
  const card = (children: ReactNode): ReactNode => (
    <div style={{ margin: "0 16px", background: "#fff", borderRadius: 26, overflow: "hidden" }}>{children}</div>
  );
  return (
    <div className="phone spec-fixture">
      <div className="phone-body">
        <p className="conclusion">3 件要留意</p>
        <div>
          <div style={{ margin: "0 16px 8px", padding: "0 16px", font: "600 17px/22px var(--ad-font)", letterSpacing: -0.43, color: "rgba(60,60,67,.6)" }}>异常</div>
          {card(<>
            {row("指南针三把锁与接口", "趋势公式还没破解，继续分段研究", "长任务", true, true)}
            {row("组件库在线字体", "安卓手机上确认 MiSans 是否生效", "待确认", true, false)}
          </>)}
          <div style={{ margin: "6px 16px 0", padding: "0 16px", font: "400 13px/18px var(--ad-font)", color: "rgba(60,60,67,.6)" }}>分隔线：1px 黑 12%，尾部内缩 16</div>
        </div>
        <div style={{ marginTop: 20 }}>
          {card(<>
            {row("定时任务", null, "", false, true)}
            {row("记录", null, "", false, false)}
          </>)}
        </div>
        <div className="annot">规格 fixture：纯数值渲染，不用组件库</div>
      </div>
      <div style={{ margin: "0 16px 16px", height: 62, borderRadius: 31, background: "rgba(248,248,248,.72)", border: "0.5px solid rgba(255,255,255,.65)", display: "flex", alignItems: "center", justifyContent: "space-around", font: "500 11px/13px var(--ad-font)", color: "rgba(60,60,67,.6)" }}>
        <span style={{ color: "var(--ad-blue)" }}>任务</span><span>体检</span><span>记忆</span><span>清理</span><span>画像</span><span>时间轴</span>
      </div>
    </div>
  );
}

function ComparePage(): ReactNode {
  const [sheet, setSheet] = useState(() => window.location.hash === "#compare-sheet");
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const frameRef = useRef<HTMLDivElement>(null);
  const sheetHostRef = useRef<HTMLDivElement>(null);
  const [sheetHost, setSheetHost] = useState<HTMLDivElement | null>(null);

  const measure = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const q = (s: string) => frame.querySelector<HTMLElement>(s);
    const qa = (s: string) => [...frame.querySelectorAll<HTMLElement>(s)];
    const px = (n: number) => `${Math.round(n * 10) / 10}`;
    const out: Metric[] = [];
    const num = (name: string, target: number, live: number | null, unit = "") => {
      if (live == null || Number.isNaN(live)) {
        out.push({ name, target: `${target}${unit}`, live: "未量", delta: "—", verdict: "未量" });
        return;
      }
      const d = Math.round((live - target) * 10) / 10;
      out.push({
        name, target: `${target}${unit}`, live: `${px(live)}${unit}`,
        delta: d === 0 ? "0" : `${d > 0 ? "+" : ""}${d}`,
        verdict: Math.abs(d) <= 0.6 ? "PASS" : "FAIL",
      });
    };
    const fr = frame.getBoundingClientRect();
    const cardEl = q(".ad-list-section__card");
    const headerEl = q(".ad-list-section__header");
    const footerEl = q(".ad-list-section__footer");
    const rows = qa(".ad-list-row");
    const sections = qa(".ad-list-section");
    if (cardEl) num("卡片左右边距", 16, cardEl.getBoundingClientRect().left - fr.left - 1);
    if (headerEl) {
      const cs = getComputedStyle(headerEl);
      num("分区标题字号", 17, parseFloat(cs.fontSize));
      num("分区标题字重", 600, parseFloat(cs.fontWeight));
      num("分区标题文字内缩（距卡片边）", 16, parseFloat(cs.paddingLeft));
    }
    if (footerEl) num("分区脚注文字内缩（距卡片边）", 16, parseFloat(getComputedStyle(footerEl).paddingLeft));
    if (sections.length > 1) {
      const gap = sections[1].getBoundingClientRect().top - sections[0].getBoundingClientRect().bottom;
      num("分区间距", 20, gap);
    }
    if (rows[0]) {
      num("行左右内边距", 16, parseFloat(getComputedStyle(rows[0]).paddingLeft));
      num("Large 行高", 68, rows[0].getBoundingClientRect().height);
      const t = rows[0].querySelector<HTMLElement>(".ad-list-row__title");
      const st = rows[0].querySelector<HTMLElement>(".ad-list-row__subtitle");
      if (t) num("行标题字号", 17, parseFloat(getComputedStyle(t).fontSize));
      if (st) num("副标题字号", 15, parseFloat(getComputedStyle(st).fontSize));
      const sepLeft = parseFloat(getComputedStyle(rows[0], "::after").left);
      out.push({
        name: "分隔线左内缩", target: "1px 黑12% 尾16",
        live: `${px(sepLeft)}`, delta: "—", verdict: "说明",
      });
    }
    const regular = rows.find((r) => r.textContent?.includes("定时任务"));
    if (regular) num("Regular 行高", 52, regular.getBoundingClientRect().height);
    num("对照框宽", 390, fr.width);

    const sheetEl = sheetHostRef.current?.querySelector<HTMLElement>(".ad-sheet");
    if (sheetEl) {
      const sr = sheetEl.getBoundingClientRect();
      num("弹层宽（=框内宽）", Math.round(fr.width) - 2, sr.width);
      num("弹层顶圆角", 38, parseFloat(getComputedStyle(sheetEl).borderTopLeftRadius));
      const grab = sheetEl.querySelector<HTMLElement>(".ad-sheet-grabber");
      if (grab) {
        const gr = grab.getBoundingClientRect();
        num("抓手宽", 60, gr.width);
        num("抓手高", 4, gr.height);
        num("抓手 y", 5, gr.top - sr.top);
      }
      const title = sheetEl.querySelector<HTMLElement>(".ad-sheet-title");
      if (title) {
        const tr = title.getBoundingClientRect();
        num("弹层标题 y", 27, tr.top - sr.top);
        num("弹层标题高", 22, tr.height);
        num("弹层标题字号", 17, parseFloat(getComputedStyle(title).fontSize));
      }
      const content = sheetEl.querySelector<HTMLElement>(".ad-sheet-content");
      if (content) {
        num("弹层工具栏高（内容顶）", 70, content.getBoundingClientRect().top - sr.top + parseFloat(getComputedStyle(content).paddingTop));
        num("弹层内容左右内缩", 16, parseFloat(getComputedStyle(content).paddingLeft));
      }
      const footer = sheetEl.querySelector<HTMLElement>(".ad-sheet-footer");
      const btns = footer ? [...footer.querySelectorAll<HTMLElement>(".ad-button")] : [];
      if (footer) {
        const fcs = getComputedStyle(footer);
        num("弹层底部区左右内缩", 16, parseFloat(fcs.paddingLeft));
        num("弹层底部区上内缩", 16, parseFloat(fcs.paddingTop));
        num("弹层底部区下内缩", 16, parseFloat(fcs.paddingBottom));
      }
      if (btns[0]) {
        num("底部大按钮高", 50, btns[0].getBoundingClientRect().height);
        num("底部大按钮字号", 17, parseFloat(getComputedStyle(btns[0]).fontSize));
      }
      if (btns.length > 1) {
        const gap = btns[1].getBoundingClientRect().left - btns[0].getBoundingClientRect().right;
        num("底部按钮间距", 16, gap);
      }
    } else {
      out.push({ name: "弹层指标（抓手/标题/工具栏/底部按钮）", target: "见设计图页数值", live: "点右列行打开弹层后实测", delta: "—", verdict: "未量" });
    }
    setMetrics(out);
  }, []);

  useEffect(() => {
    const t = setTimeout(measure, 60);
    window.addEventListener("resize", measure);
    return () => { clearTimeout(t); window.removeEventListener("resize", measure); };
  }, [measure, sheet]);

  return (
    <div className="demo compare ad-container">
      <NavigationBar title="对照" size="large" />
      <p className="sub">左独立规格 fixture（纯量取值渲染），右真组件 27.0.19，同宽 390 · <a href="./">组件展示</a> · <a href="#design">设计图</a></p>
      <div className="compare-grid">
        <div><h2 className="compare-h">设计目标（规格 fixture）</h2><SpecFixture /></div>
        <div>
          <h2 className="compare-h">真组件（点行开弹层）</h2>
          <div className="phone" ref={frameRef}>
            <div className="phone-body" ref={(el) => { sheetHostRef.current = el; if (el && el !== sheetHost) setSheetHost(el); }} style={{ position: "relative" }}>
              <p className="conclusion">3 件要留意</p>
              <List style="grouped">
                <ListSection header="异常" footer="分隔线：1px 黑 12%，尾部内缩 16">
                  <ListRow title="指南针三把锁与接口" subtitle="趋势公式还没破解，继续分段研究" value="长任务" accessory="chevron" onClick={() => setSheet(true)} />
                  <ListRow title="组件库在线字体" subtitle="安卓手机上确认 MiSans 是否生效" value="待确认" accessory="chevron" onClick={() => setSheet(true)} />
                </ListSection>
                <ListSection>
                  <ListRow title="定时任务" accessory="chevron" onClick={() => {}} />
                  <ListRow title="记录" accessory="chevron" onClick={() => {}} />
                </ListSection>
              </List>
              <div className="annot">运行时实测见下方差异表</div>
              <Sheet open={sheet} onClose={() => setSheet(false)} detents={["large"]} initialDetent="large"
                presentation="sheet" container={sheetHost}
                title="指南针三把锁与接口"
                footer={<><Button size="large" variant="gray" onClick={() => setSheet(false)}>申请关闭</Button><Button size="large" onClick={() => setSheet(false)}>申请标完成</Button></>}>
                <List style="grouped">
                  <ListSection header="状态">
                    <ListRow title="节奏" value="每 30 分钟检查一次" />
                    <ListRow title="完成条件" value="最终三把锁数据至少九成像" />
                  </ListSection>
                </List>
              </Sheet>
            </div>
            <TabBar tabs={[
              { label: "任务", icon: icons.home, badge: "3" },
              { label: "体检", icon: icons.chart },
              { label: "记忆", icon: icons.star },
              { label: "清理", icon: icons.trash },
              { label: "画像", icon: icons.person }

            ]} selectedIndex={0} onChange={() => {}} />
          </div>
        </div>
      </div>
      <section style={{ marginTop: 28 }}>
        <h2>差异清单（运行时实测）</h2>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table className="metrics">
            <thead><tr><th>指标</th><th>目标</th><th>实测</th><th>差</th><th>判定</th></tr></thead>
            <tbody>
              {metrics.map((m) => (
                <tr key={m.name} className={m.verdict === "FAIL" ? "fail" : ""}>
                  <td>{m.name}</td><td>{m.target}</td><td>{m.live}</td><td>{m.delta}</td>
                  <td className={m.verdict === "PASS" ? "pass" : m.verdict === "FAIL" ? "fail-t" : ""}>{m.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sub" style={{ marginTop: 12 }}>
          分隔线：行 Stack 底边框 1px 黑 12%，尾部内缩 16（iOS 27 Sketch 包实测）。
        </p>
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {window.location.hash === "#design" ? <DesignPage /> : (window.location.hash === "#compare" || window.location.hash === "#compare-sheet") ? <ComparePage /> : <Demo />}
  </StrictMode>,
);
