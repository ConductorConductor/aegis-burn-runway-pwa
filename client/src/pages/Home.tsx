/**
 * Terminal Reserve design reminder: A private neo-institutional fintech console.
 * Signal over decoration, OLED black surfaces, mono numbers, Aegis Green for safety,
 * and direct operational copy. Every control should feel calibrated and intentional.
 */
import { Button } from "@/components/ui/button";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Gauge,
  Goal,
  Landmark,
  LockKeyhole,
  PiggyBank,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  TrendingDown,
  WalletCards,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type CurrencySymbol = "$" | "€" | "£" | "৳" | "AED";
type View = "dashboard" | "settings";

interface FinancialProfile {
  liquidCash: number;
  fixedExpenses: number;
  variableExpenses: number;
  monthlyIncome: number;
  currency: CurrencySymbol;
}

interface SavingsGoal {
  name: string;
  amount: number;
  months: number;
}

interface StoredAegisState {
  profile: FinancialProfile;
  goal: SavingsGoal;
  scenarioCut: number;
}

const STORAGE_KEY = "aegis-runway-private-state-v1";
const LOGO_URL = "/manus-storage/aegis-shield-mark_44e4f4cd.png";
const HERO_URL = "/manus-storage/aegis-terminal-horizon_5cbfd14a.png";
const ARC_URL = "/manus-storage/aegis-runway-arc_573fc866.png";
const GRID_URL = "/manus-storage/aegis-reserve-grid_c15c25d9.png";
const BADGE_URL = "/manus-storage/aegis-reserve-badge_8bbe9667.png";

const currencyOptions: CurrencySymbol[] = ["$", "€", "£", "৳", "AED"];

const emptyProfile: FinancialProfile = {
  liquidCash: 0,
  fixedExpenses: 0,
  variableExpenses: 0,
  monthlyIncome: 0,
  currency: "$",
};

const defaultGoal: SavingsGoal = {
  name: "New laptop",
  amount: 2000,
  months: 6,
};

function asMoney(value: number, currency: CurrencySymbol, maximumFractionDigits = 0) {
  const safeValue = Number.isFinite(value) ? value : 0;
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(Math.max(0, safeValue));
  return currency === "AED" ? `AED ${formatted}` : `${currency}${formatted}`;
}

function asSignedMoney(value: number, currency: CurrencySymbol) {
  const formatted = asMoney(Math.abs(value), currency);
  if (value === 0) return formatted;
  return `${value > 0 ? "+" : "−"}${formatted}`;
}

