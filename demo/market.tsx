import { useState } from "react";
import {
  AmountText, FingerMark, PercentText, PositionBar, PriceText,
  ProbabilityCard, RiskBanner, SignalBadge, Sparkline, YangGauge,
} from "../src";
import { ComponentPage, DemoBlock, Row } from "./ui";

/* Market and decision component pages. Values are example data passed in;
   no formulas, thresholds or rules live in these components. */

export function PriceTextPage() {
  return (
    <ComponentPage slug="price-text" title="PriceText 价格" desc="等宽价格数字，红涨绿跌由涨跌值决定。">
      <DemoBlock title="涨跌着色" desc="change 只决定颜色，数值本身不带方向。" code={`<PriceText value={3412.36} change={0.42} />
<PriceText value={3398.1} change={-0.86} />
<PriceText value={3405} />`}>
        <Row>
          <span>上证指数 <PriceText value={3412.36} change={0.42} /></span>
          <span>示例指数 <PriceText value={3398.1} change={-0.86} /></span>
          <span>中性 <PriceText value={3405} /></span>
        </Row>
        <p className="doc-text">示例数值</p>
      </DemoBlock>
      <DemoBlock title="小数位" code={`<PriceText value={12.5} precision={3} change={1} />`}>
        <PriceText value={12.5} precision={3} change={1} />
      </DemoBlock>
    </ComponentPage>
  );
}

export function PercentTextPage() {
  return (
    <ComponentPage slug="percent-text" title="PercentText 涨跌幅" desc="带正负号的百分比，颜色不单独传达信息。">
      <DemoBlock title="正负号与颜色" desc="上涨红色带加号，下跌绿色带减号。" code={`<PercentText value={2.84} />
<PercentText value={-0.86} />
<PercentText value={0} />`}>
        <Row>
          <PercentText value={2.84} />
          <PercentText value={-0.86} />
          <PercentText value={0} />
        </Row>
        <p className="doc-text">示例数值</p>
      </DemoBlock>
      <DemoBlock title="小数位" code={`<PercentText value={1.4} precision={1} />`}>
        <PercentText value={1.4} precision={1} />
      </DemoBlock>
    </ComponentPage>
  );
}

export function AmountTextPage() {
  return (
    <ComponentPage slug="amount-text" title="AmountText 金额" desc="金额自动换万和亿单位。">
      <DemoBlock title="单位换算" code={`<AmountText value={123456789} />
<AmountText value={68000000} />
<AmountText value={5200} />`}>
        <Row>
          <AmountText value={123456789} />
          <AmountText value={68000000} />
          <AmountText value={5200} />
        </Row>
        <p className="doc-text">示例数值</p>
      </DemoBlock>
      <DemoBlock title="带符号资金" desc="signed 显示加号并按红涨绿跌着色。" code={`<AmountText value={1160000000} signed />
<AmountText value={-320000000} signed />`}>
        <Row>
          <span>主力净流入 <AmountText value={1160000000} signed /></span>
          <span>主力净流出 <AmountText value={-320000000} signed /></span>
        </Row>
      </DemoBlock>
    </ComponentPage>
  );
}

export function SparklinePage() {
  return (
    <ComponentPage slug="sparkline" title="Sparkline 迷你走势" desc="列表行里的小走势线。">
      <DemoBlock title="涨跌走势" desc="默认按首尾涨跌着色，上涨红下跌绿。" code={`<Sparkline data={[1, 1.4, 1.2, 1.9, 2.4, 2.84]} />
<Sparkline data={[0.6, 0.2, -0.1, -0.5, -0.7, -0.86]} />`}>
        <Row>
          <span>电力 <Sparkline data={[1, 1.4, 1.2, 1.9, 2.4, 2.84]} /></span>
          <span>旅游酒店 <Sparkline data={[0.6, 0.2, -0.1, -0.5, -0.7, -0.86]} /></span>
        </Row>
        <p className="doc-text">示例序列</p>
      </DemoBlock>
      <DemoBlock title="尺寸" code={`<Sparkline data={data} width={140} height={44} />`}>
        <Sparkline data={[3380, 3395, 3388, 3402, 3408, 3412]} width={140} height={44} />
      </DemoBlock>
    </ComponentPage>
  );
}

export function SignalBadgePage() {
  return (
    <ComponentPage slug="signal-badge" title="SignalBadge 状态徽标" desc="观察、开仓、强开仓、危险四种状态，只渲染不判定。">
      <DemoBlock title="四种状态" desc="状态由页面或后端决定后传入。" code={`<SignalBadge state="observe" />
<SignalBadge state="open" />
<SignalBadge state="strong" />
<SignalBadge state="danger" />`}>
        <Row>
          <SignalBadge state="observe" />
          <SignalBadge state="open" />
          <SignalBadge state="strong" />
          <SignalBadge state="danger" />
        </Row>
      </DemoBlock>
      <DemoBlock title="附加说明" code={`<SignalBadge state="observe" detail="总仓上限 20%" />`}>
        <SignalBadge state="observe" detail="总仓上限 20%" />
        <p className="doc-text">示例状态</p>
      </DemoBlock>
    </ComponentPage>
  );
}

