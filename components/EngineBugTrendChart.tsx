'use client';

import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import type {
  BugStatusTrendPoint,
  BugTrendRollups,
  ChartDisplayMode,
  ChartGranularity,
} from '@/lib/engine-bug-tracker';

interface EngineBugTrendChartProps {
  trends: BugTrendRollups | null;
  isLoading: boolean;
}

const GRANULARITY_TABS: Array<{ value: ChartGranularity; label: string; subtitle: string }> = [
  { value: 'daily', label: 'Harian (30 Hari)', subtitle: 'Distribusi harian 30 hari terakhir' },
  { value: 'weekly', label: 'Mingguan', subtitle: 'Ringkasan 4 minggu terakhir' },
  { value: 'monthly', label: 'Bulanan', subtitle: 'Tren stabilitas 6 bulan terakhir' },
];

const DISPLAY_MODE_TABS: Array<{ value: ChartDisplayMode; label: string }> = [
  { value: 'stacked', label: 'Stacked' },
  { value: 'grouped', label: 'Grouped' },
];

interface CustomTooltipPayloadItem {
  name?: string;
  value?: number;
  color?: string;
}

function CustomTrendTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadItem[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const total = payload.reduce((acc, item) => acc + (Number(item.value) || 0), 0);
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs shadow-md dark:border-slate-700 dark:bg-[#11151C]">
      <p className="font-mono font-semibold text-slate-950 tabular-nums dark:text-white">
        {label}
      </p>
      <div className="mt-2 space-y-1">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span
                className="inline-block h-2 w-2 rounded-xs"
                style={{ backgroundColor: entry.color }}
                aria-hidden="true"
              />
              <span>{entry.name}</span>
            </span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
              {entry.value ?? 0}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-1.5 font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
        <span>Total Bug</span>
        <span className="font-mono font-bold tabular-nums">{total}</span>
      </div>
    </div>
  );
}

export function EngineBugTrendChart({ trends, isLoading }: EngineBugTrendChartProps) {
  const [granularity, setGranularity] = useState<ChartGranularity>('daily');
  const [displayMode, setDisplayMode] = useState<ChartDisplayMode>('stacked');

  const series: BugStatusTrendPoint[] = useMemo(() => {
    if (!trends) return [];
    return trends[granularity] ?? [];
  }, [trends, granularity]);

  const activeMeta = useMemo(
    () => GRANULARITY_TABS.find((t) => t.value === granularity) ?? GRANULARITY_TABS[0],
    [granularity]
  );

  const stabilityMetrics = useMemo(() => {
    if (series.length === 0) {
      return { latestClosed: 0, latestFixing: 0, latestVerified: 0, closedRate: 0, closedDelta: 0 };
    }
    const first = series[0];
    const last = series[series.length - 1];
    const total = Math.max(1, last.total);
    return {
      latestClosed: last.Closed,
      latestFixing: last.Fixing,
      latestVerified: last.Verified,
      closedRate: Math.round((last.Closed / total) * 100),
      closedDelta: last.Closed - first.Closed,
    };
  }, [series]);

  const stackId = displayMode === 'stacked' ? 'enkiStatus' : undefined;

  return (
    <section
      id="tren-stabilitas-engine"
      data-testid="engine-stability-chart"
      aria-label="Visualisasi distribusi status bug Enki Engine"
      className="border-b border-slate-200 bg-slate-50/40 dark:border-slate-800 dark:bg-[#0D1016]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10 lg:py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              01. Analitik Stabilitas Enki Engine
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem] dark:text-white">
              Distribusi Status Bug 30 Hari &amp; Tren Perbaikan
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Memantau pergerakan bug <strong className="font-semibold text-rose-700 dark:text-rose-400">Verified</strong>,{' '}
              <strong className="font-semibold text-amber-700 dark:text-amber-400">Fixing</strong>, dan{' '}
              <strong className="font-semibold text-emerald-700 dark:text-emerald-400">Closed</strong>{' '}
              secara langsung dari riwayat status Cloudflare D1 untuk mengukur peningkatan stabilitas compiler dan runtime.
            </p>
          </div>

          {/* Chart Granularity & Mode Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Periode waktu grafik status bug"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-900"
            >
              {GRANULARITY_TABS.map((tab) => {
                const isActive = granularity === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setGranularity(tab.value)}
                    className={`h-8 rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tablist"
              aria-label="Mode tampilan batang grafik"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-900"
            >
              {DISPLAY_MODE_TABS.map((tab) => {
                const isActive = displayMode === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setDisplayMode(tab.value)}
                    className={`h-8 rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Chart Surface (Single Elevation, Hairline Border) */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#11151C]">
          {/* Header Metrics & Accessible Legend */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Periode Aktif</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-slate-950 dark:text-white">
                  <BarChart3 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span>{activeMeta.subtitle}</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Rasio Closed Saat Ini</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {stabilityMetrics.closedRate}%{' '}
                  <span className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    ({stabilityMetrics.closedDelta >= 0 ? `+${stabilityMetrics.closedDelta}` : stabilityMetrics.closedDelta} selesai di periode ini)
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-xs bg-rose-600" aria-hidden="true" />
                <span>Verified ({stabilityMetrics.latestVerified})</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-600" aria-hidden="true" />
                <span>Fixing ({stabilityMetrics.latestFixing})</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" aria-hidden="true" />
                <span>Closed ({stabilityMetrics.latestClosed})</span>
              </span>
            </div>
          </div>

          {/* Recharts Canvas */}
          <div className="mt-5 h-[290px] w-full">
            {isLoading && series.length === 0 ? (
              <div
                aria-busy="true"
                className="flex h-full items-end justify-between gap-2 px-4 pb-6 pt-4 animate-pulse"
              >
                {Array.from({ length: 14 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t bg-slate-200 dark:bg-slate-800"
                    style={{ height: `${40 + ((idx * 17) % 50)}%` }}
                  />
                ))}
              </div>
            ) : series.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-slate-400">
                Belum ada data riwayat status untuk periode ini.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={series}
                  margin={{ top: 8, right: 12, left: -12, bottom: 4 }}
                  barCategoryGap={granularity === 'daily' ? '22%' : '28%'}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="rgba(148, 163, 184, 0.24)"
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickLine={false}
                    axisLine={{ stroke: 'rgba(148, 163, 184, 0.35)' }}
                    interval={granularity === 'daily' ? 3 : 0}
                    minTickGap={12}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickLine={false}
                    axisLine={false}
                    width={36}
                  />
                  <Tooltip
                    content={<CustomTrendTooltip />}
                    cursor={{ fill: 'rgba(148, 163, 184, 0.12)' }}
                  />
                  <Bar
                    dataKey="Closed"
                    name="Closed"
                    stackId={stackId}
                    fill="#059669"
                    radius={displayMode === 'grouped' ? [3, 3, 0, 0] : [0, 0, 0, 0]}
                    maxBarSize={granularity === 'daily' ? 18 : 42}
                  />
                  <Bar
                    dataKey="Fixing"
                    name="Fixing"
                    stackId={stackId}
                    fill="#D97706"
                    radius={displayMode === 'grouped' ? [3, 3, 0, 0] : [0, 0, 0, 0]}
                    maxBarSize={granularity === 'daily' ? 18 : 42}
                  />
                  <Bar
                    dataKey="Verified"
                    name="Verified"
                    stackId={stackId}
                    fill="#E11D48"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={granularity === 'daily' ? 18 : 42}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
