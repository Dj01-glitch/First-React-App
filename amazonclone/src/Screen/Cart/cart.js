import React, { useState, useEffect } from 'react';
import './cart.css';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../../redux/actions/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [cartItem, setCartItem] = useState([]);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate subtotal
  const subtotal = cartItems.reduce((total, item) => total + item.price, 0);

  useEffect(() => {
    setCartItem(cartItems);
  }, [cartItems]);

  const handleRemoveFromCart = (id) => {
    toast.error('Item Removed From Cart', {
      position: 'bottom-right',
    });
    dispatch(removeFromCart(id));
  };

  return (
    <div className="cart">
      <div className="topLeftCart">
        <div className="topLeftCartTitle">Shopping Cart</div>
        <div className="desellectAllCart">Deselect all items</div>
        <div className="cartPriceTextDivider">Price</div>

        <div className="cartItemsDiv">
          {cartItem.map((item, index) => (
            <div className="cartItemBlock" key={item.id}>
              <div className="cartItemLeftBlock">
                <div className="cartItemLeftBlockImage">
                  <img className="cartItemLeftBlockImg" src={item.imageUrl} alt={item.name} />
                </div>
                <div className="cartItemLeftBlockDetails">
                  <div className="cartItemProductName">{item.name}</div>
                  <div className="inStockCart">In stock</div>
                  <div className="elgFreeShp">Eligible for Free Shipping</div>
                  <div className="amazonFullFilledImage">
                    <img
                      className="fullfillImg"
                      src="https://m.media-amazon.com/images/G/31/marketing/fba/fba-badge_18px._CB485936079_.png"
                      alt="fulfilled"
                    />
                  </div>
                  <div className="removeFromCart" onClick={() => handleRemoveFromCart(item.id)}>
                    Remove from Basket
                  </div>
                </div>
              </div>

              <div className="cartItemRightBlock">Rs {item.price}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="topRightCart">
        <div className="subTotalTitle">
          Subtotal ({cartItem.length} items):{' '}
          <span className="subTotalTitleSpan">Rs {subtotal}</span>
        </div>
        <div className="giftAddto">
          <input type="checkbox" />
          <div>This order contains a gift</div>
        </div>
        <Link to="/checkout">
          <button className="checkoutButton">Proceed to Checkout</button>
        </Link>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Cart;
