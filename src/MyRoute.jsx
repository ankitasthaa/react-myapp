import React from "react";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Layout from "./components/layout/Layout";
import NotFound from "./NotFound";
import Contact from "./pages/Contact";
import Counter from "./pages/test/Counter";
import Room from "./pages/test/Room";
import DataFetch from "./pages/test/DataFetch";
import Product from "./pages/test/Product";
import ReduxCounter from "./pages/redux/ReduxCounter";

const MyRoute = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/room" element={<Room />} />
          <Route path="/datafetch" element={<DataFetch />} />
          <Route path="/data" element={<Product />}></Route>
          <Route path="reduxcounter" element={<ReduxCounter />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default MyRoute;
