import React from 'react';

import { BrowserRouter, Routes, Route } from 'react-router';

import Home from './Home';
import Layout from './Layout';
import AboutUs from './AboutUS.jsx';
import OtherInfo from './Otherinfo';
import Unknown from './Unknown.jsx';
function Router_Example() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about-us" element={<AboutUs />} />
          <Route path="faq" element={<OtherInfo />} />
          <Route path="*" element={<Home />} />
          <Route path="404" element={<Unknown />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Router_Example;
