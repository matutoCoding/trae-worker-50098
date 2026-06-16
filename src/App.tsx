import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import Dashboard from '@/pages/Dashboard';
import Members from '@/pages/Members';
import Certifications from '@/pages/Certifications';
import Equipment from '@/pages/Equipment';
import Trips from '@/pages/Trips';
import Filling from '@/pages/Filling';
import DiveLogs from '@/pages/DiveLogs';
import Safety from '@/pages/Safety';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/filling" element={<Filling />} />
          <Route path="/divelogs" element={<DiveLogs />} />
          <Route path="/safety" element={<Safety />} />
        </Route>
      </Routes>
    </Router>
  );
}
