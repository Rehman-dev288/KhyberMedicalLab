import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const toKey = (d) => {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
};

const Calendar = ({ value, onChange }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const initial = value ? new Date(value) : today;
  const [view, setView] = useState(
    new Date(initial.getFullYear(), initial.getMonth(), 1),
  );

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const prevMonth = () => setView(new Date(year, month - 1, 1));
  const nextMonth = () => setView(new Date(year, month + 1, 1));

  return (
    <div
      className="bg-white rounded-2xl border border-gray-200 p-4 select-none"
      data-testid="calendar"
    >
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={prevMonth}
          className="p-2 rounded-xl hover:bg-blue-50 text-[#063089]"
          data-testid="cal-prev"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="font-bold text-[#063089]">
          {MONTHS[month]} {year}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          className="p-2 rounded-xl hover:bg-blue-50 text-[#063089]"
          data-testid="cal-next"
        >
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((w) => (
          <div
            key={w}
            className="text-center text-xs font-bold text-gray-400 py-1"
          >
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const key = toKey(d);
          const isPast = d < today;
          const isSelected = value === key;
          return (
            <button
              key={i}
              type="button"
              disabled={isPast}
              onClick={() => onChange(key)}
              data-testid={`cal-day-${key}`}
              className={`h-10 rounded-xl text-sm font-semibold transition-all
                ${isSelected ? "bg-[#0070cd] text-white shadow-lg shadow-blue-200" : ""}
                ${!isSelected && !isPast ? "hover:bg-blue-50 text-[#334155]" : ""}
                ${isPast ? "text-gray-300 cursor-not-allowed" : ""}`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const TIME_SLOTS = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
];

export default Calendar;
