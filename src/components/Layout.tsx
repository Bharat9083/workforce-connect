import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm">
        <nav className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">ManpowerPro</h1>
        </nav>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="bg-gray-50 border-t">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          © 2026 ManpowerPro. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
