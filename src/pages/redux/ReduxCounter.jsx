import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const ReduxCounter = () => {
  let [countValue, setCount] = useState(0);

  const counterStore = useSelector((store) => store);
  const count = counterStore.count;
  const dispatch = useDispatch();

  return (
    <div className="text-4xl flex justify-center items-center h-[70vh] flex-col">
      Count: {count}
      <div>
        <button
          className="light_btn"
          onClick={() => {
            dispatch({ type: "INCREASE" });
            //action:{type:"INCREASE"}
          }}
        >
          INCREASE COUNT
        </button>
        <button
          className="light_btn"
          onClick={() => {
            dispatch({ type: "DECREASE" });
          }}
        >
          DECREASE COUNT
        </button>
        <button
          className="light_btn"
          onClick={() => {
            dispatch({ type: "RESET" });
          }}
        >
          RESET
        </button>
      </div>
      <div className="p-5">
        <input
          type="text"
          className="outline px-4 py-2"
          onChange={(e) => setCount(e.target.value)}
        />
        <button
          onClick={() => {
            dispatch({ type: "SET", payload: countValue });
          }}
        >
          SET COUNT
        </button>
      </div>
    </div>
  );
};

export default ReduxCounter;
