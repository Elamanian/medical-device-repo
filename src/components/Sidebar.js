import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaBoxes, FaTruck, FaShoppingCart } from 'react-icons/fa';

function Sidebar() {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', icon: <FaTachometerAlt />, path: '/' },
    { name: 'Equipment', icon: <FaBoxes />, path: '/equipment' },
    { name: 'Suppliers', icon: <FaTruck />, path: '/suppliers' },
    { name: 'Orders', icon: <FaShoppingCart />, path: '/orders' },
  ];

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">MEIMS</h2>
      <ul>
        {menuItems.map(item => (
          <li key={item.name} className={location.pathname === item.path ? 'active' : ''}>
            <Link to={item.path}>
              {item.icon}
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
