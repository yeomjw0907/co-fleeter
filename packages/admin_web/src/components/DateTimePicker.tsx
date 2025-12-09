import { DatePicker, DatePickerProps } from 'antd';
import dayjs from 'dayjs';

export const DateTimePicker = ({
  value,
  onChange,
  ...rest
}: Omit<DatePickerProps, 'value' | 'onChange'> & { value?: number; onChange?: (v: number) => void }) => {
  return <DatePicker {...rest} value={dayjs(value)} onChange={(date) => onChange?.(date.valueOf())}></DatePicker>;
};

export const DATETIME_FORMAT = 'YYYY-MM-DDTHH:mm:ssZ';
