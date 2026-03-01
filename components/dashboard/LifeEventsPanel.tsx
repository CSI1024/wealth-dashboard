'use client';

import { Toggle } from '@/components/ui/Toggle';
import { Slider } from '@/components/ui/Slider';
import { NumberInput } from '@/components/ui/NumberInput';
import type {
  LifeEvent,
  MarriageEvent,
  KidsEvent,
  BuyHouseEvent,
  SalaryChangeEvent,
  MarketCrashEvent,
  Promotion,
} from '@/lib/types';

interface Props {
  events: LifeEvent[];
  updateEvent: (index: number, event: LifeEvent) => void;
}

const EVENT_LABELS: Record<string, string> = {
  marriage: '💍 Marriage',
  kids: '👶 Kids',
  buyHouse: '🏠 Buy a House',
  salaryChange: '💼 Salary Change',
  marketCrash: '📉 Market Crash',
};

const EVENT_DESCRIPTIONS: Record<string, string> = {
  marriage: 'Wedding costs and partner income impact',
  kids: 'Childcare and school-age costs',
  buyHouse: 'Down payment, mortgage, and property taxes',
  salaryChange: 'Apply a multiplier to your income',
  marketCrash: 'A sudden drop in investment value',
};

function MarriageConfig({ event, onChange }: { event: MarriageEvent; onChange: (e: MarriageEvent) => void }) {
  return (
    <div className="space-y-3 mt-3">
      <Slider
        label="Year Offset"
        value={event.yearOffset}
        min={1}
        max={20}
        onChange={(v) => onChange({ ...event, yearOffset: v })}
        format={(v) => `Year ${v}`}
      />
      <NumberInput
        label="Wedding Cost"
        value={event.weddingCost}
        onChange={(v) => onChange({ ...event, weddingCost: v })}
        prefix="$"
        min={0}
        step={1000}
      />
      <NumberInput
        label="Partner Monthly Income"
        value={event.partnerIncome}
        onChange={(v) => onChange({ ...event, partnerIncome: v })}
        prefix="$"
        min={0}
        step={500}
        hint="Partner's monthly take-home pay"
      />
    </div>
  );
}

function KidsConfig({ event, onChange }: { event: KidsEvent; onChange: (e: KidsEvent) => void }) {
  return (
    <div className="space-y-3 mt-3">
      <Slider
        label="Year Offset (first child)"
        value={event.yearOffset}
        min={1}
        max={20}
        onChange={(v) => onChange({ ...event, yearOffset: v })}
        format={(v) => `Year ${v}`}
      />
      <Slider
        label="Number of Children"
        value={event.numChildren}
        min={1}
        max={4}
        onChange={(v) => onChange({ ...event, numChildren: v })}
        format={(v) => `${v}`}
      />
    </div>
  );
}

function BuyHouseConfig({ event, onChange }: { event: BuyHouseEvent; onChange: (e: BuyHouseEvent) => void }) {
  return (
    <div className="space-y-3 mt-3">
      <Slider
        label="Year Offset"
        value={event.yearOffset}
        min={1}
        max={20}
        onChange={(v) => onChange({ ...event, yearOffset: v })}
        format={(v) => `Year ${v}`}
      />
      <NumberInput
        label="Home Price"
        value={event.homePrice}
        onChange={(v) => onChange({ ...event, homePrice: v })}
        prefix="$"
        min={50000}
        step={10000}
      />
      <Slider
        label="Down Payment"
        value={Math.round(event.downPaymentPct * 100)}
        min={5}
        max={50}
        onChange={(v) => onChange({ ...event, downPaymentPct: v / 100 })}
        format={(v) => `${v}%`}
      />
      <Slider
        label="Mortgage Rate"
        value={Math.round(event.mortgageRate * 1000) / 10}
        min={0}
        max={10}
        step={0.1}
        onChange={(v) => onChange({ ...event, mortgageRate: v / 100 })}
        format={(v) => `${v.toFixed(1)}%`}
      />
    </div>
  );
}

