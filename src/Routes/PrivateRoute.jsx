import { Navigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

// role is optional: "farmer" or "bidder"
const PrivateRoute = ({ children, role }) => {
  const { user, loading, role: userRole } = useAuth();
  const location = useLocation();

  if (loading) {
    return <span className="loading loading-spinner text-success"></span>;
  }
  if (!user) {
    return <Navigate state={location.pathname} to="/register"></Navigate>;
  }
  if (role && userRole !== role) {
    return (
      <p className="text-center text-error font-bold my-16">
        Only a {role} can open this page.
      </p>
    );
  }
  return children;
};

export default PrivateRoute;
