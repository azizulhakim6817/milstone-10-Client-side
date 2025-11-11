import { Suspense } from "react";
import LatestProducts from "./../LatestProducts/LatestProducts";

const LatestProduct = fetch(`http://localhost:3000/latest-products`).then(
  (res) => res.json()
);

const Home = () => {
  return (
    <div className="mt-12">
      <div className="mx-auto text-center space-y-2">
        <h1 className="text-xl md:text-5xl font-bold">
          Deal your Products in a Smart way !
        </h1>
        <p>
          SmartDeals helps you sell, resell, and shop from trusted local sellers
          — all in one place!
        </p>
        {/* input/button */}
        <div>
          <div className="join my-3">
            <div>
              <label className="input validator join-item">
                <input
                  type="email"
                  placeholder="search For Products, Categoriees..."
                  required
                />
              </label>
              <div className="validator-hint hidden">
                Enter valid email address
              </div>
            </div>
            <button className="btn btn-primary join-item">Search</button>
          </div>
        </div>
        <div>
          <button className="btn btn-primary text-white">
            Watch All Products
          </button>
          <button className="btn text-primary ml-4">Post an Product</button>
        </div>
      </div>
      <h1 className="text-xl md:text-3xl font-bold text-center mt-20 mb-4">
        Recent <span className="text-primary">Products</span>
      </h1>
      <Suspense
        fallback={
          <div>
            <h1 className="text-center text-2xl text-primary font-bold">
              Loading...
            </h1>
          </div>
        }
      >
        <LatestProducts LatestProduct={LatestProduct} />
      </Suspense>
    </div>
  );
};

export default Home;
