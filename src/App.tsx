import { RouterProvider, useRouter, Link } from './router/Router';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Cart } from './pages/Cart';

function NotFound() {
  return (
    <div className="container product-not-found">
      <h1>This row of the market doesn't exist.</h1>
      <p>The page you're looking for wandered off. Let's get you back to the stalls.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}

function Pages() {
  const { segments } = useRouter();
  const [root] = segments;

  switch (root) {
    case undefined:
      return <Home />;
    case 'shop':
      return <Shop />;
    case 'product':
      return <ProductDetail />;
    case 'about':
      return <About />;
    case 'contact':
      return <Contact />;
    case 'cart':
      return <Cart />;
    default:
      return <NotFound />;
  }
}

function AppShell() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Pages />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </RouterProvider>
  );
}

export default App;