function sanitizeNumber(value: number) {
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function numberInputValue(value: number) {
  return value === 0 ? "" : String(value);
}

function OnboardingInput({
  id,
  label,
  hint,
  value,
  onChange,
  currency,
  autoFocus,
}: {
  id: string;
  label: string;
  hint: string;
  value: number;
  onChange: (value: number) => void;
  currency: CurrencySymbol;
  autoFocus?: boolean;
}) {
  return (
    <label className="onboarding-input-wrap" htmlFor={id}>
      <span className="field-label">{label}</span>
      <span className="money-input">
        <span aria-hidden="true">{currency}</span>
        <input
          id={id}
          autoFocus={autoFocus}
          inputMode="decimal"
          min="0"
          onChange={(event) => onChange(sanitizeNumber(Number(event.target.value)))}
          placeholder="0"
          step="any"
          type="number"
          value={numberInputValue(value)}
        />
      </span>
      <span className="field-hint">{hint}</span>
    </label>
  );
}

function Onboarding({ onComplete }: { onComplete: (profile: FinancialProfile) => void }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<FinancialProfile>(emptyProfile);
  const [error, setError] = useState("");

  const nextStep = () => {
    if (step === 0 && draft.liquidCash <= 0) {
      setError("Enter the cash you can access today to measure your runway.");
      return;
    }
    if (step === 1 && draft.fixedExpenses + draft.variableExpenses <= 0) {
      setError("Add at least one monthly expense so Aegis can calculate burn.");
      return;
    }
    setError("");
    if (step === 2) {
      onComplete(draft);
      return;
    }
    setStep((current) => current + 1);
  };

  const currentCopy = [
    {
      eyebrow: "Reserve scan · 01 / 03",
      title: "What cash can you reach without selling anything?",
      description:
        "Include checking, savings, and cash equivalents. Exclude retirement accounts, credit limits, and wishful thinking.",
    },
    {
      eyebrow: "Burn scan · 02 / 03",
      title: "What does one ordinary month cost you?",
      description:
        "Separate fixed obligations from the variable spending that quietly compounds your burn.",
    },
    {
      eyebrow: "Inflow scan · 03 / 03",
      title: "What reliably lands in a normal month?",
      description:
        "Use your conservative average, not your best month. You can revise every input later.",
    },
  ][step];
  const controlMetadata = [
    "LIQUID POSITION · ACCESSIBLE NOW",
    "BURN CONTROL · 30.4 DAY CYCLE",
    "INFLOW CONTROL · CONSERVATIVE AVERAGE",
  ][step];
  const actionLabel = step === 0 ? "Calibrate reserves" : step === 1 ? "Confirm burn controls" : "Lock recurring inflow";

  return (
    <main className="onboarding-shell">
      <div className="onboarding-grain" aria-hidden="true" />
      <section className="onboarding-rail" aria-label="Aegis setup status">
        <div className="brand-lockup">
          <img className="brand-mark" src={LOGO_URL} alt="" />
          <div>
            <span className="brand-name">AEGIS</span>
            <span className="brand-subtitle">BURN &amp; RUNWAY</span>
          </div>
        </div>
        <div className="setup-meter" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <span className={index <= step ? "setup-meter-active" : ""} key={index} />
          ))}
        </div>
        <p className="rail-note">
          <LockKeyhole size={15} />
          Your financial inputs never leave this device.
        </p>
      </section>

      <section className="onboarding-card">
        <div className="eyebrow">{currentCopy.eyebrow}</div>
        <h1>{currentCopy.title}</h1>
        <p className="onboarding-description">{currentCopy.description}</p>
        <div className="input-calibration" aria-hidden="true">
          <span>{controlMetadata}</span><i /><span>DEVICE-LOCAL</span>
        </div>

        <div className="onboarding-fields">
          {step === 0 && (
            <OnboardingInput
              autoFocus
              currency={draft.currency}
              hint="Cash available right now"
              id="liquid-cash"
              label="Total liquid cash"
              onChange={(liquidCash) => setDraft((current) => ({ ...current, liquidCash }))}
              value={draft.liquidCash}
            />
          )}
          {step === 1 && (
            <>
              <OnboardingInput
                autoFocus
                currency={draft.currency}
                hint="Rent, insurance, payroll, subscriptions"
                id="fixed-expenses"
                label="Fixed monthly obligations"
                onChange={(fixedExpenses) => setDraft((current) => ({ ...current, fixedExpenses }))}
                value={draft.fixedExpenses}
              />
              <OnboardingInput
                currency={draft.currency}
                hint="Food, travel, utilities, irregular spend"
                id="variable-expenses"
                label="Average variable expenses"
                onChange={(variableExpenses) => setDraft((current) => ({ ...current, variableExpenses }))}
                value={draft.variableExpenses}
              />
            </>
          )}
          {step === 2 && (
            <OnboardingInput
              autoFocus
              currency={draft.currency}
              hint="Your conservative recurring average"
              id="monthly-income"
              label="Average monthly income"
              onChange={(monthlyIncome) => setDraft((current) => ({ ...current, monthlyIncome }))}
              value={draft.monthlyIncome}
            />
          )}
        </div>

        {error && <p className="form-error" role="alert"><AlertTriangle size={16} />{error}</p>}

        <div className="onboarding-actions">
          <button
            className="text-action"
            disabled={step === 0}
            onClick={() => {
              setError("");
              setStep((current) => Math.max(0, current - 1));
            }}
            type="button"
          >
            <ChevronLeft size={17} /> Back
          </button>
          <Button className="aegis-primary" onClick={nextStep} type="button">
            {actionLabel}
            <ArrowRight size={17} />
          </Button>
        </div>
      </section>

      <aside className="onboarding-aside" aria-hidden="true">
        <img src={HERO_URL} alt="" />
        <div className="aside-telemetry">
          <div className="telemetry-crosshair"><span /><i /><b /></div>
          <div className="telemetry-axis"><span>0 DAYS</span><b>RUNWAY VECTOR</b><span>182 DAYS</span></div>
          <div className="telemetry-ticks"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="aside-content">
          <span>PRIVATE RUNWAY INSTRUMENT</span>
          <strong>Clarity is your first reserve.</strong>
        </div>
      </aside>
    </main>
  );
}

