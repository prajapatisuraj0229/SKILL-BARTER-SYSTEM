import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Users from './pages/Users';
import Skills from './pages/Skills';
import Requests from './pages/Requests';
import Matches from './pages/Matches';
import Transactions from './pages/Transactions';
import Ratings from './pages/Ratings';
import Leaderboard from './pages/Leaderboard';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="users" element={<Users />} />
          <Route path="skills" element={<Skills />} />
          <Route path="requests" element={<Requests />} />
          <Route path="matches" element={<Matches />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="ratings" element={<Ratings />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="admin" element={<Admin />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