export function YangGaugePage() {
  const [value, setValue] = useState(89.5);
  return (
    <ComponentPage slug="yang-gauge" title="YangGauge 阳谱仪表" desc="阳谱与阴谱同屏显示，数值外部计算后传入。">
      <DemoBlock title="红背景示例" code={`<YangGauge value={89.5} background="红背景" />`}>
        <YangGauge value={value} background="红背景" />
        <Row>
          <button type="button" className="doc-chip" onClick={() => setValue(35.2)}>切到低位示例</button>
          <button type="button" className="doc-chip" onClick={() => setValue(89.5)}>切到高位示例</button>
        </Row>
        <p className="doc-text">示例数值，后端计算</p>
      </DemoBlock>
      <DemoBlock title="绿背景示例" code={`<YangGauge value={35.2} background="绿背景" />`}>
        <YangGauge value={35.2} background="绿背景" />
      </DemoBlock>
    </ComponentPage>
  );
}

export function FingerMarkPage() {
  return (
    <ComponentPage slug="finger-mark" title="FingerMark 金银手指" desc="金手指一二三级与银手指危险标记，银手指不分级。">
      <DemoBlock title="金手指三级" code={`<FingerMark kind="gold1" />
<FingerMark kind="gold2" />
<FingerMark kind="gold3" />`}>
        <Row>
          <FingerMark kind="gold1" />
          <FingerMark kind="gold2" />
          <FingerMark kind="gold3" />
        </Row>
      </DemoBlock>
      <DemoBlock title="银手指与日期" code={`<FingerMark kind="silver" detail="示例日期" />`}>
        <FingerMark kind="silver" detail="示例日期" />
        <p className="doc-text">示例标记，级别由外部决定</p>
      </DemoBlock>
    </ComponentPage>
  );
}

export function PositionBarPage() {
  const [value, setValue] = useState(18);
  return (
    <ComponentPage slug="position-bar" title="PositionBar 仓位条" desc="当前仓位与上限刻度同屏显示。">
      <DemoBlock title="带上限刻度" code={`<PositionBar value={18} cap={20} label="示例总仓" />`}>
        <PositionBar value={value} cap={20} label="示例总仓" />
        <Row>
          <button type="button" className="doc-chip" onClick={() => setValue(18)}>上限内示例</button>
          <button type="button" className="doc-chip" onClick={() => setValue(32)}>超上限示例</button>
        </Row>
      </DemoBlock>
      <DemoBlock title="无上限" code={`<PositionBar value={45} />`}>
        <PositionBar value={45} />
        <p className="doc-text">示例仓位</p>
      </DemoBlock>
    </ComponentPage>
  );
}

export function RiskBannerPage() {
  return (
    <ComponentPage slug="risk-banner" title="RiskBanner 风险横幅" desc="危险窗口与风险提醒横幅，文案外部决定。">
      <DemoBlock title="警告横幅" code={`<RiskBanner>危险窗口示例：未来两日波动放大，控制仓位。</RiskBanner>`}>
        <RiskBanner>危险窗口示例：未来两日波动放大，控制仓位。</RiskBanner>
      </DemoBlock>
      <DemoBlock title="危险横幅与操作" code={`<RiskBanner tone="danger"
  actions={<Button variant="plain" size="sm">查看详情</Button>}>
  银手指示例：停止开仓与加仓。
</RiskBanner>`}>
        <RiskBanner tone="danger"
          actions={<button type="button" className="doc-chip">查看详情</button>}>
          银手指示例：停止开仓与加仓。
        </RiskBanner>
      </DemoBlock>
    </ComponentPage>
  );
}

export function ProbabilityCardPage() {
  return (
    <ComponentPage slug="probability-card" title="ProbabilityCard 概率卡" desc="特大号概率数字，数值外部计算后传入。">
      <DemoBlock title="未来3日概率" code={`<ProbabilityCard value={62} detail="示例值，后端计算" />`}>
        <ProbabilityCard value={62} detail="示例值，后端计算" />
      </DemoBlock>
      <DemoBlock title="自定义标签" code={`<ProbabilityCard value={38} label="未来3日下跌概率"
  detail="示例值" />`}>
        <ProbabilityCard value={38} label="未来3日下跌概率" detail="示例值" />
      </DemoBlock>
    </ComponentPage>
  );
}