function RunwayGauge({ days, healthPercent }: { days: number; healthPercent: number }) {
  const clamped = Math.min(Math.max(healthPercent, 0), 100);
  const circumference = 2 * Math.PI * 86;
  const dashOffset = circumference - (circumference * clamped) / 100;
  const healthy = healthPercent >= 50;

  return (
    <div className="runway-gauge">
      <svg viewBox="0 0 220 220" role="img" aria-label={`${Math.round(clamped)} percent of the six-month safety target`}>
        <circle className="gauge-track" cx="110" cy="110" fill="none" r="86" strokeWidth="13" />
        <circle
          className={healthy ? "gauge-value" : "gauge-value gauge-value-warning"}
          cx="110"
          cy="110"
          fill="none"
          r="86"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          strokeWidth="13"
          transform="rotate(-90 110 110)"
        />
        <circle className="gauge-dot" cx="110" cy="24" r="3.5" />
      </svg>
      <div className="gauge-copy">
        <span>{Math.round(clamped)}%</span>
        <small>of 6-month reserve</small>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
  accent = "default",
}: {
  icon: typeof WalletCards;
  label: string;
  value: string;
  detail: string;
  accent?: "default" | "positive" | "negative";
}) {
  return (
    <article className={`metric-card metric-${accent}`}>
      <div className="metric-icon"><Icon size={18} /></div>
      <span className="metric-label">{label}</span>
      <strong>{value}</strong>
      <span className="metric-detail">{detail}</span>
    </article>
  );
}

