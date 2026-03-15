import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import FlashSaleList from './pages/FlashSaleList';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <header className="App-header">
          <Routes>
            <Route path="/" element={<FlashSaleList />} />
            <Route path="/product-detail/:id" element={<ProductDetail />} />
          </Routes>
        </header>
      </BrowserRouter>
    </div>
  );
}

export default App;
