import { useMemo, useState } from 'react';
import { FileSpreadsheet, SlidersHorizontal, ShieldAlert } from 'lucide-react';
import { BASE_ORDER, DEMO_SCENARIOS, type OrderStageKey, TENTH_ITEM_RESOLVED } from './data/orderData';
import { StatusPipeline } from './components/StatusPipeline';
import { ItemsList } from './components/ItemsList';
import { SummaryAndPayer } from './components/SummaryAndPayer';

export function App() {
  const [activeStage, setActiveStage] = useState<OrderStageKey>('matching_in_progress');

  const currentScenario = useMemo(
    () => DEMO_SCENARIOS.find((s) => s.key === activeStage) ?? DEMO_SCENARIOS[0],
    [activeStage]
  );

  const { items, totalKopecks, matchedCount, hasPendingItems } = useMemo(() => {
    const updatedItems = BASE_ORDER.items.map((item) => {
      if (item.id === 10 && currentScenario.includeTenthItem) {
        return TENTH_ITEM_RESOLVED;
      }
      return item;
    });

    const sum = updatedItems.reduce((acc, item) => acc + (item.lineTotalKopecks ?? 0), 0);
    const matched = updatedItems.filter((i) => i.status === 'matched').length;
    const pending = matched < updatedItems.length;

    return {
      items: updatedItems,
      totalKopecks: sum,
      matchedCount: matched,
      hasPendingItems: pending,
    };
  }, [currentScenario]);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-slate-900 text-slate-200 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span className="font-medium text-white">Режим демонстрации состояний:</span>
            <span className="text-slate-400 hidden sm:inline">
              переключайте этапы, чтобы оценить реакцию интерфейса
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DEMO_SCENARIOS.map((scenario) => {
              const isActive = scenario.key === activeStage;
              return (
                <button
                  key={scenario.key}
                  type="button"
                  onClick={() => setActiveStage(scenario.key)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {scenario.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Заявка № {BASE_ORDER.number}
                </h1>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  от {BASE_ORDER.createdAt}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Кабинет покупателя · {BASE_ORDER.payer.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200/80 px-3 py-2 rounded-xl self-start sm:self-auto">
            <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Учебный прототип · Документы не для оплаты</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <StatusPipeline
              scenario={currentScenario}
              matchedCount={matchedCount}
              totalCount={BASE_ORDER.totalCount}
            />
            <ItemsList items={items} />
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <SummaryAndPayer
              totalKopecks={totalKopecks}
              matchedCount={matchedCount}
              totalCount={BASE_ORDER.totalCount}
              hasPendingItems={hasPendingItems}
              payer={BASE_ORDER.payer}
              invoice={BASE_ORDER.invoice}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>Личный кабинет клиента · Заявка № {BASE_ORDER.number}</span>
          <span>Все реквизиты и счета носят учебный характер</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
