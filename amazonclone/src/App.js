import './App.css';
import Navbar from './Component/Navbar/navbar';
import HomeScreen from './Screen/HomeScreen/homeScreen';
import { Routes,Route } from 'react-router-dom';
import Products from './Screen/Products/products';
import Footer from './Component/Footer/footer';
import Cart from './Screen/Cart/cart';
import Checkout from './Screen/Checkout/checkout'
import Login from './login';
import Signup from './Signup';
import Payment from './Component/Payment/payment';
import ProfilePage from './Screen/Profile/profile';
function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
         <Route path="/" element={<Signup />} />
      <Route path="/home" element={<HomeScreen />} />
      <Route path="/login" element={<Login />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment/>} />
        <Route path="/profile" element={<ProfilePage/>}/>
      </Routes>
      <Footer/>
      
    </div>
  );
}

export default App;