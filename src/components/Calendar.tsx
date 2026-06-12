import { useMemo, useState } from "react";
import BpkCalendar from "@skyscanner/backpack-web/bpk-component-calendar";
import type { WeekDay } from "@skyscanner/backpack-web/bpk-component-calendar";
import BpkText from "@skyscanner/backpack-web/bpk-component-text";
import BpkButton from "@skyscanner/backpack-web/bpk-component-button";

import STYLES from "./Calendar.module.scss";

const dayNames: WeekDay[] = [
  { name: "Sunday", nameAbbr: "S", index: 0, isWeekend: true },
  { name: "Monday", nameAbbr: "M", index: 1, isWeekend: false },
  { name: "Tuesday", nameAbbr: "T", index: 2, isWeekend: false },
  { name: "Wednesday", nameAbbr: "W", index: 3, isWeekend: false },
  { name: "Thursday", nameAbbr: "T", index: 4, isWeekend: false },
  { name: "Friday", nameAbbr: "F", index: 5, isWeekend: false },
  { name: "Saturday", nameAbbr: "S", index: 6, isWeekend: true },
];

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const formattedDate = useMemo(
    () =>
      selectedDate.toLocaleDateString("default", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    [selectedDate],
  );

  return (
    <section className={STYLES.calendar}>
      <div className={STYLES.header}>
        <BpkText tagName="h2" textStyle="xl" className={STYLES.title}>
          Pick a departure date
        </BpkText>
        <BpkText tagName="p" textStyle="sm" className={STYLES.selectedDate}>
          Selected: {formattedDate}
        </BpkText>
      </div>

      <div className={STYLES.calendarWrapper}>
        <BpkCalendar
          id="calendar"
          onDateSelect={(date) => setSelectedDate(date)}
          selectedDate={selectedDate}
          daysOfWeek={dayNames}
          formatDateFull={(date) => date.toDateString()}
          formatMonth={(date) =>
            date.toLocaleString("default", { month: "long" })
          }
          weekStartsOn={0}
        />
      </div>

      <div className={STYLES.actions}>
        <BpkButton onClick={() => alert(`Travel date set to ${formattedDate}`)}>
          Confirm date
        </BpkButton>
      </div>
    </section>
  );
}
