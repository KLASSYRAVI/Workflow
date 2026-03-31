import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import OrderCreation from './components/OrderCreation';
import InventoryStatus from './components/InventoryStatus';
import OrdersHistory from './components/OrdersHistory';
import Notifications from './components/Notifications';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-textMain flex">
        <Navbar />
        <main className="flex-1 p-8 ml-64 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create-order" element={<OrderCreation />} />
            <Route path="/inventory" element={<InventoryStatus />} />
            <Route path="/orders" element={<OrdersHistory />} />
            <Route path="/notifications" element={<Notifications />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
