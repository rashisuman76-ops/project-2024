import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './Pages/Home';
import Login from './Pages/Login';
import Register from './Pages/Register';
import ClientHomepage from './Pages/ClientHomepage';
import EditProfile from './Pages/EditProfile';
import Profile from './Pages/Profile';
import ChangePassword from './Pages/ChangePassword';
import Dashboard from './Pages/Dashboard';
import Layout from './Component/Shared/Layout';
import Contact from './Pages/Contact';
import Gallery from './Pages/Gallery';
import About from './Pages/About';
import Otppg from './Pages/Otppg';
import VerifyOtp from './Pages/VerifyOtp';
import Chat from './Pages/Chat/Chat';
import Vision from './Pages/Vision';
import ViewDetails from './Pages/ViewDetails';
import Cookies from 'js-cookie';

const App = () => {
  // Retrieve the userid from the cookie
  const userid = Cookies.get('userid');
  console.log(userid + "appjs")
  // Redirect to Login page if userid is not available in cookie


  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="/EditProfile" element={<EditProfile />} />
            <Route path="/ChangePassword" element={<ChangePassword />} />
            
          </Route>
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/clienthomepage" element={<ClientHomepage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
