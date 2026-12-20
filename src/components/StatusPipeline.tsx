import React from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  PackageCheck,
  FileText,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { type DemoScenario, type PaymentStatus } from '../data/orderData';

interface StatusPipelineProps {
  scenario: DemoScenario;
  matchedCount: number;
  totalCount: number;
}

const STEPS = [
  {
    title: 'Заявка принята',
    subtitle: 'Передана менеджеру',
    icon: FileText,
  },
  {
    title: 'Подбор товаров',
    subtitle: 'Согласование позиций',
    icon: Clock,
  },
  {
    title: 'Предложение и счёт',
    subtitle: 'Готово к оплате',
    icon: CreditCard,
  },
  {
    title: 'Комплектация и отгрузка',
    subtitle: 'Передача на склад',
    icon: PackageCheck,
  },
];

const PAYMENT_BADGES: Record<
  PaymentStatus,
  { label: string; className: string; hint: string }
> = {
  unpaid: {
    label: 'Счёт не оплачен',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    hint: 'Оплата ожидается после завершения расчёта всех позиций',
  },
  awaiting_payment: {
    label: 'Ожидает оплаты',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
    hint: 'Счёт сформирован — можно оплачивать по реквизитам в PDF',
  },
  paid: {
    label: 'Оплачен',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    hint: 'Средства зачислены, заказ передан в работу на склад',
  },
};

export const StatusPipeline: React.FC<StatusPipelineProps> = ({
  scenario,
  matchedCount,
  totalCount,
}) => {
  const paymentMeta = PAYMENT_BADGES[scenario.paymentStatus];

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Ход обработки заявки
          </span>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 mt-0.5">
            {scenario.headline}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="w-3.5 h-3.5" />
            Подобрано: {matchedCount} из {totalCount}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${paymentMeta.className}`}
            title={paymentMeta.hint}
          >
            <CreditCard className="w-3.5 h-3.5" />
            Оплата: {paymentMeta.label}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 my-5">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = idx < scenario.stepIndex;
          const isCurrent = idx === scenario.stepIndex;

          return (
            <div
              key={step.title}
              className={`relative rounded-xl p-3.5 border transition-colors ${
                isCurrent
                  ? 'bg-blue-50/70 border-blue-300 ring-1 ring-blue-200'
                  : isCompleted
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : 'bg-slate-50/70 border-slate-200/80 opacity-70'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    isCurrent
                      ? 'bg-blue-600 text-white'
                      : isCompleted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 truncate">
                    {idx + 1}. {step.title}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {idx === 1 && isCurrent
                      ? `Готово ${matchedCount} из ${totalCount} поз.`
                      : step.subtitle}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className={`rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          scenario.actionRequiredFromClient
            ? 'bg-amber-50/80 border-amber-200'
            : 'bg-slate-50 border-slate-200/80'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {scenario.actionRequiredFromClient ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                Требуется действие покупателя
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                <ArrowRight className="w-4 h-4 text-blue-600" />
                Что будет дальше
              </span>
            )}
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {scenario.description}
          </p>
          <p className="text-xs text-slate-600 font-medium pt-0.5">
            {scenario.nextAction}
          </p>
        </div>
      </div>
    </section>
  );
};
