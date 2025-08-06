import React from 'react';
import './navbarBelt.css';
import amazonLogo from '../../../Assets/amazonLogo.png';
import india from '../../../Assets/india.png';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const NavbarBelt = () => {
  // Fetch cart, name, and photo from Redux
  const { items, name, photo, city, zip } = useSelector((state) => state.cart);

  return (
    <div className='navbarBelt'>
      {/* LEFT SECTION */}
      <div className="leftNavBelt">
        <Link to='/' className="leftNavBeltLogo">
          <img className='amazonLogoNavbar' src={amazonLogo} alt='amazonLogo' />
          <span className='navbar_inLogo'>.in</span>
        </Link>
        <div className="navbarBeltLocation">
          <div className="navbarBeltLocationImg">
            <MyLocationIcon className="navbarBeltLocationImgIcon" sx={{ fontSize: "22px" }} />
          </div>
        </div>
        <div className="navbarBeltLocationPlace">
          <div className="navbarBeltLocationTop">Delivering to {city || "Your City"}</div>
          <div className="navbarBeltLocationTop">{zip || "Pincode"}</div>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="navbarBeltSearchBox">
        <div className="navbarBeltSearchDiv">
          <div className="navbarBeltSearchBoxAll">
            <div className="navbarBeltSearchBoxAllText">All</div>
            <ArrowDropDownOutlinedIcon sx={{ fontSize: "20px" }} />
          </div>
          <input type='text' className='navbarBeltInputSearchBox' placeholder='Search products' />
          <div className='searchIconNavbarBelt'>
            <SearchIcon sx={{ fontSize: "26px" }} className='searchIconNavbarBeltIcon' />
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="rightSideNavbarBelt">
        <div className="indianFlagCode">
          <img src={india} className='indiaFlag' alt="flag" />
          <div className='indiaCodeNavbarBelt'>
            EN <ArrowDropDownOutlinedIcon sx={{ fontSize: 16, marginTop: 1, marginLeft: -0.4 }} />
          </div>
        </div>

        {/* PROFILE WITH SMALL CIRCLE PHOTO */}
        <Link to='/profile' className="helloSignInNavbaeBelt profileWithImage">
          <div className="helloSignInText">
            <div className="helloSignInNavbaeBeltText">
              Hello, {name || "User"}
            </div>
            <div className="indiaCodeNavbarBelt">Accounts & Lists</div>
          </div>
          {photo ? (
            <img src={photo} alt="Profile" className="navbarProfileSmall" />
          ) : (
            <div className="navbarDefaultSmall">U</div>
          )}
        </Link>

        {/* RETURNS & ORDERS */}
        <div className="helloSignInNavbaeBelt">
          <div className="helloSignInNavbaeBeltText">Returns</div>
          <div className="indiaCodeNavbarBelt">& Orders</div>
        </div>

        {/* CART */}
        <Link to='/cart' className="helloSignInNavbaeBelt">
          <span className='cartItemNumberNavbarBelt'>{items.length}</span>
          <div className="helloTopNavbarBelt">
            <ShoppingCartOutlinedIcon /> <span className='cartTitle'>Cart</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default NavbarBelt;
