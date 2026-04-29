import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/register`, { username, password });
      alert("Registration Successful! Now Login.");
      navigate('/login'); // Register ke baad login page par bhej do
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded-3xl shadow-lg w-96">
        <h2 className="text-2xl font-black mb-6 text-center">Create Admin</h2>
        <input 
          type="text" placeholder="Username" 
          className="w-full p-3 mb-4 border rounded-xl"
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          type="password" placeholder="Password" 
          className="w-full p-3 mb-6 border rounded-xl"
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700">
          REGISTER ADMIN
        </button>
      </form>
    </div>
  );
};

export default Register;