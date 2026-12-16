import { use } from "react";
import { Link, NavLink } from "react-router";
import { FaLeaf } from "react-icons/fa";
import { AuthContext } from "../../contexts/AuthContext";

const Navbar = () => {
  const { user, role, signOutUser } = use(AuthContext);

  const handleSignOut = () => {
    signOutUser().catch((error) => console.error(error));
  };
  const links = (
    <>
      <li className="text-[#065F46] font-bold">
        <NavLink to="/">Home</NavLink>
      </li>
      <li className="text-[#065F46] font-bold">
        <NavLink to="/allCrops">All Crops</NavLink>
      </li>

      {role === "farmer" && (
        <>
        <li>
          <NavLink className="text-[#065F46] font-bold" to="/myCrops">
            My Crops
          </NavLink>
        </li>
        <li>
          <NavLink className="text-[#065F46] font-bold" to="/createACrop">
            Create A Crop
          </NavLink>
        </li>
        </>
      )}
      {role === "bidder" && (
        <>
        <li>
          <NavLink className="text-[#065F46] font-bold" to="/myBids">
            My Bids
          </NavLink>
        </li>
        </>
      )}
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <FaLeaf className="text-[#16A34A] text-3xl"></FaLeaf>
          </div>

          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-3xl text-[#065F46]/100 font-inter">
          Krishi<span className="text-[#16A34A]">Link</span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        {role && <span className="badge badge-accent mr-3">{role}</span>}
        {user ? (
          <button
            type="button"
            onClick={handleSignOut}
            className="btn btn-secondary"
          >
            SignOut
          </button>
        ) : (
          <Link to="/register" className="btn btn-secondary">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
