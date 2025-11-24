
import React, { useState } from "react";
import Categories from "../data/Categories";
import "./Navbar.css";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const handleMouseEnter = (catId) => {
    setActiveMenu(catId);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const categoryList = [
    { id: "WomenEthnic", name: "Women Ethnic" },
    { id: "WomenWestern", name: "Women Western" },
    { id: "Men", name: "Men" },
    { id: "Kids", name: "Kids" },
    { id: "HomeAndKitchen", name: "Home & Kitchen" },
    { id: "BeautyHealth", name: "Beauty & Health" },
    { id: "JewelleryAccessories", name: "Jewellery & Accessories" },
    { id: "BagsFootwear", name: "Bags & Footwear" },
    { id: "Electronics", name: "Electronics" },
  ];

  return (
    <nav className="navbar">
      <ul className="nav-list">
        {categoryList.map((cat) => (
          <li
            key={cat.id}
            onMouseEnter={() => handleMouseEnter(cat.id)}
            onMouseLeave={handleMouseLeave}
          >
            {cat.name}
            {activeMenu === cat.id && Categories[cat.id] && (
              <div className="submenu">
                <div className="submenu-content">
                  {Categories[cat.id].map((section) => (
                    <div key={section.heading} className="submenu-column">
                      <h4>{section.heading}</h4>
                      {section.data.map((item) => (
                        <p key={item}>{item}</p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;



