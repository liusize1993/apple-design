/* API tables derived from the actual prop types in src. Events are split
   into the out table. A dash means no default. */

export type PropRow = [name: string, type: string, fallback: string, required: string, desc: string];
export type EventRow = [name: string, payload: string, desc: string];

export interface ApiDoc {
  props: PropRow[];
  events: EventRow[];
}

const size: PropRow = ["size", "sm | md | lg", "md", "否", "尺寸档位"];
const tone: PropRow = ["tone", "neutral | up | down | warning | danger", "neutral", "否", "语义色调，up 红 down 绿"];
const variant: PropRow = ["variant", "primary | secondary | plain | destructive", "primary", "否", "强调层级"];
const disabled: PropRow = ["disabled", "boolean", "false", "否", "禁用状态"];
const loading: PropRow = ["loading", "boolean", "false", "否", "加载状态"];
const className: PropRow = ["className", "string", "-", "否", "附加样式类名"];
const children: PropRow = ["children", "ReactNode", "-", "否", "内容插槽"];
const ariaLabel: PropRow = ["ariaLabel", "string", "-", "否", "无障碍标签"];

export const API: Record<string, ApiDoc> = {
  button: {
    props: [children,
      ["icon", "ReactNode", "-", "否", "图标插槽"],
      ["iconPosition", "leading | trailing", "leading", "否", "图标位置"],
      variant, size,
      ["width", "auto | full", "auto", "否", "宽度方式"],
      ["type", "button | submit | reset", "button", "否", "原生按钮类型"],
      ["selected", "boolean", "-", "否", "选中状态"],
      disabled, loading, ariaLabel, className],
    events: [["onPress", "无", "按下时触发"]],
  },
  card: {
    props: [children,
      ["header", "ReactNode", "-", "否", "头部插槽"],
      ["footer", "ReactNode", "-", "否", "底部插槽"],
      ["title", "ReactNode", "-", "否", "标题"],
      ["subtitle", "ReactNode", "-", "否", "副标题"],
      variant, size, tone,
      ["selected", "boolean", "false", "否", "选中状态"],
      disabled, loading, ariaLabel, className],
    events: [["onPress", "无", "整卡可点时按下触发"]],
  },
  list: {
    props: [
      ["items", "ListItem[]", "-", "是", "列表项，含 id 与 title，可带 subtitle、leading、trailing、disabled、tone"],
      ["selectionMode", "none | single | multiple", "none", "否", "选择方式"],
      ["value", "string | string[] | null", "-", "否", "选中值，受控"],
      ["defaultValue", "string | string[] | null", "-", "否", "初始选中值"],
      size, loading, disabled, ariaLabel, className],
    events: [["onSelect", "string | string[] | null", "选择变化时返回新值"]],
  },
  segmented: {
    props: [
      ["items", "SegmentedItem[]", "-", "是", "选项，含 value 与 label，可带 icon、disabled"],
      ["value", "string", "-", "否", "选中值，受控"],
      ["defaultValue", "string", "首个可用项", "否", "初始选中值"],
      size,
      ["width", "auto | full", "auto", "否", "宽度方式"],
      disabled, loading, ariaLabel, className],
    events: [["onChange", "string", "切换时返回新值"]],
  },
  tabs: {
    props: [
      ["items", "TabItem[]", "-", "是", "页签，含 value 与 label，可带 content、icon、disabled"],
      ["value", "string", "-", "否", "选中值，受控"],
      ["defaultValue", "string", "首个可用项", "否", "初始选中值"],
      size, disabled, loading, ariaLabel, className],
    events: [["onChange", "string", "切换时返回新值"]],
  },
  "search-field": {
    props: [
      ["value", "string", "-", "否", "输入值，受控"],
      ["defaultValue", "string", "-", "否", "初始输入值"],
      ["placeholder", "string", "-", "否", "占位文字"],
      ["label", "string", "-", "否", "无障碍标签"],
      ["name", "string", "-", "否", "表单字段名"],
      ["id", "string", "-", "否", "元素 id"],
      size, disabled, loading,
      ["clearLabel", "string", "Clear", "否", "清除按钮标签"],
      className],
    events: [
      ["onChange", "string", "输入变化时返回新值"],
      ["onSearch", "string", "提交搜索时返回关键词"],
      ["onClear", "无", "清除时触发"],
    ],
  },
  input: {
    props: [
      ["value", "string", "-", "否", "输入值，受控"],
      ["defaultValue", "string", "-", "否", "初始输入值"],
      ["label", "string", "-", "否", "字段标签"],
      ["placeholder", "string", "-", "否", "占位文字"],
      ["helperText", "ReactNode", "-", "否", "辅助文字"],
      tone, size,
      ["type", "text | email | number | password | search | tel | url", "text", "否", "输入类型"],
      ["name", "string", "-", "否", "表单字段名"],
      ["id", "string", "-", "否", "元素 id"],
      disabled, loading,
      ["clearLabel", "string", "Clear", "否", "清除按钮标签"],
      className],
    events: [
      ["onChange", "string", "输入变化时返回新值"],
      ["onClear", "无", "清除时触发"],
      ["onSubmit", "string", "回车提交时返回当前值"],
    ],
  },
  toggle: {
    props: [
      ["value", "boolean", "-", "否", "开关值，受控"],
      ["defaultValue", "boolean", "false", "否", "初始开关值"],
      ["label", "ReactNode", "-", "否", "标签"],
      ["description", "ReactNode", "-", "否", "说明文字"],
      size, disabled, loading,
      ["id", "string", "-", "否", "元素 id"],
      ["name", "string", "-", "否", "表单字段名"],
      ariaLabel, className],
    events: [["onChange", "boolean", "切换时返回新值"]],
  },
  checkbox: {
    props: [
      ["value", "boolean", "-", "否", "勾选值，受控"],
      ["defaultValue", "boolean", "false", "否", "初始勾选值"],
      ["label", "ReactNode", "-", "否", "标签"],
      ["description", "ReactNode", "-", "否", "说明文字"],
      size, disabled, loading,
      ["id", "string", "-", "否", "元素 id"],
      ["name", "string", "-", "否", "表单字段名"],
      ariaLabel, className],
    events: [["onChange", "boolean", "勾选变化时返回新值"]],
  },
  tag: {
    props: [children,
      ["value", "number", "-", "否", "数值，与 formatValue 配合显示"],
      ["formatValue", "value 转 string 的函数", "-", "否", "数值格式化"],
      tone, size,
      ["icon", "ReactNode", "-", "否", "图标插槽"],
      ["selected", "boolean", "false", "否", "选中状态"],
      disabled,
      ["removeLabel", "string", "Remove", "否", "移除按钮标签"],
      className],
    events: [
      ["onPress", "无", "按下时触发"],
      ["onRemove", "无", "点移除时触发"],
    ],
  },
  badge: {
    props: [children,
      ["value", "number", "-", "否", "角标数值"],
      ["formatValue", "value 转 string 的函数", "-", "否", "数值格式化"],
      tone, size, className],
    events: [],
  },
  avatar: {
    props: [
      ["src", "string", "-", "否", "头像图片地址"],
      ["alt", "string", "-", "否", "图片替代文字"],
      ["name", "string", "-", "否", "姓名，用于首字占位"],
      ["fallback", "ReactNode", "-", "否", "无图时的占位内容"],
      size,
      ["selected", "boolean", "false", "否", "选中状态"],
      disabled, loading, className],
    events: [["onPress", "无", "按下时触发"]],
  },
  progress: {
    props: [
      ["value", "number", "-", "否", "进度值，受控"],
      ["defaultValue", "number", "0", "否", "初始进度值"],
      ["label", "ReactNode", "-", "否", "标签"],
      ["showValue", "boolean", "false", "否", "是否显示数值"],
      ["valueFormatter", "value 转 string 的函数", "-", "否", "数值格式化"],
      size, tone, loading, ariaLabel, className],
    events: [],
  },
  skeleton: {
    props: [
      ["loading", "boolean", "true", "否", "为真显示骨架，为假显示 children"],
      children,
      ["shape", "text | rect | circle", "text", "否", "骨架形状"],
      ["lines", "number", "1", "否", "文本行数"],
      size,
      ["width", "CSSProperties width", "-", "否", "宽度"],
      ["height", "CSSProperties height", "-", "否", "高度"],
      ["radius", "sm | md | lg", "-", "否", "圆角档位"],
      ["ariaLabel", "string", "Loading", "否", "无障碍标签"],
      className],
    events: [],
  },
  "empty-state": {
    props: [
      ["title", "ReactNode", "-", "是", "标题"],
      ["description", "ReactNode", "-", "否", "说明文字"],
      ["icon", "ReactNode", "-", "否", "图标插槽"],
      ["action", "ReactNode", "-", "否", "操作插槽"],
      size, tone, className],
    events: [],
  },
  loading: {
    props: [
      ["loading", "boolean", "true", "否", "加载状态"],
      children,
      ["label", "ReactNode", "-", "否", "加载文字"],
      size, tone,
      ["layout", "inline | stacked", "inline", "否", "排列方式"],
      ariaLabel, className],
    events: [],
  },
  toast: {
    props: [
      ["open", "boolean", "-", "否", "显示状态，受控"],
      ["defaultOpen", "boolean", "false", "否", "初始显示状态"],
      ["message", "ReactNode", "-", "是", "提示主文案"],
      ["description", "ReactNode", "-", "否", "补充说明"],
      ["actionLabel", "string", "-", "否", "操作按钮文字"],
      ["dismissLabel", "string", "Dismiss", "否", "关闭按钮标签"],
      tone, size,
      ["placement", "top | bottom", "bottom", "否", "出现位置"],
      className],
    events: [
      ["onOpenChange", "boolean", "显示状态应变化时返回新值"],
      ["onDismiss", "无", "关闭时触发"],
      ["onAction", "无", "点操作按钮时触发"],
    ],
  },
  alert: {
    props: [
      ["open", "boolean", "-", "否", "显示状态，受控"],
      ["defaultOpen", "boolean", "true", "否", "初始显示状态"],
      ["title", "ReactNode", "-", "否", "标题"],
      ["description", "ReactNode", "-", "否", "说明文字"],
      children,
      ["icon", "ReactNode", "-", "否", "图标插槽"],
      ["action", "ReactNode", "-", "否", "操作插槽"],
      tone, size, loading,
      ["dismissLabel", "string", "Dismiss", "否", "关闭按钮标签"],
      className],
    events: [
      ["onOpenChange", "boolean", "显示状态应变化时返回新值"],
      ["onDismiss", "无", "关闭时触发"],
    ],
  },
  "app-shell": {
    props: [
      ["form", "auto | compact | regular", "auto", "否", "布局形态，auto 按容器宽度判定"],
      ["sidebar", "ReactNode", "-", "否", "桌面侧边栏插槽"],
      ["tabBar", "ReactNode", "-", "否", "手机底部导航插槽"],
      ["toolbar", "ReactNode", "-", "否", "顶部工具栏插槽"],
      ["children", "ReactNode", "-", "是", "页面内容，手机桌面同一份代码"]],
    events: [],
  },
  sidebar: {
    props: [
      ["items", "NavItem[]", "-", "是", "导航项，含 key 与 label，可带 icon、badge"],
      ["value", "string", "-", "否", "选中项 key，受控"],
      ["defaultValue", "string", "首项", "否", "初始选中项"],
      ["header", "ReactNode", "-", "否", "顶部插槽"],
      ["footer", "ReactNode", "-", "否", "底部插槽"]],
    events: [["onSelect", "string", "选择时返回选中项 key"]],
  },
  "tab-bar": {
    props: [
      ["items", "NavItem[]", "-", "是", "导航项，含 key 与 label，可带 icon、badge"],
      ["value", "string", "-", "否", "选中项 key，受控"],
      ["defaultValue", "string", "首项", "否", "初始选中项"]],
    events: [["onSelect", "string", "选择时返回选中项 key"]],
  },
  toolbar: {
    props: [
      ["title", "ReactNode", "-", "否", "标题"],
      ["leading", "ReactNode", "-", "否", "左侧插槽"],
      ["actions", "ReactNode", "-", "否", "右侧操作插槽"],
      children],
    events: [],
  },
  drawer: {
    props: [
      ["open", "boolean", "-", "是", "打开状态，页面受控"],
      ["title", "ReactNode", "-", "否", "标题"],
      size,
      ["placement", "auto | bottom | left | right", "auto", "否", "位置，auto 时手机底部桌面右侧"],
      ["footer", "ReactNode", "-", "否", "底部插槽"],
      ["children", "ReactNode", "-", "是", "抽屉内容"]],
    events: [["onClose", "mask | escape | button | swipe", "关闭时返回关闭原因"]],
  },
  dialog: {
    props: [
      ["open", "boolean", "-", "是", "打开状态，页面受控"],
      ["title", "ReactNode", "-", "否", "标题"],
      children,
      ["confirmLabel", "string", "-", "否", "确认按钮文字，省略则隐藏"],
      ["cancelLabel", "string", "取消", "否", "取消按钮文字"],
      ["destructive", "boolean", "-", "否", "确认按钮用危险样式"]],
    events: [
      ["onClose", "mask | escape | button | swipe", "关闭时返回关闭原因"],
      ["onConfirm", "无", "点确认时触发，页面负责关闭"],
    ],
  },
  table: {
    props: [
      ["columns", "TableColumn[]", "-", "是", "列定义，含 key、title，可带 align、sortable、priority、render"],
      ["data", "T[]", "-", "是", "行数据，页面持有，组件不改动"],
      ["rowKey", "row 转 string 的函数", "-", "是", "每行稳定 key"],
      ["loading", "boolean", "false", "否", "加载状态"],
      ["sort", "SortState", "-", "否", "当前排序，含 key 与 direction"],
      ["emptyText", "string", "暂无数据", "否", "空数据文案"]],
    events: [
      ["onSortChange", "SortState", "排序变化时返回 key 与 direction"],
      ["onRowClick", "T", "点行时返回该行数据"],
    ],
  },
  menu: {
    props: [
      ["trigger", "ReactNode", "-", "是", "触发器内容"],
      ["items", "MenuItem[]", "-", "是", "菜单项，含 key 与 label，可带 destructive、disabled"]],
    events: [["onSelect", "string", "选择时返回选中项 key"]],
  },
  select: {
    props: [
      ["options", "SelectOption[]", "-", "是", "选项，含 value 与 label，可带 disabled"],
      ["value", "string", "-", "否", "选中值，受控"],
      ["defaultValue", "string", "-", "否", "初始选中值"],
      ["placeholder", "string", "-", "否", "未选时占位文字"],
      size, disabled,
      ["label", "string", "-", "否", "无障碍标签"]],
    events: [["onChange", "string", "选择时返回新值"]],
  },
  "number-input": {
    props: [
      ["value", "number | null", "-", "否", "数值，受控，null 为空"],
      ["defaultValue", "number | null", "-", "否", "初始数值"],
      ["min", "number", "-", "否", "最小值"],
      ["max", "number", "-", "否", "最大值"],
      ["step", "number", "1", "否", "步进值"],
      ["precision", "number", "0", "否", "提交时保留小数位"],
      size, disabled,
      ["label", "string", "-", "否", "无障碍标签"]],
    events: [["onChange", "number | null", "提交时返回数值，清空返回 null"]],
  },
  tooltip: {
    props: [
      ["label", "ReactNode", "-", "是", "提示文字"],
      ["children", "ReactNode", "-", "是", "触发内容"]],
    events: [],
  },
  popover: {
    props: [
      ["trigger", "ReactNode", "-", "是", "触发器内容"],
      ["children", "ReactNode", "-", "是", "面板内容"],
      ["open", "boolean", "-", "否", "打开状态，受控"]],
    events: [["onOpenChange", "boolean", "打开状态应变化时返回新值"]],
  },
  "price-text": {
    props: [
      ["value", "number", "-", "是", "价格数值"],
      ["change", "number", "-", "否", "涨跌值，只决定颜色"],
      ["precision", "number", "2", "否", "小数位"]],
    events: [],
  },
  "percent-text": {
    props: [
      ["value", "number", "-", "是", "百分比数值，1.42 显示为 +1.42%"],
      ["precision", "number", "2", "否", "小数位"]],
    events: [],
  },
  "amount-text": {
    props: [
      ["value", "number", "-", "是", "金额，自动换万和亿单位"],
      ["signed", "boolean", "false", "否", "正数显示加号并着色"]],
    events: [],
  },
  sparkline: {
    props: [
      ["data", "number[]", "-", "是", "序列值，按顺序排列"],
      ["width", "number", "72", "否", "宽度像素"],
      ["height", "number", "28", "否", "高度像素"],
      ["tone", "neutral | up | down | warning | danger", "按首尾涨跌", "否", "线条色调"]],
    events: [],
  },
  "signal-badge": {
    props: [
      ["state", "observe | open | strong | danger", "-", "是", "状态，页面或后端决定"],
      ["detail", "ReactNode", "-", "否", "标签后附加文字"]],
    events: [],
  },
  "yang-gauge": {
    props: [
      ["value", "number", "-", "是", "阳谱值 0 到 100，外部计算"],
      ["background", "string", "-", "否", "背景状态文字，如红背景"]],
    events: [],
  },
  "finger-mark": {
    props: [
      ["kind", "gold1 | gold2 | gold3 | silver", "-", "是", "金手指级别或银手指，外部决定"],
      ["detail", "ReactNode", "-", "否", "标记旁附加文字"]],
    events: [],
  },
  "position-bar": {
    props: [
      ["value", "number", "-", "是", "当前仓位百分比 0 到 100"],
      ["cap", "number", "-", "否", "仓位上限百分比，显示刻度"],
      ["label", "string", "总仓", "否", "条上方标签"]],
    events: [],
  },
  "risk-banner": {
    props: [
      ["children", "ReactNode", "-", "是", "横幅文字，外部决定"],
      ["tone", "warning | danger", "warning", "否", "色调"],
      ["actions", "ReactNode", "-", "否", "操作插槽"]],
    events: [],
  },
  "probability-card": {
    props: [
      ["value", "number", "-", "是", "概率百分比 0 到 100，外部计算"],
      ["label", "string", "未来3日上涨概率", "否", "数字下方标签"],
      ["detail", "ReactNode", "-", "否", "标签下补充文字"]],
    events: [],
  },
};
