import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import RoomDetail from './pages/RoomDetail';
import Experience from './pages/Experience';
import Heritage from './pages/Heritage';
import Stories from './pages/Stories';
import Reservations from './pages/Reservations';
import Confirmation from './pages/Confirmation';

export default function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/rooms/:slug" element={<RoomDetail />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/heritage" element={<Heritage />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/confirmation/:id" element={<Confirmation />} />
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  );
}



