import { Button } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import MyButton from "../../components/MyButton";
import { MyContext } from "../../components/MyContext";

const Counter = () => {
  //useState() - to store data
  /*
  let/const [variable_name, function] = useState(initial value)
  variable name : name of the variable
  function : function to update variable
  initial value : starting value
  0-9 : number
  true or false : boolean
  [] : array
  {} : object
  */

  /*
  useEffect() - to show some side effects when state changes

  useEffect(function, [dependency])
  function -> side effect to be shown 
  [dependency] -> list of state variables which trigger the function/side effect 
    [] -> side effect is shown on page load only
    [a, b, c] -> side effect is shown on page load, and when a or b or  updates
    null -> if no array is passedm effect is shown on page load and when any of the state updates
  */

  let [data, setData] = useState(100);
  let [count, setCount] = useState(0);

  let info = useContext(MyContext);

  // useEffect(() => {
  //   alert("Value updated");
  // }, [data, count]);

  const increase_data = () => {
    setData(data + 10);
  };

  const decrease_data = () => {
    setData(data - 10);
  };

  const increase = () => {
    setCount((count) => ++count);
  };

  const decrease = () => {
    setCount((count) => --count);
  };

  return (
    <div>
      <h1>{info}</h1>
      Count: {count}
      <MyButton color="green" text="UP" test={increase} />
      {/* conditional rendering */}
      {count < 10 && <Button onClick={increase}>Increase</Button>}
      <MyButton color="blue" text="DOWN" test={decrease} />
      {count > 0 && <Button onClick={decrease}>Decrease</Button>}
      {count != 0 && (
        <Button
          onClick={() => {
            setCount(0);
          }}
        >
          Reset
        </Button>
      )}
      <div>
        Data : {data}
        <Button onClick={increase_data}>Increase</Button>
        <Button onClick={decrease_data}>Decrease</Button>
        {data != 100 && (
          <Button
            onClick={() => {
              setData(100);
            }}
          >
            Reset
          </Button>
        )}
      </div>
    </div>
  );
};

export default Counter;
