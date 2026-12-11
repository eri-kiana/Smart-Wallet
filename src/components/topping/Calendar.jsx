
import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

export default function MyCalendar() {
  const [date, setDate] = useState(null);

  return (
    <div className="bg-wallet-card p-4 rounded-2xl">
      <h2 className="text-white mb-4">
        تقویم شمسی
      </h2>

      <DatePicker
        calendar={persian}
        locale={persian_fa}
        value={date}
        onChange={setDate}
        calendarPosition="bottom-right"
        format="YYYY/MM/DD"
      />

      {date && (
        <p className="text-sky-400 mt-3">
          تاریخ انتخابی: {date.format("YYYY/MM/DD")}
        </p>
      )}
    </div>
  );
}
