import { useMemo, useState } from "react";
import BpkText from "@skyscanner/backpack-web/bpk-component-text";
import BpkButton from "@skyscanner/backpack-web/bpk-component-button";
import BpkCalendar from "@skyscanner/backpack-web/bpk-component-calendar";
import type { WeekDay } from "@skyscanner/backpack-web/bpk-component-calendar";
import { cssModules } from "@skyscanner/backpack-web/bpk-react-utils";

import STYLES from "./AppV2.module.scss";

const getClassName = cssModules(STYLES);

// Calendar component inlined
const Calendar = () => {
  const dayNames: WeekDay[] = [
    { name: "Sunday", nameAbbr: "S", index: 0, isWeekend: true },
    { name: "Monday", nameAbbr: "M", index: 1, isWeekend: false },
    { name: "Tuesday", nameAbbr: "T", index: 2, isWeekend: false },
    { name: "Wednesday", nameAbbr: "W", index: 3, isWeekend: false },
    { name: "Thursday", nameAbbr: "T", index: 4, isWeekend: false },
    { name: "Friday", nameAbbr: "F", index: 5, isWeekend: false },
    { name: "Saturday", nameAbbr: "S", index: 6, isWeekend: true },
  ];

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
    <section className={getClassName("calendar")}>
      <div className={getClassName("header")}>
        <BpkText tagName="h2" textStyle="xl" className={getClassName("title")}>
          Pick a departure date
        </BpkText>
        <BpkText
          tagName="p"
          textStyle="sm"
          className={getClassName("selectedDate")}
        >
          Selected: {formattedDate}
        </BpkText>
      </div>

      <div className={getClassName("calendarWrapper")}>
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

      <div className={getClassName("actions")}>
        <BpkButton onClick={() => alert(`Travel date set to ${formattedDate}`)}>
          Confirm date
        </BpkButton>
      </div>
    </section>
  );
};

// Main App component
const App = () => (
  <div className={getClassName("App")}>
    <header className={getClassName("App__header")}>
      <div className={getClassName("App__header-inner")}>
        <BpkText
          tagName="h1"
          textStyle="xxl"
          className={getClassName("App__heading")}
        >
          Flight Schedule
        </BpkText>
      </div>
    </header>
    <main className={getClassName("App__main")}>
      <Calendar />
    </main>
  </div>
);

export default App;
