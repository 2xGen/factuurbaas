import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2, CalendarDays, Clock, Package } from 'lucide-react';
import FormInput from '@/components/invoice/formElements/FormInput';
import FormTextarea from '@/components/invoice/formElements/FormTextarea';
import FormSelect from '@/components/invoice/formElements/FormSelect';
import FormDatePicker from '@/components/invoice/formElements/FormDatePicker';
import MeerOpties from '@/components/invoice/formElements/MeerOpties';
import HoursQuickPicks, { formatHoursNl } from '@/components/uren/HoursQuickPicks';
import { LINE_TAX_OPTIONS } from '@/lib/invoiceConfig';
import { cn, parseNlNumber } from '@/lib/utils';

function InvoiceHoursField({ hours, onHoursChange }) {
  const [draft, setDraft] = useState(() => formatHoursNl(hours));

  useEffect(() => {
    const fromParent = Number(hours) || 0;
    const fromDraft = parseNlNumber(draft);
    const draftNum = Number.isFinite(fromDraft) ? fromDraft : 0;
    if (fromParent !== draftNum) {
      setDraft(formatHoursNl(hours));
    }
  }, [hours]); // eslint-disable-line react-hooks/exhaustive-deps -- only resync when parent hours change

  return (
    <div>
      <FormInput
        label="Hoeveel uur?"
        type="text"
        inputMode="decimal"
        value={draft}
        onChange={(e) => {
          const raw = e.target.value;
          setDraft(raw);
          const parsed = parseNlNumber(raw);
          onHoursChange(Number.isFinite(parsed) ? parsed : 0);
        }}
        placeholder="bijv. 7,5"
        inputClassName="text-sm"
        labelClassName="text-xs"
        icon={<Clock className="h-4 w-4 text-gray-400" />}
      />
      <HoursQuickPicks
        compact
        showTip={false}
        value={draft}
        onSelect={(v) => {
          setDraft(v);
          onHoursChange(parseNlNumber(v) || 0);
        }}
      />
    </div>
  );
}

function EmptyChoice({ onAddItem, onAddWorkDay }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        Wat wil je op de factuur zetten? Je mag later allebei toevoegen.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onAddItem}
          className={cn(
            'flex flex-col items-start gap-2 rounded-xl border border-slate-200 bg-white p-4 text-left',
            'transition hover:border-deep-blue/30 hover:bg-slate-50/80 focus:outline-none focus:ring-2 focus:ring-deep-blue/20'
          )}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-deep-blue/5 text-deep-blue">
            <Package className="h-4 w-4" />
          </span>
          <span className="font-heading text-base font-semibold text-deep-blue">Product of dienst</span>
          <span className="text-xs leading-relaxed text-slate-500">
            Vaste prijs — bijv. website, schilderwerk, abonnement.
          </span>
        </button>
        <button
          type="button"
          onClick={onAddWorkDay}
          className={cn(
            'flex flex-col items-start gap-2 rounded-xl border border-slate-200 bg-white p-4 text-left',
            'transition hover:border-deep-blue/30 hover:bg-slate-50/80 focus:outline-none focus:ring-2 focus:ring-deep-blue/20'
          )}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-deep-blue/5 text-deep-blue">
            <Clock className="h-4 w-4" />
          </span>
          <span className="font-heading text-base font-semibold text-deep-blue">Gewerkte uren</span>
          <span className="text-xs leading-relaxed text-slate-500">
            Uurtarief × uren — ook kwartieren en halve uren.
          </span>
        </button>
      </div>
    </div>
  );
}

