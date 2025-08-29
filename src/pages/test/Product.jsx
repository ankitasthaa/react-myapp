import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Product = () => {
  let params = useParams();
  let id = params.id;

  //let {id} = useParam()

  let [product, setProduct] = useState({});

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((response) => setProduct(response.data))
      .catch((error) => console.log(error));
  }, [id]);
  return (
    <div>
      <div>
        <img src="" alt="" />
      </div>
      <div>
        <h1>{product.title}</h1>
        <h1>Describe: {product.description}</h1>
        <h1>Rating: {product.rating}</h1>
        <h1>Stock: {product.stock}</h1>
      </div>
    </div>
  );
};

export default Product;
