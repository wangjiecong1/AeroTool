import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Landing from '../pages/Landing';
import Welcome from '../pages/Welcome';
import Tools from '../pages/Tools';
import ServerTest from '../pages/ServerTest';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/server-test" element={<ServerTest />} />
      <Route path="/tools/:toolId" element={<Tools />} />
    </Routes>
  );
}