function SalaryConfig({ event, onChange }: { event: SalaryChangeEvent; onChange: (e: SalaryChangeEvent) => void }) {
  const updatePromo = (id: string, patch: Partial<Promotion>) => {
    onChange({
      ...event,
      promotions: event.promotions.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const removePromo = (id: string) => {
    onChange({ ...event, promotions: event.promotions.filter((p) => p.id !== id) });
  };

  const addPromo = () => {
    const newId = `p${Date.now()}`;
    const maxYear = (event.promotions ?? []).reduce((m, p) => Math.max(m, p.yearOffset), 0);
    onChange({
      ...event,
      promotions: [...(event.promotions ?? []), { id: newId, yearOffset: Math.min(maxYear + 2, 29), pctIncrease: 20 }],
    });
  };

  return (
    <div className="space-y-4 mt-3">
      {(event.promotions ?? []).map((promo, i) => (
        <div key={promo.id} className="bg-gray-800 rounded-lg p-3 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              Promotion {i + 1}
            </span>
            {event.promotions.length > 1 && (
              <button
                onClick={() => removePromo(promo.id)}
                className="text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                Remove
              </button>
            )}
          </div>
          <Slider
            label="Year"
            value={promo.yearOffset}
            min={1}
            max={29}
            onChange={(v) => updatePromo(promo.id, { yearOffset: v })}
            format={(v) => `Year ${v}`}
          />
          <Slider
            label="Income Bump"
            value={promo.pctIncrease}
            min={5}
            max={100}
            step={5}
            onChange={(v) => updatePromo(promo.id, { pctIncrease: v })}
            format={(v) => `+${v}%`}
          />
        </div>
      ))}
      <button
        onClick={addPromo}
        className="w-full py-2 border border-dashed border-gray-600 hover:border-blue-500 text-gray-400 hover:text-blue-400 rounded-lg text-sm transition-colors"
      >
        + Add Promotion
      </button>
    </div>
  );
}

function MarketCrashConfig({ event, onChange }: { event: MarketCrashEvent; onChange: (e: MarketCrashEvent) => void }) {
  return (
    <div className="space-y-3 mt-3">
      <Slider
        label="Year Offset"
        value={event.yearOffset}
        min={1}
        max={20}
        onChange={(v) => onChange({ ...event, yearOffset: v })}
        format={(v) => `Year ${v}`}
      />
      <Slider
        label="Portfolio Drop"
        value={Math.round(event.dropPct * 100)}
        min={10}
        max={80}
        step={5}
        onChange={(v) => onChange({ ...event, dropPct: v / 100 })}
        format={(v) => `${v}%`}
      />
    </div>
  );
}

export function LifeEventsPanel({ events, updateEvent }: Props) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
      <h3 className="text-white font-semibold text-lg mb-1">Life Events</h3>
      <p className="text-gray-400 text-sm mb-6">Toggle events to see their impact on your projection</p>
      <div className="space-y-4">
        {events.map((event, index) => (
          <div
            key={event.type}
            className={`border rounded-lg p-4 transition-colors ${
              event.enabled
                ? 'border-blue-600 bg-blue-900/20'
                : 'border-gray-700 bg-gray-900/30'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{EVENT_LABELS[event.type]}</p>
                <p className="text-gray-500 text-xs mt-0.5">{EVENT_DESCRIPTIONS[event.type]}</p>
              </div>
              <Toggle
                checked={event.enabled}
                onChange={(checked) => updateEvent(index, { ...event, enabled: checked })}
              />
            </div>

            {event.enabled && (
              <div className="mt-1 border-t border-gray-700 pt-3">
                {event.type === 'marriage' && (
                  <MarriageConfig
                    event={event}
                    onChange={(e) => updateEvent(index, e)}
                  />
                )}
                {event.type === 'kids' && (
                  <KidsConfig
                    event={event}
                    onChange={(e) => updateEvent(index, e)}
                  />
                )}
                {event.type === 'buyHouse' && (
                  <BuyHouseConfig
                    event={event}
                    onChange={(e) => updateEvent(index, e)}
                  />
                )}
                {event.type === 'salaryChange' && (
                  <SalaryConfig
                    event={event}
                    onChange={(e) => updateEvent(index, e)}
                  />
                )}
                {event.type === 'marketCrash' && (
                  <MarketCrashConfig
                    event={event}
                    onChange={(e) => updateEvent(index, e)}
                  />
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
