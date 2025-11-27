import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function Navbar() {
  const navigate = useNavigate();
  const { totalItems, totalPrice } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `btn btn-ghost btn-sm normal-case ${
      isActive ? "text-primary font-semibold" : "text-base-content/80"
    }`;

  const cartLabel =
    totalItems > 0 ? `Cart (${totalItems})` : "Cart";

  const formattedTotal =
    totalPrice > 0
      ? `₹${totalPrice.toLocaleString("en-IN")}`
      : null;

  const handleSignIn = () => navigate("/auth/login");
  const handleLogout = () => {
    logout();
    navigate("/store");
  };

  return (
    <div className="navbar bg-base-100 border-b border-base-300">
      {/* Left: logo */}
      <div className="navbar-start">
        <Link to="/store" className="btn btn-ghost normal-case text-lg font-bold">
          <span className="mr-2 rounded-lg bg-primary text-primary-content w-8 h-8 flex items-center justify-center">
            CP
          </span>
          CommercePro
        </Link>
      </div>

      {/* Center: nav links */}
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          <li>
            <NavLink to="/store" className={navLinkClass}>
              Store
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin" className={navLinkClass}>
              Admin
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={navLinkClass}>
              {cartLabel}
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Right: cart total + auth */}
      <div className="navbar-end gap-2">
        {formattedTotal && (
          <span className="text-[11px] text-primary">{formattedTotal}</span>
        )}

        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <div className="badge badge-outline badge-sm py-2">
              {user?.name}
              {isAdmin && (
                <span className="ml-1 text-[10px] text-primary">(Admin)</span>
              )}
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-xs"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            className="btn btn-ghost btn-sm"
            type="button"
            onClick={handleSignIn}
          >
            Sign In
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;
