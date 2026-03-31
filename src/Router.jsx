import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import InfoPage from './InfoPage';

const Router = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/info" element={<InfoPage />} />
    </Routes>
  </BrowserRouter>
);

export default Router;
