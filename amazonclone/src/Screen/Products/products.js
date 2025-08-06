import React, { useEffect, useState } from 'react';
import './products.css';
import productData from './products.json';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/actions/actions';

const Products = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const [filteredProducts, setFilteredProducts] = useState([]);

  const selectedCategory = location?.state?.category || "all";
  const normalizedCategory = selectedCategory.toLowerCase();

  const allProducts = Array.isArray(productData.product) ? productData.product : [];

  // 🔁 useEffect to update products on category change
  useEffect(() => {
  if (normalizedCategory === "all" || normalizedCategory === "") {
    setFilteredProducts(allProducts);
  } else {
    const filtered = allProducts.filter(
      item => item.category?.toLowerCase() === normalizedCategory
    );
    setFilteredProducts(filtered);
  }
}, [normalizedCategory]);
 // ✅ Include allProducts in dependency array

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="productPage">
      <div className="productsPageMain">
        {/* Left Sidebar */}
        <div className="productsPageMainLeftCategory">
          <p className="productsPageMainLeftCategoryTitle">Category</p>
          <div className="productsPageMainLeftCategoryContent">
            <p className="productsPageMainLeftCategoryContentSub">{selectedCategory}</p>
          </div>
        </div>

        {/* Right Product Grid */}
        <div className="productsPageMainRight">
          <div className="productsPageMainRightTopBanner">
            Showing results for category: <span className="productsPageMainRightTopBannerSpan">{selectedCategory}</span>
          </div>

          <div className="itemsImageProductPage">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <div key={item.id} className="itemsImageProductPageOne">
                  <div className="imgBloCkitemsImageProductPageOne">
                    <img src={item.imageUrl} alt={item.name} className="productImageProduct" />
                  </div>
                  <div className="productNameProduc">
                    <div className="productNameProductRating">
                      <h3>{item.name}</h3>
                    </div>
                    <div className="priceProductDetailPage">
                      <span className="currencyText">₹</span>
                      <span className="rateHomeDetail">{item.price.toLocaleString()}</span>
                    </div>
                    <div className="offProductPage">Inclusive of all taxes</div>
                    <div className="freeDeliveryHomepage">Free Delivery</div>
                    <div className="fewleft">Only {item.quantity} left in stock!</div>
                    <div
                      className="addtobasketBtn"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Basket
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No products available in this category.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