const WorkItemsForm = ({
  invoice,
  onInputChange,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
  onAddWorkDay,
  onUpdateWorkDay,
  onRemoveWorkDay,
}) => {
  const extra = invoice.extraCosts || {};
  const hasExtraCosts = Boolean(extra.travel || extra.shipping || extra.material);
  const [showExtraCosts, setShowExtraCosts] = useState(hasExtraCosts);
  const pricesInclVat = Boolean(invoice.taxIncluded);
  const priceLabel = pricesInclVat ? 'Prijs (incl. BTW)' : 'Prijs';
  const hourlyLabel = pricesInclVat ? 'Uurtarief (incl. BTW)' : 'Uurtarief';

  const items = invoice.items || [];
  const hoursWorked = invoice.hoursWorked || [];
  const hasLines = items.length > 0 || hoursWorked.length > 0;

  const lineTaxValue = (item) =>
    item.tax != null && item.tax !== '' ? String(item.tax) : String(invoice.tax || '21');

  const hoursTaxValue = ['21', '9', '0', 'reverse', 'exempt', 'custom'].includes(
    String(invoice.tax)
  )
    ? String(invoice.tax)
    : '21';

  const handleExtraCostChange = (e) => {
    onInputChange({
      target: {
        name: e.target.name,
        value: e.target.value,
        dataset: { section: 'extraCosts' },
      },
    });
  };

  const handleHoursTaxChange = (e) => {
    onInputChange({ target: { name: 'tax', value: e.target.value } });
  };

  if (!hasLines) {
    return (
      <div className="space-y-5">
        <EmptyChoice onAddItem={onAddItem} onAddWorkDay={onAddWorkDay} />
        <MeerOpties defaultOpen={false} label="Meer opties">
          <FormTextarea
            label="Notitie"
            name="notes"
            value={invoice.notes}
            onChange={onInputChange}
            placeholder="Optioneel"
            rows={2}
          />
          <FormTextarea
            label="Betaalvoorwaarden"
            name="terms"
            value={invoice.terms}
            onChange={onInputChange}
            placeholder="Wordt automatisch ingevuld via de betaaltermijn"
            rows={2}
          />
        </MeerOpties>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {items.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-800">Producten &amp; diensten</h3>
            <span className="text-xs text-slate-400">
              {items.length} regel{items.length === 1 ? '' : 's'}
            </span>
          </div>

          {items.map((item, index) => (
            <div
              key={item.id}
              className="relative space-y-3 rounded-xl border border-slate-200 bg-white p-4"
            >
              <p className="pr-8 text-xs font-medium text-slate-400">Regel {index + 1}</p>
              <FormInput
                label="Wat heb je geleverd?"
                placeholder="Bijv. Website ontwerp, schilderwerk"
                value={item.itemName || ''}
                onChange={(e) => onUpdateItem(index, 'itemName', e.target.value)}
                inputClassName="text-sm"
                labelClassName="text-xs"
              />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <FormInput
                  label="Aantal"
                  type="number"
                  min="0"
                  value={item.quantity || ''}
                  onChange={(e) => onUpdateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                  inputClassName="text-sm"
                  labelClassName="text-xs"
                />
                <FormInput
                  label={priceLabel}
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.price || ''}
                  onChange={(e) => onUpdateItem(index, 'price', parseFloat(e.target.value) || 0)}
                  inputClassName="text-sm"
                  labelClassName="text-xs"
                />
                <FormSelect
                  label="BTW"
                  name={`item-tax-${index}`}
                  value={lineTaxValue(item)}
                  onChange={(e) => onUpdateItem(index, 'tax', e.target.value)}
                  options={LINE_TAX_OPTIONS}
                  labelClassName="text-xs"
                />
              </div>
              {lineTaxValue(item) === 'custom' && (
                <FormInput
                  label="BTW-percentage"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={item.customTaxRate ?? ''}
                  onChange={(e) =>
                    onUpdateItem(
                      index,
                      'customTaxRate',
                      e.target.value === '' ? '' : parseFloat(e.target.value)
                    )
                  }
                  placeholder="Bijv. 13"
                  inputClassName="text-sm"
                  labelClassName="text-xs"
                />
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 text-red-500 hover:bg-red-50 hover:text-red-700"
                onClick={() => onRemoveItem(index)}
                aria-label="Regel verwijderen"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}

          <Button type="button" variant="outline" size="sm" onClick={onAddItem} className="w-full sm:w-auto">
            <PlusCircle className="mr-2 h-4 w-4" /> Nog een product of dienst
          </Button>
        </section>
      )}

      {hoursWorked.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-800">Gewerkte uren</h3>
            <span className="text-xs text-slate-400">
              {hoursWorked.length} dag{hoursWorked.length === 1 ? '' : 'en'}
            </span>
          </div>

          <div
            className={cn(
              'grid max-w-md gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3',
              hoursTaxValue === 'custom' ? 'grid-cols-3' : 'grid-cols-2'
            )}
          >
            <FormInput
              label={hourlyLabel}
              name="amount"
              type="number"
              value={invoice.amount || ''}
              onChange={onInputChange}
              placeholder="75"
              min="0"
              step="0.01"
              inputClassName="text-sm bg-white"
              labelClassName="text-xs"
            />
            <FormSelect
              label="BTW op uren"
              name="tax"
              value={hoursTaxValue}
              onChange={handleHoursTaxChange}
              options={LINE_TAX_OPTIONS}
              labelClassName="text-xs"
            />
            {hoursTaxValue === 'custom' && (
              <FormInput
                label="%"
                name="customTaxRate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={invoice.customTaxRate ?? ''}
                onChange={onInputChange}
                inputClassName="text-sm bg-white"
                labelClassName="text-xs"
              />
            )}
          </div>

          <p className="text-xs text-slate-500">
            Kwartieren en halve uren: tik op een snelle keuze of typ met komma (
            <span className="font-medium text-slate-600">0,25</span> /{' '}
            <span className="font-medium text-slate-600">0,5</span> /{' '}
            <span className="font-medium text-slate-600">0,75</span>).
          </p>

          {hoursWorked.map((log, index) => (
            <div
              key={log.id}
              className="relative space-y-3 rounded-xl border border-slate-200 bg-white p-4"
            >
              <p className="pr-8 text-xs font-medium text-slate-400">Urenregel {index + 1}</p>
              <FormInput
                label="Waarvoor?"
                placeholder="Bijv. Advieswerk, montage"
                value={log.taskDescription || ''}
                onChange={(e) => onUpdateWorkDay(index, 'taskDescription', e.target.value)}
                inputClassName="text-sm"
                labelClassName="text-xs"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-start">
                <InvoiceHoursField
                  hours={log.hours}
                  onHoursChange={(value) => onUpdateWorkDay(index, 'hours', value)}
                />
                <FormDatePicker
                  label="Datum"
                  selected={log.date}
                  onChange={(date) => onUpdateWorkDay(index, 'date', date)}
                  dateFormat="dd/MM/yyyy"
                  labelClassName="text-xs"
                  inputClassName="text-sm"
                  icon={<CalendarDays className="h-4 w-4 text-gray-400" />}
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 text-red-500 hover:bg-red-50 hover:text-red-700"
                onClick={() => onRemoveWorkDay(index)}
                aria-label="Urenregel verwijderen"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onAddWorkDay}
            className="w-full sm:w-auto"
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Nog een urenregel
          </Button>
        </section>
      )}

      {/* Cross-add: only show the type that isn't present yet */}
      {items.length > 0 && hoursWorked.length === 0 && (
        <button
          type="button"
          onClick={onAddWorkDay}
          className="flex w-full items-center gap-3 rounded-xl border border-dashed border-slate-200 px-4 py-3 text-left transition hover:border-deep-blue/30 hover:bg-slate-50/60"
        >
          <Clock className="h-4 w-4 shrink-0 text-deep-blue" />
          <span>
            <span className="block text-sm font-medium text-deep-blue">Ook uren toevoegen?</span>
            <span className="block text-xs text-slate-500">Handig als je producten én uren factureert.</span>
          </span>
        </button>
      )}
      {hoursWorked.length > 0 && items.length === 0 && (
        <button
          type="button"
          onClick={onAddItem}
          className="flex w-full items-center gap-3 rounded-xl border border-dashed border-slate-200 px-4 py-3 text-left transition hover:border-deep-blue/30 hover:bg-slate-50/60"
        >
          <Package className="h-4 w-4 shrink-0 text-deep-blue" />
          <span>
            <span className="block text-sm font-medium text-deep-blue">Ook een product toevoegen?</span>
            <span className="block text-xs text-slate-500">Voor vaste bedragen naast je uren.</span>
          </span>
        </button>
      )}

      <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
        <input
          type="checkbox"
          name="taxIncluded"
          checked={Boolean(invoice.taxIncluded)}
          onChange={(e) =>
            onInputChange({
              target: { name: 'taxIncluded', type: 'checkbox', checked: e.target.checked },
            })
          }
          className="h-4 w-4 rounded border-gray-300 text-deep-blue focus:ring-deep-blue"
        />
        Prijzen zijn inclusief BTW
      </label>

      <MeerOpties defaultOpen={showExtraCosts} label="Meer opties">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={showExtraCosts}
            onChange={(e) => setShowExtraCosts(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">Voorrijden, verzending of materiaal</span>
        </label>
        {showExtraCosts && (
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FormInput
              label="Voorrijkosten"
              name="travel"
              type="number"
              min="0"
              step="0.01"
              value={extra.travel || ''}
              onChange={handleExtraCostChange}
              placeholder="0,00"
            />
            <FormInput
              label="Verzendkosten"
              name="shipping"
              type="number"
              min="0"
              step="0.01"
              value={extra.shipping || ''}
              onChange={handleExtraCostChange}
              placeholder="0,00"
            />
            <FormInput
              label="Materiaalkosten"
              name="material"
              type="number"
              min="0"
              step="0.01"
              value={extra.material || ''}
              onChange={handleExtraCostChange}
              placeholder="0,00"
            />
          </div>
        )}
        <FormTextarea
          label="Notitie"
          name="notes"
          value={invoice.notes}
          onChange={onInputChange}
          placeholder="Optioneel"
          rows={2}
        />
        <FormTextarea
          label="Betaalvoorwaarden"
          name="terms"
          value={invoice.terms}
          onChange={onInputChange}
          placeholder="Wordt automatisch ingevuld via de betaaltermijn"
          rows={2}
        />
      </MeerOpties>
    </div>
  );
};

export default WorkItemsForm;
