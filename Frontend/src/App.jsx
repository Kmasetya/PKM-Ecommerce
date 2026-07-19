import { Switch, Route } from 'wouter';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './page/Home';
import Products from './page/Products';
import Contact from './page/Contact';
import Login from './page/Login';
import Register from './page/register';
import Cart from './page/Cart';
import Profil from './page/profil';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/products" component={Products} />
            <Route path="/contact" component={Contact} />
            <Route path="/login" component={Login} />
            <Route path="/register" component={Register} />
            <Route path="/cart" component={Cart} />
            <Route path="/profil" component={Profil} />
          </Switch>
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
