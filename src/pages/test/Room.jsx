import React from "react";
import Person from "./Person";

const Room = () => {
  return (
    <div>
      <Person name="ram" age={22} />
      <Person name="shyam" age={21} />
      <Person name="sita" age={23} />
      <Person name="ritsav" age={25} />
      <Person name="ankita" age={28} />
    </div>
  );
};

export default Room;
