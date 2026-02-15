import React, { useContext } from "react";
import { AppContext } from "../context/AppStore";
import Shop from '../Pages/Shop'
const AllProducts = () => {
  const Products = useContext(AppContext); // sidha array milega

  return (
    <div>
      <Shop Products={Products} />
    </div>
  );
};

export default AllProducts;
