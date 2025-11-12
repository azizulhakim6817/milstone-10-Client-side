import { use } from "react";
import { Navigate, useLocation } from "react-router";

import { AuthContext } from "../src/context/AuthContext";

const PrivateRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <div>
        <span className="loading loading-spinner loading-xs"></span>
      </div>
    );
  }

  if (user) {
    return children;
  }

  return (
    <div>
      <h1>Hello</h1>
      <Navigate state={location?.pathname} to="/register"></Navigate>
    </div>
  );
};

export default PrivateRoute;
