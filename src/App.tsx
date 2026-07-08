import { ProductCard } from './components/ProductCard';
import './App.css';
import laptopImg from './assets/labtop.png';
import phoneImg from './assets/iphone-17.png';
import tabletImg from './assets/tablet.png';
import headphonesImg from './assets/head.png';
import smartwatchImg from './assets/Smart-Watch.png';
import cameraImg from './assets/camera.png';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

function App() {
  const products: Product[] = [
    { id: 1, name: 'Laptop', price: 1000, image: laptopImg },
    { id: 2, name: 'Phone', price: 500, image: phoneImg },
    { id: 3, name: 'Tablet', price: 300, image: tabletImg },
    { id: 4, name: 'Headphones', price: 150, image: headphonesImg },
    { id: 5, name: 'Smart Watch', price: 200, image: smartwatchImg },
    { id: 6, name: 'Camera', price: 800, image: cameraImg },
  ];

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>🛍️ Merkato Store</h1>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;