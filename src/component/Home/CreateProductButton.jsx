import { useRef } from "react";

const CreateProductButton = () => {
  const productModelRef = useRef(null);

  const handleProductCreate = () => {
    productModelRef.current.showModal();
  };

  const handleOnSubmit = () => {
    console.log("create");
  };

  return (
    <div>
      <button className="btn" onClick={handleProductCreate}>
        open modal
      </button>

      <dialog ref={productModelRef} className="modal">
        <div className="modal-box">
          <form onSubmit={handleOnSubmit}>
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input w-full"
                placeholder="Enter your name"
              />

              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input w-full"
                placeholder="Enter your email"
              />

              <label className="label">Product Title</label>
              <input
                type="text"
                name="title"
                className="input w-full"
                placeholder="Enter product title"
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
          <h3 className="font-bold text-lg">Hello!</h3>
          <p className="py-4">Press ESC key or click on ✕ button to close</p>
        </div>
      </dialog>
    </div>
  );
};

export default CreateProductButton;
