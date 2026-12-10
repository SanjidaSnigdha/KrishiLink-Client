
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#064E3B] text-white mt-16">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Section */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              🌿 KrishiLink
            </h2>

            <p className="text-green-100 leading-7 text-sm">
              Connecting farmers and buyers through a
              smarter agricultural marketplace. Grow
              together with KrishiLink.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-green-100 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/allCrops" className="hover:text-white transition">
                  All Crops
                </Link>
              </li>

              <li>
                <Link to="/register" className="hover:text-white transition">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Explore
            </h3>

            <ul className="space-y-3 text-green-100 text-sm">
              <li>
                <Link to="/allCrops" className="hover:text-white transition">
                  Agricultural Products
                </Link>
              </li>

              <li>
                <Link to="/allCrops" className="hover:text-white transition">
                  Browse Crops
                </Link>
              </li>

              <li>
                <Link to="/register" className="hover:text-white transition">
                  Join KrishiLink
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              About KrishiLink
            </h3>

            <p className="text-green-100 text-sm leading-7">
              Our goal is to make agricultural trading
              easier by bringing farmers and buyers
              together on one platform.
            </p>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-green-700 mt-12 pt-6
                        flex flex-col md:flex-row
                        justify-between items-center gap-4">

          <p className="text-green-100 text-sm text-center">
            © {new Date().getFullYear()} KrishiLink.
            All rights reserved.
          </p>

          <p className="text-green-200 text-sm">
            Growing Together 🌱
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
