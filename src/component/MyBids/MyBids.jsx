import { use, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = use(AuthContext);
  console.log(user);

  const [bids, setBids] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/bids?email=${user?.email}`, {
        headers: {
          authorization: `Bearer ${user?.accessToken}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
          setBids(data);
        });
    }
  }, [user]);

  const handleDeleteBid = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids-delete/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("Bid is deleted", data);
            if (data?.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your bid has been deleted.",
                icon: "success",
              });
              const remainigBids = bids.filter((bid) => bid?._id !== _id);
              setBids(remainigBids);
            }
          });
      }
    });
  };

  return (
    <div>
      <h1 className="mt-8 text-center font-bold text-2xl">
        My-Bids : ({bids?.length})
      </h1>
      {
        <div>
          <h1 className="text-2xl font-bold mt-4">
            Bids For This Products : (<span>{bids?.length})</span>
          </h1>
          <div className="overflow-x-auto">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  <th>SL No.</th>
                  <th>Product</th>
                  <th>Seller</th>
                  <th>Bid Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* table row 1 */}
                {bids?.map((bid, index) => (
                  <tr key={bid?._id}>
                    <th>{index + 1}</th>
                    <td>{bid?.buyer_email}</td>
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
                          <div className="font-bold">{bid?.buyer_name}</div>
                          <div className="text-sm opacity-50">
                            United States
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>{bid?.bid_price}</td>
                    <td>
                      {bid.status === "pending" ? (
                        <div className="badge badge-warning">{bid?.status}</div>
                      ) : (
                        <div className="badge badge-success">{bid?.status}</div>
                      )}
                    </td>
                    <th>
                      <button
                        onClick={() => handleDeleteBid(bid?._id)}
                        className="btn font-bold btn-xs text-red-500"
                      >
                        Reject Offer
                      </button>
                    </th>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>
  );
};

export default MyBids;