function Dashboard({
  profile,
  goal,
  scenarioCut,
  onProfileChange,
  onGoalChange,
  onScenarioChange,
  onSettings,
}: {
  profile: FinancialProfile;
  goal: SavingsGoal;
  scenarioCut: number;
  onProfileChange: (update: Partial<FinancialProfile>) => void;
  onGoalChange: (update: Partial<SavingsGoal>) => void;
  onScenarioChange: (value: number) => void;
  onSettings: () => void;
}) {
  const calculations = useMemo(() => {
    const monthlyBurn = profile.fixedExpenses + profile.variableExpenses;
    const exactDays = monthlyBurn > 0 ? (profile.liquidCash / monthlyBurn) * 30.4 : 0;
    const sixMonthTarget = monthlyBurn * 6;
    const threeMonthTarget = monthlyBurn * 3;
    const scenarioBurn = monthlyBurn * (1 - scenarioCut / 100);
    const scenarioDays = scenarioBurn > 0 ? (profile.liquidCash / scenarioBurn) * 30.4 : 0;
    const monthlyGoalTarget = goal.months > 0 ? goal.amount / goal.months : 0;
    const weeklyGoalTarget = monthlyGoalTarget / 4.345;
    const monthlyMargin = profile.monthlyIncome - monthlyBurn;
    const safetyGap = Math.max(threeMonthTarget - profile.liquidCash, 0);
    return {
      monthlyBurn,
      exactDays,
      sixMonthTarget,
      threeMonthTarget,
      scenarioDays,
      extension: Math.max(scenarioDays - exactDays, 0),
      healthPercent: sixMonthTarget > 0 ? Math.min((profile.liquidCash / sixMonthTarget) * 100, 100) : 0,
      monthlyGoalTarget,
      weeklyGoalTarget,
      monthlyMargin,
      safetyGap,
      availableAboveReserve: Math.max(profile.liquidCash - threeMonthTarget, 0),
      goalIsSafe: safetyGap === 0 && monthlyGoalTarget <= Math.max(monthlyMargin, 0),
    };
  }, [goal.amount, goal.months, profile.fixedExpenses, profile.liquidCash, profile.monthlyIncome, profile.variableExpenses, scenarioCut]);

  const runwayState = calculations.exactDays >= 182.4 ? "Protected" : calculations.exactDays >= 91.2 ? "Building reserve" : "Risk exposed";
  const runwayClass = calculations.exactDays >= 91.2 ? "status-positive" : "status-alert";
  const daysDisplay = calculations.monthlyBurn > 0 ? Math.max(0, Math.round(calculations.exactDays)) : 0;

  return (
    <main className="app-shell" style={{ backgroundImage: `url(${GRID_URL})` }}>
      <aside className="command-rail">
        <div className="rail-brand">
          <img className="brand-mark" src={LOGO_URL} alt="Aegis shield" />
          <div className="rail-brand-copy">
            <span>AEGIS</span>
            <small>BURN &amp; RUNWAY</small>
          </div>
        </div>
        <nav className="rail-nav" aria-label="Application navigation">
          <button className="rail-nav-item rail-nav-active" type="button"><Gauge size={19} /><span>Command</span></button>
          <button className="rail-nav-item" onClick={onSettings} type="button"><SlidersHorizontal size={19} /><span>Settings</span></button>
        </nav>
        <div className="rail-security">
          <ShieldCheck size={18} />
          <div><strong>Device only</strong><span>Local encrypted context</span></div>
        </div>
      </aside>

      <div className="main-console">
        <header className="command-header">
          <div>
            <p className="eyebrow">CASH POSITION · LIVE</p>
            <h1>Command center</h1>
          </div>
          <div className="header-actions">
            <span className="privacy-pill"><LockKeyhole size={14} /> Data stays on this device</span>
            <button className="icon-button" onClick={onSettings} type="button" aria-label="Open settings"><SlidersHorizontal size={18} /></button>
          </div>
        </header>

        <section className="hero-runway-panel" style={{ backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.96) 0%, rgba(0,0,0,.86) 49%, rgba(0,0,0,.48) 100%), url(${HERO_URL})` }}>
          <div className="hero-copy">
            <div className="hero-status-row"><span className={`status-dot ${runwayClass}`} /><span className={runwayClass}>{runwayState}</span><span className="muted-divider">·</span><span>Based on current burn</span></div>
            <p className="hero-label">YOU HAVE EXACTLY</p>
            <div className="runway-number"><strong>{daysDisplay}</strong><span>DAYS<br />OF CASH RUNWAY</span></div>
            <p className="hero-detail">At your current pace, your accessible cash reaches zero in <b>{daysDisplay} days</b>.</p>
            <div className="hero-footer"><span><Activity size={15} /> Monthly burn <b>{asMoney(calculations.monthlyBurn, profile.currency)}</b></span><span><WalletCards size={15} /> Liquid cash <b>{asMoney(profile.liquidCash, profile.currency)}</b></span></div>
          </div>
          <div className="hero-instrument"><RunwayGauge days={calculations.exactDays} healthPercent={calculations.healthPercent} /><div className="gauge-caption">TARGET: 182 DAYS</div></div>
        </section>

        <section className="metrics-grid" aria-label="Financial summary">
          <MetricCard accent="positive" detail="Immediately accessible" icon={WalletCards} label="LIQUID CASH" value={asMoney(profile.liquidCash, profile.currency)} />
          <MetricCard accent={calculations.monthlyMargin >= 0 ? "positive" : "negative"} detail={`${calculations.monthlyMargin >= 0 ? "Surplus" : "Shortfall"} after burn`} icon={CircleDollarSign} label="MONTHLY NET" value={asSignedMoney(calculations.monthlyMargin, profile.currency)} />
          <MetricCard detail="Cash leaving every 30.4 days" icon={TrendingDown} label="MONTHLY BURN" value={asMoney(calculations.monthlyBurn, profile.currency)} />
          <MetricCard detail="Conservative recurring average" icon={Landmark} label="MONTHLY INFLOW" value={asMoney(profile.monthlyIncome, profile.currency)} />
        </section>

        <section className="command-grid">
          <article className="console-panel reserve-panel">
            <div className="panel-heading"><div><span className="eyebrow">SAFETY MILESTONES</span><h2>Build the reserve</h2></div><ShieldCheck size={20} /></div>
            <p className="panel-intro">Your next safety line is the amount that covers your burn without relying on incoming revenue.</p>
            <div className="milestone-list">
              {[3, 6, 12].map((months) => {
                const target = calculations.monthlyBurn * months;
                const delta = Math.max(target - profile.liquidCash, 0);
                const achieved = delta === 0;
                return (
                  <div className="milestone-row" key={months}>
                    <div className={achieved ? "milestone-seal seal-achieved" : "milestone-seal"}>{achieved ? <Check size={15} /> : `${months}M`}</div>
                    <div className="milestone-copy"><strong>{months}-month survival fund</strong><span>Target {asMoney(target, profile.currency)}</span></div>
                    <div className={achieved ? "milestone-delta delta-safe" : "milestone-delta"}>{achieved ? "Covered" : `${asMoney(delta, profile.currency)} to go`}</div>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="console-panel scenario-panel">
            <div className="panel-heading"><div><span className="eyebrow">WHAT-IF CONTROL</span><h2>Cut the burn</h2></div><SlidersHorizontal size={20} /></div>
            <div className="scenario-visual" style={{ backgroundImage: `url(${ARC_URL})` }}>
              <p>If I cut expenses by</p>
              <strong>{scenarioCut}<small>%</small></strong>
            </div>
            <label className="range-control" htmlFor="expense-cut"><span className="sr-only">Expense reduction percentage</span><input id="expense-cut" max="50" min="0" onChange={(event) => onScenarioChange(Number(event.target.value))} type="range" value={scenarioCut} /><span className="range-scale"><b>0%</b><b>50%</b></span></label>
            <div className="scenario-result"><span>Runway extends by</span><strong>+{Math.round(calculations.extension)} days</strong><small>New burn: {asMoney(calculations.monthlyBurn * (1 - scenarioCut / 100), profile.currency)} / month</small></div>
          </article>

          <article className="console-panel savings-panel">
            <div className="panel-heading"><div><span className="eyebrow">SAVINGS TARGET</span><h2>Fund the next move</h2></div><Target size={20} /></div>
            <div className="goal-inputs">
              <label><span>Goal name</span><input onChange={(event) => onGoalChange({ name: event.target.value })} placeholder="New laptop" type="text" value={goal.name} /></label>
              <label><span>Target amount</span><div className="small-money-input"><i>{profile.currency}</i><input inputMode="decimal" min="0" onChange={(event) => onGoalChange({ amount: sanitizeNumber(Number(event.target.value)) })} placeholder="0" type="number" value={numberInputValue(goal.amount)} /></div></label>
              <label><span>Timeline</span><div className="timeline-input"><input inputMode="numeric" min="1" onChange={(event) => onGoalChange({ months: Math.max(1, sanitizeNumber(Number(event.target.value))) })} type="number" value={goal.months} /><i>months</i></div></label>
            </div>
            <div className="target-summary"><div><span>Save every week</span><strong>{asMoney(calculations.weeklyGoalTarget, profile.currency)}</strong></div><div><span>Save every month</span><strong>{asMoney(calculations.monthlyGoalTarget, profile.currency)}</strong></div></div>
            <div className={calculations.goalIsSafe ? "safety-readout safety-readout-safe" : "safety-readout"}>{calculations.goalIsSafe ? <ShieldCheck size={17} /> : <AlertTriangle size={17} />}<span>{calculations.goalIsSafe ? `This route preserves your 3-month reserve and fits your monthly margin.` : calculations.safetyGap > 0 ? `First close the ${asMoney(calculations.safetyGap, profile.currency)} gap to your 3-month reserve.` : `Your income margin is ${asMoney(Math.max(calculations.monthlyMargin, 0), profile.currency)}; extend the timeline to protect your reserve.`}</span></div>
          </article>

          <article className="console-panel burn-panel">
            <div className="panel-heading"><div><span className="eyebrow">BURN COMPOSITION</span><h2>Where the cash goes</h2></div><TrendingDown size={20} /></div>
            <div className="burn-composition">
              <div className="burn-bar" aria-label="Monthly burn composition"><span style={{ width: `${calculations.monthlyBurn > 0 ? (profile.fixedExpenses / calculations.monthlyBurn) * 100 : 0}%` }} /><i style={{ width: `${calculations.monthlyBurn > 0 ? (profile.variableExpenses / calculations.monthlyBurn) * 100 : 0}%` }} /></div>
              <div className="burn-legend"><span><i className="legend-fixed" /> Fixed obligations <b>{asMoney(profile.fixedExpenses, profile.currency)}</b></span><span><i className="legend-variable" /> Variable spend <b>{asMoney(profile.variableExpenses, profile.currency)}</b></span></div>
            </div>
            <div className="burn-prompt"><PiggyBank size={18} /><p>{calculations.monthlyBurn > profile.monthlyIncome ? "Your monthly burn is above your recurring inflow. Treat expense cuts as runway preservation." : "Your recurring inflow covers this burn. Preserve the surplus until the 3-month safety line is covered."}</p></div>
          </article>
        </section>

        <section className="quick-adjust-panel">
          <div><p className="eyebrow">QUICK ADJUSTMENTS</p><h2>Update the numbers that move your horizon.</h2></div>
          <div className="quick-fields">
            <label><span>Liquid cash</span><input inputMode="decimal" min="0" onChange={(event) => onProfileChange({ liquidCash: sanitizeNumber(Number(event.target.value)) })} type="number" value={numberInputValue(profile.liquidCash)} /></label>
            <label><span>Fixed monthly</span><input inputMode="decimal" min="0" onChange={(event) => onProfileChange({ fixedExpenses: sanitizeNumber(Number(event.target.value)) })} type="number" value={numberInputValue(profile.fixedExpenses)} /></label>
            <label><span>Variable monthly</span><input inputMode="decimal" min="0" onChange={(event) => onProfileChange({ variableExpenses: sanitizeNumber(Number(event.target.value)) })} type="number" value={numberInputValue(profile.variableExpenses)} /></label>
          </div>
        </section>
      </div>
    </main>
  );
}

function Settings({
  profile,
  onProfileChange,
  onBack,
  onWipe,
}: {
  profile: FinancialProfile;
  onProfileChange: (update: Partial<FinancialProfile>) => void;
  onBack: () => void;
  onWipe: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  return (
    <main className="settings-shell" style={{ backgroundImage: `url(${GRID_URL})` }}>
      <header className="settings-header">
        <button className="back-button" onClick={onBack} type="button"><ChevronLeft size={19} /> Command center</button>
        <div className="brand-lockup compact"><img className="brand-mark" src={LOGO_URL} alt="Aegis shield" /><span>AEGIS</span></div>
      </header>
      <section className="settings-content">
        <div className="settings-title"><div><span className="eyebrow">SETTINGS &amp; PRIVACY</span><h1>Your device, your data.</h1><p>Every financial input is held in your browser’s local storage. Aegis makes no network request for your personal balance sheet.</p></div><img src={BADGE_URL} alt="" /></div>
        <div className="settings-grid">
          <article className="settings-card"><div className="settings-card-title"><CircleDollarSign size={20} /><div><h2>Display currency</h2><p>Change the symbol used across the command center.</p></div></div><div className="currency-options" role="group" aria-label="Select display currency">{currencyOptions.map((option) => <button className={profile.currency === option ? "currency-active" : ""} key={option} onClick={() => onProfileChange({ currency: option })} type="button">{option}</button>)}</div></article>
          <article className="settings-card"><div className="settings-card-title"><LockKeyhole size={20} /><div><h2>Privacy status</h2><p>Aegis is an offline-first personal instrument.</p></div></div><div className="privacy-status"><span><Check size={15} /> No account required</span><span><Check size={15} /> No cloud database</span><span><Check size={15} /> Browser-local state</span></div></article>
          <article className="settings-card settings-card-wide"><div className="settings-card-title"><RotateCcw size={20} /><div><h2>Wipe this device</h2><p>Remove your profile, savings target, and scenarios from this browser. This cannot be undone.</p></div></div><Button className="wipe-button" onClick={() => setConfirming(true)} type="button"><RotateCcw size={16} /> Wipe device data</Button></article>
        </div>
      </section>
      {confirming && <div className="confirm-layer" role="dialog" aria-modal="true" aria-labelledby="wipe-title"><div className="confirm-card"><button className="close-confirm" onClick={() => setConfirming(false)} type="button" aria-label="Cancel wipe"><X size={18} /></button><div className="confirm-icon"><AlertTriangle size={23} /></div><span className="eyebrow">DESTRUCTIVE ACTION</span><h2 id="wipe-title">Remove all device data?</h2><p>This clears every Aegis entry stored in this browser and returns you to the private setup scan.</p><div className="confirm-actions"><button className="secondary-button" onClick={() => setConfirming(false)} type="button">Keep my data</button><button className="danger-button" onClick={onWipe} type="button">Yes, wipe this device</button></div></div></div>}
    </main>
  );
}

export default function Home() {
  const [hydrated, setHydrated] = useState(false);
  const [profile, setProfile] = useState<FinancialProfile | null>(null);
  const [goal, setGoal] = useState<SavingsGoal>(defaultGoal);
  const [scenarioCut, setScenarioCut] = useState(10);
  const [view, setView] = useState<View>("dashboard");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredAegisState;
        if (parsed.profile && parsed.goal) {
          setProfile({ ...emptyProfile, ...parsed.profile });
          setGoal({ ...defaultGoal, ...parsed.goal });
          setScenarioCut(Math.min(50, Math.max(0, parsed.scenarioCut ?? 10)));
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || !profile) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, goal, scenarioCut } satisfies StoredAegisState));
    setNotice("Changes saved locally");
  }, [goal, hydrated, profile, scenarioCut]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 2200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const updateProfile = (update: Partial<FinancialProfile>) => setProfile((current) => current ? { ...current, ...update } : current);
  const updateGoal = (update: Partial<SavingsGoal>) => setGoal((current) => ({ ...current, ...update }));
  const wipeDevice = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setProfile(null);
    setGoal(defaultGoal);
    setScenarioCut(10);
    setView("dashboard");
    setNotice("");
  };

  if (!hydrated) {
    return <main className="boot-screen"><img src={LOGO_URL} alt="" /><span>Calibrating private runway instrument</span></main>;
  }

  if (!profile) return <Onboarding onComplete={setProfile} />;
  return <><div className={notice ? "save-notice save-notice-visible" : "save-notice"} aria-live="polite"><Check size={15} /> {notice}</div>{view === "settings" ? <Settings onBack={() => setView("dashboard")} onProfileChange={updateProfile} onWipe={wipeDevice} profile={profile} /> : <Dashboard goal={goal} onGoalChange={updateGoal} onProfileChange={updateProfile} onScenarioChange={setScenarioCut} onSettings={() => setView("settings")} profile={profile} scenarioCut={scenarioCut} />}</>;
}
