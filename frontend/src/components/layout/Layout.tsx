import { Menu, ShoppingBag, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
export function Layout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { count } = useCart();
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">
          <span className="brand-mark">♨</span>
          <span>
            <b>Foodie</b>
            <small>Good Food. A Happier You.</small>
          </span>
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/restaurants">Restaurants</NavLink>
          {user && <NavLink to="/orders">Orders</NavLink>}
          {user?.role === 'ADMIN' && <NavLink to="/admin">Admin</NavLink>}
        </nav>
        <div className="header-actions">
          <Link to="/cart" className="icon-button" aria-label={`Cart with ${count} items`}>
            <ShoppingBag />
            <span>{count}</span>
          </Link>
          {user ? (
            <button className="user-pill" onClick={logout}>
              <UserRound /> {user.name.split(' ')[0]} · Logout
            </button>
          ) : (
            <Link className="btn btn-outline" to="/login">
              Sign in
            </Link>
          )}
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="brand light">
          <span className="brand-mark">♨</span>
          <span>
            <b>Foodie</b>
            <small>Good Food. A Happier You.</small>
          </span>
        </div>
        <p>Fresh food, trusted restaurants, delivered with care.</p>
        <p>© 2026 Foodie · Academic demo</p>
      </footer>
    </>
  );
}
