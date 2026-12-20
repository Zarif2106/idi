import React, { useState } from 'react';
import { Download, Building2, Mail, MapPin, Info, FileCheck2, ChevronDown, ChevronUp } from 'lucide-react';
import { type InvoiceInfo, type PayerInfo, formatMoney } from '../data/orderData';

interface SummaryAndPayerProps {
  totalKopecks: number;
  matchedCount: number;
  totalCount: number;
  hasPendingItems: boolean;
  payer: PayerInfo;
  invoice: InvoiceInfo;
}

export const SummaryAndPayer: React.FC<SummaryAndPayerProps> = ({
  totalKopecks,
  matchedCount,
  totalCount,
  hasPendingItems,
  payer,
  invoice,
}) => {
  const [showFullDetails, setShowFullDetails] = useState(false);

  return (
    <aside className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {hasPendingItems ? 'Предварительный итог' : 'Итого по заявке'}
          </span>
          <span className="text-xs font-medium text-slate-500">
            Оценено: {matchedCount} из {totalCount} поз.
          </span>
        </div>

        <div>
          <div className="text-3xl font-bold tracking-tight text-slate-900">
            {formatMoney(totalKopecks)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Счёт № {invoice.number} · Включая НДС (по условиям счёта)
          </div>
        </div>

        {hasPendingItems ? (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 space-y-1.5">
            <div className="font-semibold flex items-center gap-1.5 text-amber-800">
              <Info className="w-4 h-4 text-amber-600 shrink-0" />
              Итоговая сумма может измениться
            </div>
            <p className="leading-relaxed text-amber-900/90">
              В расчёт включены <strong>9 подобранных позиций</strong>. Позиция № 10
              («Тройник DN160/110 45°», 4 шт.) ещё на оценке — после подбора товара её
              стоимость добавится к итогу.
            </p>
          </div>
        ) : (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 flex items-start gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Все 10 позиций заявки оценены. Сумма в счёте зафиксирована.</span>
          </div>
        )}

        <div className="pt-1 space-y-2">
          <a
            href={invoice.url}
            download={invoice.filename}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium text-sm shadow-xs transition"
          >
            <Download className="w-4 h-4" />
            {hasPendingItems ? 'Скачать предварительный счёт (PDF)' : 'Скачать счёт на оплату (PDF)'}
          </a>

          <a
            href={invoice.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium transition"
          >
            Открыть PDF в новой вкладке
          </a>
        </div>

        <p className="text-[11px] text-slate-400 text-center">{invoice.note}</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-400" />
            Покупатель и плательщик
          </h3>
          {payer.isFictional && (
            <span className="text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-500">
              Учебные данные
            </span>
          )}
        </div>

        <div className="space-y-2.5 text-sm">
          <div>
            <div className="font-semibold text-slate-900">{payer.name}</div>
            <div className="text-xs text-slate-500 font-mono mt-0.5">
              ИНН {payer.inn} · КПП {payer.kpp}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{payer.email}</span>
          </div>

          {showFullDetails && (
            <div className="pt-2 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>Юридический адрес: {payer.address}</span>
              </div>
              <div className="text-[11px] text-slate-400 bg-slate-50 p-2 rounded-lg">
                {payer.note}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowFullDetails((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 pt-1"
          >
            {showFullDetails ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Скрыть адрес и примечание
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Показать все реквизиты
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
