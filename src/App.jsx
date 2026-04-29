import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from './components/Layout/Home';
import UserLayout from './components/Layout/UserLayout';
import ReacentLeads from './components/Pages/ReacentLeads';
import UploadData from './components/Services/UploadData';
import SearchData from './components/Pages/SearchData';
import DownloadData from './components/Services/DownloadData';
import Login from './components/Pages/LoginPage'; // Login page import karein
import ProtectedRoute from './ProtectedRoutes'; // Guard import karein
import Register from './components/Pages/Register';
import Settings from './components/Pages/Setting';
import UnknownPage from './components/Common/UnknownPage';

const About = () => <h1>This is the About Page.</h1>;
const Profile = () => <h1>This is the Profile Page.</h1>;
const NotFound = () => <h1>404 Page Not Found</h1>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Public Route: Sirf Login page khulla rahega */}
        <Route path="/login" element={<Login />} />
        <Route path="/force/admin/register" element={<Register />} />

        {/* 2. Protected Routes: UserLayout ke andar jo bhi hai, sab lock hai */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/recent-leads" element={<ReacentLeads />} />
          <Route path="/upload" element={<UploadData />} />
          <Route path="/search" element={<SearchData />} />
          <Route path="/download" element={<DownloadData />} />
        </Route>

        {/* 3. Catch-all: Agar kuch na mile toh NotFound ya Login */}
        <Route path="*" element={<UnknownPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;