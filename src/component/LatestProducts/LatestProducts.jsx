import { use } from "react";
import Product from "../Product/Product";

const LatestProducts = ({ LatestProduct }) => {
  const products = use(LatestProduct);

  return (
    <div className="gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <Product key={product._id} product={product} />
      ))}
    </div>
  );
};

export default LatestProducts;
