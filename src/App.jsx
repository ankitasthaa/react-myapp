import { createContext, useState } from "react";
import { MyContextProvider } from "./components/MyContext";
import MyRoute from "./MyRoute";
import "./mystyle.css";

export const MyThemeContext = createContext();

const App = () => {
  const [theme, setTheme] = useState("light");

  return (
    <div>
      <MyThemeContext.Provider value={theme}>
        <MyContextProvider>
          <button
            className={`${
              theme == "dark" ? "bg-blue-400" : "bg-amber-300"
            } px-4 py-2 fixed top-[30px] right-10 cursor-pointer`}
            onClick={() => {
              if (theme == "light") setTheme("dark");
              else setTheme("light");
            }}
          >
            {theme}
          </button>
          <MyRoute />
        </MyContextProvider>
      </MyThemeContext.Provider>
    </div>
  );
};

export default App;
