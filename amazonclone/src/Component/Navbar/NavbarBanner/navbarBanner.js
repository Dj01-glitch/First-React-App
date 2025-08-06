import React from 'react';
import './navbarBanner.css';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router-dom';

const NavbarBanner = () => {
  const navigate = useNavigate();

  const options = [
    { name: "ALL" },
    { name: "Fresh", category: "groceries" },
    { name: "Best Sellers", category: "best sellers" },
    { name: "Today's Deals", category: "today's deals" },
    { name: "Mobiles", category: "mobiles" },
    { name: "Electronics", category: "elecronics" }, // corrected spelling
    { name: "Luxury", category: "luxury" },
    { name: "Fashion", category: "fashion" },
    { name: "Home & Kitchen", category: "home" }
  ];

  const handleClick = (category) => {
    if (category) {
      navigate('/products', { state: { category } });
    } else {
      navigate('/products'); // for "ALL"
    }
  };

  return (
    <div className="navbarBanner">
      <div className="navbarBannerOptionsLeft">
        <div className="optionsNavbarBanner">
        </div>
        {options.map((item, index) => (
          <div
            key={index}
            className="optionsNavbarBanner"
            onClick={() => handleClick(item.category)}
          >
            <div className="allOptionsNavbarBanner">{item.name}</div>
          </div>
        ))}
      </div>
      <div className="navbarBannerRightSide">
        <img
          src="https://f.media-amazon.com/images/G/31/img19/SiddMiniTV/26MayHero/SWM_400x391._CB557661637_.jpg"
          alt="amazonPrime Logo"
        />
      </div>
    </div>
  );
};

export default NavbarBanner;
