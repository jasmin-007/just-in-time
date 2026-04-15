import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import WatchDetails from './pages/WatchDetails';
import Checkout from './pages/Checkout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch-details" element={<WatchDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/titan-watches-animated.html" element={<Home />} />
        <Route path="/watch-details.html" element={<WatchDetails />} />
        <Route path="/checkout.html" element={<Checkout />} />
      </Routes>
    </Router>
  );
}

export default App;
