import { createContext, useState } from "react";
import { MyContextProvider } from "./components/MyContext";
import MyRoute from "./MyRoute";
import "./mystyle.css";
import { createStore } from "redux";
import counterReducer from "./pages/redux/counterReducer";
import { Provider } from "react-redux";
import "./App.css";

export const MyThemeContext = createContext();

const App = () => {
  const [theme, setTheme] = useState("light");
  const counterStore = createStore(counterReducer);

  return (
    <div>
      <Provider store={counterStore}>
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
      </Provider>
    </div>
  );
};

export default App;
