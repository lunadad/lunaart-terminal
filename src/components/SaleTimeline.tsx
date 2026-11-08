'use client';

import { useMemo, useState } from 'react';
import { allLots, formatCurrency } from '@/lib/mock-data';
import { LotWithDetails, SaleEvent } from '@/lib/types';

interface SaleSummary {
  event: SaleEvent;
  houseName: string;
  total: number;
  sold: number;
  volume: number;
  topLot: LotWithDetails | null;
  isEvening: boolean;
}

const PAGE_SIZE = 24;

const formatVolume = (usd: number) => (usd >= 1_000_000_000 ? `${(usd / 1_000_000_000).toFixed(2)}B` : formatCurrency(usd));

const shortArtist = (name: string) => name.replace(/\s*\(.*$/, '').trim() || name;

function buildSummaries(): SaleSummary[] {
  const byEvent = new Map<string, LotWithDetails[]>();
  for (const lot of allLots) {
    const list = byEvent.get(lot.saleEventId);
    if (list) list.push(lot);
    else byEvent.set(lot.saleEventId, [lot]);
  }

  return [...byEvent.values()]
    .map((lots) => {
      const soldLots = lots.filter(lot => lot.result.sold);
      const topLot = soldLots.reduce<LotWithDetails | null>(
        (best, lot) => (!best || (lot.result.usdEquivalent || 0) > (best.result.usdEquivalent || 0) ? lot : best),
        null,
      );
      const event = lots[0].saleEvent;
      return {
        event,
        houseName: lots[0].auctionHouse.name,
        total: lots.length,
        sold: soldLots.length,
        volume: soldLots.reduce((sum, lot) => sum + (lot.result.usdEquivalent || 0), 0),
        topLot,
        isEvening: /evening/i.test(event.name),
      };
    })
    .sort((a, b) => b.event.date.localeCompare(a.event.date) || b.volume - a.volume);
}

function SaleCard({ sale, isTop }: { sale: SaleSummary; isTop: boolean }) {
  const rate = sale.total > 0 ? (sale.sold / sale.total) * 100 : 0;
  const label = [sale.event.city, sale.isEvening ? '이브닝' : null, isTop ? '낙찰액 1위' : null]
    .filter(Boolean)
    .join(' · ');

  const body = (
    <div
      className={`flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-surface p-4 transition-colors sm:p-5 ${
        sale.isEvening ? 'border-2 border-foreground' : 'border border-border group-hover:border-border-light'
      }`}
    >
      <div className="min-w-0 flex-[1_1_260px]">
        <p className={`text-xs font-semibold ${sale.isEvening || isTop ? 'text-accent' : 'text-text-secondary'}`}>{label}</p>
        <p className="mt-0.5 break-keep text-base font-bold leading-snug text-foreground group-hover:text-accent sm:text-[17px]">
          {sale.event.name}
        </p>
        {sale.isEvening && sale.topLot && (
          <p className="mt-1 truncate text-[13px] text-text-secondary">
            최고가 {shortArtist(sale.topLot.artist.name)} 〈{sale.topLot.title}〉 ${formatCurrency(sale.topLot.result.usdEquivalent || 0)}
          </p>
        )}
      </div>

      <div className="w-full sm:w-48">
        <div className="h-1.5 rounded-full bg-border">
          <div className="h-1.5 rounded-full bg-foreground" style={{ width: `${rate}%` }} />
        </div>
        <p className="mt-1.5 text-xs tabular-nums text-text-secondary">
          {sale.sold} / {sale.total}점 · {rate.toFixed(1)}%
        </p>
      </div>

      <p className={`ml-auto w-24 shrink-0 text-right font-bold tabular-nums text-foreground ${sale.isEvening ? 'text-2xl' : 'text-[22px]'}`}>
        ${formatCurrency(sale.volume)}
      </p>
    </div>
  );

  return sale.event.url ? (
    <a href={sale.event.url} target="_blank" rel="noopener noreferrer" className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-2xl">
      {body}
    </a>
  ) : (
    <div className="group">{body}</div>
  );
}

export default function SaleTimeline() {
  const summaries = useMemo(() => buildSummaries(), []);
  const cities = useMemo(() => {
    const volumeByCity = new Map<string, number>();
    for (const s of summaries) volumeByCity.set(s.event.city, (volumeByCity.get(s.event.city) || 0) + s.volume);
    return [...volumeByCity.entries()].sort((a, b) => b[1] - a[1]).map(([city]) => city).slice(0, 5);
  }, [summaries]);

  const [city, setCity] = useState('all');
  const [eveningOnly, setEveningOnly] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => summaries.filter(s => (city === 'all' || s.event.city === city) && (!eveningOnly || s.isEvening)),
    [summaries, city, eveningOnly],
  );
  const topId = useMemo(
    () => filtered.reduce<SaleSummary | null>((best, s) => (!best || s.volume > best.volume ? s : best), null)?.event.id,
    [filtered],
  );
  const totalVolume = filtered.reduce((sum, s) => sum + s.volume, 0);

  const shown = filtered.slice(0, visible);
  const groups = useMemo(() => {
    const map = new Map<string, SaleSummary[]>();
    for (const s of shown) {
      const list = map.get(s.event.date);
      if (list) list.push(s);
      else map.set(s.event.date, [s]);
    }
    return [...map.entries()];
  }, [shown]);

  const chip = (active: boolean) =>
    `min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
      active ? 'border-foreground bg-foreground text-background' : 'border-border text-foreground hover:bg-surface-hover'
    }`;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <header>
        <h1 className="break-keep text-4xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-5xl">
          경매는 날짜로 읽을 때<br />가장 잘 보입니다.
        </h1>
        <p className="mt-4 text-base tabular-nums text-text-secondary">
          세일 {filtered.length}개 · 총 ${formatVolume(totalVolume)}
        </p>
      </header>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="필터">
        <button type="button" className={chip(city === 'all')} onClick={() => { setCity('all'); setVisible(PAGE_SIZE); }}>전체</button>
        {cities.map(c => (
          <button key={c} type="button" className={chip(city === c)} onClick={() => { setCity(c); setVisible(PAGE_SIZE); }}>{c}</button>
        ))}
        <button type="button" className={chip(eveningOnly)} aria-pressed={eveningOnly} onClick={() => { setEveningOnly(v => !v); setVisible(PAGE_SIZE); }}>
          이브닝 세일만
        </button>
      </div>

      {groups.length === 0 ? (
        <p className="py-20 text-center text-sm text-text-secondary">조건에 맞는 세일이 없습니다.</p>
      ) : (
        <ol className="relative mt-10 space-y-9">
          <span aria-hidden="true" className="absolute bottom-0 left-7 top-2 w-0.5 bg-border" />
          {groups.map(([date, sales]) => {
            const [, month, day] = date.split('-');
            return (
              <li key={date} className="relative flex flex-wrap gap-x-5 gap-y-3 sm:flex-nowrap">
                <div className="relative z-10 w-14 shrink-0 text-center">
                  <span aria-hidden="true" className="mx-auto mb-2 mt-2 block h-3 w-3 rounded-full bg-accent ring-4 ring-background" />
                  <p className="text-xs text-text-secondary">{Number(month)}월</p>
                  <p className="text-2xl font-bold leading-none tabular-nums text-foreground">{Number(day)}</p>
                </div>
                <div className="min-w-0 flex-1 basis-[300px] space-y-3">
                  {sales.map(sale => <SaleCard key={sale.event.id} sale={sale} isTop={sale.event.id === topId} />)}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {filtered.length > visible && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setVisible(v => v + PAGE_SIZE)} className={chip(false)}>
            이전 세일 더 보기 ({filtered.length - visible})
          </button>
        </div>
      )}

      <footer className="mt-16 flex flex-col gap-2 border-t hairline pt-6 text-xs text-muted sm:flex-row sm:justify-between">
        <span>LunaArt Terminal © 2026</span>
        <span>Results for market intelligence only</span>
      </footer>
    </div>
  );
}
