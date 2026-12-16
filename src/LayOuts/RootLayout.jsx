import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import RoleModal from "../components/RoleModal/RoleModal";
import useAuth from "../hooks/useAuth";

const RootLayout = () => {
  const { profileError, retryProfile } = useAuth();
  return (
    <div className="w-11/12 mx-auto border-[#E2E8F0] border-2">
      <Navbar></Navbar>
      {profileError && (
        <div className="alert alert-error m-4">
          <span>Could not load your account: {profileError}</span>
          <button className="btn btn-sm" onClick={retryProfile}>
            Try again
          </button>
        </div>
      )}
      <Outlet></Outlet>
      <Footer></Footer>
      <RoleModal></RoleModal>
    </div>
  );
};

export default RootLayout;
