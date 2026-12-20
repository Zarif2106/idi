import React, { useState } from 'react';
import { CheckCircle2, Hourglass, Truck, ArrowDownRight, Search } from 'lucide-react';
import { type OrderItem, formatMoney } from '../data/orderData';

interface ItemsListProps {
  items: OrderItem[];
}

export const ItemsList: React.FC<ItemsListProps> = ({ items }) => {
  const [filter, setFilter] = useState<'all' | 'matched' | 'pending'>('all');

  const pendingCount = items.filter((i) => i.status === 'pending').length;
  const matchedCount = items.filter((i) => i.status === 'matched').length;

  const filteredItems = items.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Товарные позиции заявки</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Сопоставление вашего запроса с подобранными товарами поставщиков
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              filter === 'all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Все ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('matched')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              filter === 'matched' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Подобрано ({matchedCount})
          </button>
          {pendingCount > 0 && (
            <button
              type="button"
              onClick={() => setFilter('pending')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                filter === 'pending' ? 'bg-amber-500 text-white shadow-2xs' : 'text-amber-700 hover:text-amber-900'
              }`}
            >
              Ожидают подбора ({pendingCount})
            </button>
          )}
        </div>
      </div>

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 pl-6 pr-3 w-10">№</th>
              <th className="py-3.5 px-3 min-w-[320px]">Ваша заявка → Предложение поставщика</th>
              <th className="py-3.5 px-3 text-right whitespace-nowrap">Кол-во</th>
              <th className="py-3.5 px-3 text-right whitespace-nowrap">Цена за ед.</th>
              <th className="py-3.5 px-3 text-right whitespace-nowrap">Сумма</th>
              <th className="py-3.5 pl-3 pr-6 whitespace-nowrap">Срок отгрузки</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredItems.map((item) => {
              const isPending = item.status === 'pending';
              return (
                <tr
                  key={item.id}
                  className={isPending ? 'bg-amber-50/50 hover:bg-amber-50/80 transition-colors' : 'hover:bg-slate-50/70 transition-colors'}
                >
                  <td className="py-4 pl-6 pr-3 align-top font-mono text-xs text-slate-400">{item.id}</td>
                  <td className="py-4 px-3 align-top">
                    <div className="text-xs text-slate-500 flex items-start gap-1.5">
                      <span className="shrink-0 font-medium text-slate-400">Запрос:</span>
                      <span className="leading-snug">{item.clientName}</span>
                    </div>
                    {isPending ? (
                      <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-100/80 border border-amber-200 text-amber-900 text-xs font-medium">
                        <Hourglass className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>Ожидает подбора поставщика — менеджер уточняет наличие и цену</span>
                      </div>
                    ) : (
                      <div className="mt-1.5 flex items-start gap-1.5">
                        <ArrowDownRight className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-medium text-slate-900 leading-snug">{item.supplierName}</div>
                          <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Подобрано
                            </span>
                            {item.supplierSku && (
                              <span className="font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
                                Арт. {item.supplierSku}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-3 align-top text-right whitespace-nowrap font-medium text-slate-800">
                    {item.quantity} {item.unit}
                  </td>
                  <td className="py-4 px-3 align-top text-right whitespace-nowrap">
                    {item.unitPriceKopecks !== null ? (
                      <span className="text-slate-700">{formatMoney(item.unitPriceKopecks)}</span>
                    ) : (
                      <span className="inline-block text-xs font-medium text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded">
                        На расчёте
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-3 align-top text-right whitespace-nowrap font-semibold">
                    {item.lineTotalKopecks !== null ? (
                      <span className="text-slate-900">{formatMoney(item.lineTotalKopecks)}</span>
                    ) : (
                      <span className="text-xs font-medium text-amber-700">Уточняется</span>
                    )}
                  </td>
                  <td className="py-4 pl-3 pr-6 align-top">
                    {item.shippingEta ? (
                      <div className="inline-flex items-start gap-1.5 text-xs text-slate-600 max-w-[190px]">
                        <Truck className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{item.shippingEta}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 italic">После подбора товара</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="md:hidden divide-y divide-slate-200">
        {filteredItems.map((item) => {
          const isPending = item.status === 'pending';
          return (
            <div key={item.id} className={`p-4 space-y-3 ${isPending ? 'bg-amber-50/50' : 'bg-white'}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-400">Позиция #{item.id}</span>
                {isPending ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    <Search className="w-3 h-3" />
                    Ожидает подбора
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" />
                    Подобрано · {item.supplierSku}
                  </span>
                )}
              </div>
              <div className="space-y-1.5">
                <div className="text-xs text-slate-500">
                  <span className="font-medium text-slate-400">Ваш запрос: </span>
                  {item.clientName}
                </div>
                {isPending ? (
                  <div className="p-2.5 rounded-lg bg-amber-100/70 border border-amber-200 text-xs text-amber-900">
                    Менеджер подбирает товар поставщика и уточняет цену. Позиция не включена в текущую сумму счёта.
                  </div>
                ) : (
                  <div className="text-sm font-medium text-slate-900 flex items-start gap-1.5">
                    <ArrowDownRight className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item.supplierName}</span>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <div className="text-slate-400">Кол-во</div>
                  <div className="font-medium text-slate-800 mt-0.5">{item.quantity} {item.unit}</div>
                </div>
                <div>
                  <div className="text-slate-400">Цена</div>
                  <div className="font-medium text-slate-800 mt-0.5">
                    {item.unitPriceKopecks !== null ? formatMoney(item.unitPriceKopecks) : 'На расчёте'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400">Сумма</div>
                  <div className="font-semibold text-slate-900 mt-0.5">
                    {item.lineTotalKopecks !== null ? formatMoney(item.lineTotalKopecks) : 'Уточняется'}
                  </div>
                </div>
              </div>
              {item.shippingEta && (
                <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                  <Truck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Отгрузка: {item.shippingEta}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
