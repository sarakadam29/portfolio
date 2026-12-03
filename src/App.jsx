import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<HomePage initialSection="about" />} />
        <Route path="/work" element={<HomePage initialSection="work" />} />
        <Route path="/contact" element={<HomePage initialSection="contact" />} />
      </Routes>
    </BrowserRouter>
  );
}
