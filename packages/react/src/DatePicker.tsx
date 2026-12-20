import { Button, Calendar, CalendarCell, CalendarGrid, DateInput, DatePicker, DateSegment, Dialog, Group, Heading, I18nProvider, Label, Popover, Text } from 'react-aria-components';
import type { DateValue } from 'react-aria-components';

/** DatePicker (date-picker.md): DatePicker+Calendar do Aria em pt-BR —
 * segmentos dd/mm/aaaa digitáveis, setas/Home/End/PageUp/PageDown e Esc
 * com retorno de foco são do Aria. Valor é DateValue (@internationalized/date). */
export interface CerneDatePickerProps {
  label: string;
  help?: string;
  error?: string;
  value?: DateValue | null;
  defaultValue?: DateValue | null;
  minValue?: DateValue;
  maxValue?: DateValue;
  isDisabled?: boolean;
  onChange?: (value: DateValue | null) => void;
}
export function CerneDatePicker({ label, help, error, value, defaultValue, minValue, maxValue, isDisabled, onChange }: CerneDatePickerProps) {
  return (
    <I18nProvider locale="pt-BR">
      <DatePicker
        className="ds-date-picker"
        value={value}
        defaultValue={defaultValue}
        minValue={minValue}
        maxValue={maxValue}
        isDisabled={isDisabled}
        isInvalid={Boolean(error)}
        onChange={onChange}
      >
        <Label className="ds-date-picker__label">{label}</Label>
        <Group className="ds-date-picker__control">
          <DateInput className="ds-date-picker__input">
            {(segment) => <DateSegment segment={segment} className="ds-date-picker__segment" />}
          </DateInput>
          <Button className="ds-date-picker__toggle" aria-label={`Abrir calendário de ${label}`}>▾</Button>
        </Group>
        <Text slot="description" className="ds-date-picker__help">{help ?? 'Formato: dd/mm/aaaa'}</Text>
        {error ? <Text slot="errorMessage" className="ds-date-picker__error">{error}</Text> : null}
        <Popover className="ds-date-picker__popover">
          <Dialog className="ds-date-picker__calendar">
            <Calendar>
              <div className="ds-date-picker__head">
                <Button slot="previous" className="ds-date-picker__nav" aria-label="Mês anterior">‹</Button>
                <Heading className="ds-date-picker__month" />
                <Button slot="next" className="ds-date-picker__nav" aria-label="Próximo mês">›</Button>
              </div>
              <CalendarGrid className="ds-date-picker__grid">
                {(date) => <CalendarCell date={date} className="ds-date-picker__day" />}
              </CalendarGrid>
            </Calendar>
          </Dialog>
        </Popover>
      </DatePicker>
    </I18nProvider>
  );
}
