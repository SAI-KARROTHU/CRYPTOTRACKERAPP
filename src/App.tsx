import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import CoinDetail from './pages/CoinDetail';
import Watchlist from './pages/Watchlist';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Routes with Layout (can be public or protected) */}
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/coin/:id" element={<Layout><CoinDetail /></Layout>} />
      
      {/* Protected Routes */}
      <Route
        path="/watchlist"
        element={
          <Layout>
            <ProtectedRoute>
              <Watchlist />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path="/profile"
        element={
          <Layout>
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path="/settings"
        element={
          <Layout>
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
