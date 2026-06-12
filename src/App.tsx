import BpkText from "@skyscanner/backpack-web/bpk-component-text";
import { cssModules } from "@skyscanner/backpack-web/bpk-react-utils";

import Calendar from "./components/Calendar";

import STYLES from "./App.module.scss";

const getClassName = cssModules(STYLES);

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
