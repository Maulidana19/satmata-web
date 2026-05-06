import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import About from './pages/About';
import Basic from './pages/Basic';
import Plus from './pages/Plus';
import Ultra from './pages/Ultra';
import Profile from './pages/Profile';
import Login from './pages/Login';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<About />} />
          <Route path="basic" element={<Basic />} />
          <Route path="plus" element={<Plus />} />
          <Route path="ultra" element={<Ultra />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
