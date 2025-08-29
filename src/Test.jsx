import React from "react";

const Test = () => {
  return (
    <div>
      <h1
        className="myheading"
        style={{
          textAlign: "center",
          textDecoration: "undefined",
        }}
      >
        HEADING
      </h1>
      <button className="btn btn-warning">CLICK ME</button>
      <div
        className="h-30 bg-purple-500
      hover: bg-red-100"
      >
        Hello
      </div>
    </div>
  );
};

export default Test;
