import { Suspense } from "react";
import LatestProducts from "./../LatestProducts/LatestProducts";
import { useRef } from "react";

const LatestProduct = fetch(`http://localhost:3000/latest-products`).then(
  (res) => res.json()
);

const Home = () => {
  const productModelRef = useRef(null);

  const handleProductCreate = () => {
    productModelRef.current.showModal();
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const product = {
      name: form.name.value,
      email: form.email.value,
      title: form.title.value,
      price_min: form.price_min.value,
      price_max: form.price_max.value,
      category: form.category.value,
      location: form.location.value,
      condition: form.condition.value,
      usage: form.usage.value,
      description: form.description.value,
      seller_contact: form.seller_contact.value,
      image: form.image.value,
    };

    fetch("http://localhost:3000/product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Product created:", data);
        productModelRef.current.close();
      })
      .catch((err) => console.error(err));
  };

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
        {/* popup section input/button */}
        <div>
          <dialog ref={productModelRef} className="modal">
            <div className="modal-box">
              <form onSubmit={handleOnSubmit}>
                <fieldset className="fieldset">
                  <label className="label">Product Title</label>
                  <input
                    type="text"
                    name="title"
                    className="input w-full"
                    placeholder="Enter product title"
                  />

                  <label className="label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="input w-full"
                    placeholder="Enter your email"
                  />

                  <label className="label">Product Image</label>
                  <input
                    type="text"
                    name="image"
                    className="input w-full"
                    placeholder="image..."
                  />

                  <label className="label">Price Range</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      name="price_min"
                      className="input w-full"
                      placeholder="Min price"
                    />
                    <input
                      type="number"
                      name="price_max"
                      className="input w-full"
                      placeholder="Max price"
                    />
                  </div>

                  <label className="label">Category</label>
                  <input
                    type="text"
                    name="category"
                    className="input w-full"
                    placeholder="e.g. Electronics, Furniture"
                  />

                  <label className="label">Location</label>
                  <input
                    type="text"
                    name="location"
                    className="input w-full"
                    placeholder="Enter city or area"
                  />

                  <label className="label">Condition</label>
                  <input
                    type="text"
                    name="condition"
                    className="input w-full"
                    placeholder="fresh / used"
                  />

                  <label className="label">Usage</label>
                  <input
                    type="text"
                    name="usage"
                    className="input w-full"
                    placeholder="e.g. 6 months old"
                  />

                  <label className="label">Description</label>
                  <textarea
                    name="description"
                    className="textarea w-full"
                    placeholder="Enter full product details"
                  ></textarea>

                  <label className="label">Seller Contact</label>
                  <input
                    type="text"
                    name="seller_contact"
                    className="input w-full"
                    placeholder="Enter phone or contact number"
                  />

                  <button className="btn btn-primary mt-4 w-full">
                    Submit Product
                  </button>
                </fieldset>
              </form>
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                  ✕
                </button>
              </form>
            </div>
          </dialog>
        </div>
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
      <div className="mb-4 mt-10 flex justify-between gap-4">
        <p></p>
        <h1 className="text-xl md:text-3xl font-bold ">
          Recent <span className="text-primary">Products</span>
        </h1>
        {/* create pruduct button  */}
        <button className="btn btn-primary" onClick={handleProductCreate}>
          Create product
        </button>
      </div>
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
