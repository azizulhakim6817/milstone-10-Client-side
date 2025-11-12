import { useLoaderData, Link } from "react-router";
import { useRef, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import { useEffect } from "react";
import { useState } from "react";

const ProductDetails = () => {
  const { user } = useContext(AuthContext);
  const [bids, setBids] = useState([]);
  //console.log("Products", bids);

  const product = useLoaderData();
  const { _id: productId, price_max, price_min, title, status } = product;

  const bidModuleRef = useRef(null);

  useEffect(() => {
    fetch(`http://localhost:3000/product/bids/${productId}`, {
      headers: { authorization: `Bearer ${user.accessToken}` },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Bids for this product", data);
        setBids(data);
      });
  }, [productId]);

  const handleBidModalOpen = () => {
    bidModuleRef.current.showModal();
  };

  const handleBidSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;

    const newProduct = {
      product: productId,
      buyer_name: name,
      buyer_email: email,
      buyer_image: user?.photoURL,
      bid_price: bid,
      status: "pending",
    };

    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("✅ Bid Submitted:", data);
        if (data.insertedId) {
          bidModuleRef.current.close();
          Swal.fire({
            position: "top-center",
            icon: "success",
            title: "Your Bid has been placed",
            showConfirmButton: false,
            timer: 1500,
          });
          newProduct._id = data.insertedId;
          const newBids = [...bids, newProduct];
          newBids.sort((a, b) => a.bid_price - b.bid_price);
          setBids(newBids);
        }
      });
  };

  return (
    <div>
      <div className="mt-12">
        <div className="w-4/12 mx-auto card bg-base-100 shadow-sm">
          <figure className="p-4">
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes"
              className="rounded-xl"
            />
          </figure>
          <div className="card-body">
            <p className="bg-gray-100 w-16 px-2 rounded-md">{status}</p>
            <h2 className="card-title">{title}</h2>
            <p>
              Price : ${price_min}-{price_max}
            </p>
            <div className="card-action bg-primary text-center w-full py-2">
              <Link
                className="bg-primary text-white"
                onClick={handleBidModalOpen}
              >
                I want to Buy this Product
              </Link>
            </div>
          </div>
        </div>
      </div>

      <dialog ref={bidModuleRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Give the best offer!</h3>
          <p className="py-4">Offer something seller can not resist</p>
          <form onSubmit={handleBidSubmit}>
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input w-full"
                defaultValue={user?.displayName}
                readOnly
              />

              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input w-full"
                defaultValue={user?.email}
                readOnly
              />

              <label className="label">Bid Amount</label>
              <input
                type="text"
                name="bid"
                className="input w-full"
                placeholder="Your Bid"
                required
              />

              <button className="btn btn-primary mt-4">Place your bid</button>
            </fieldset>
          </form>

          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>

      {/* all bids------- */}

      <div>
        <h1 className="text-2xl font-bold mt-4">
          Bids For This Products : (<span>{bids.length})</span>
        </h1>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL No.</th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* table row 1 */}
              {bids.map((bid, index) => (
                <tr key={bid._id}>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.buyer_email}</td>
                  <td>{bid.bid_price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
