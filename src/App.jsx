import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import EatTogether from './components/EatTogether';
// import FriendInfo from './components/FriendInfo';
import SystemConfig from '../src/module/SystemConfig/List';
import ApprovalRequest from './module/ApprovalRequest';
import UserManager from '../src/module/UserManager';
import PaymentMealDiffPrice from './components/PaymentMealDiffPrice';
import ProtectedRoute from './components/ProtectedRoute';
import PublicLayout from "./hocs/PublicLayout";
import PrivateLayout from "./hocs/PrivateLayout";
import MemberInfoInRoom from './module/MemberInfoInRoom';
import FriendInfo  from '../src/module/FriendInfo/FriendInfo';
import Room from './module/Room'
import './App.css';


const AppRoutes = () => {
  return (
      <React.Fragment>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<PrivateLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/eat-together" element={<EatTogether />} />
              {/* <Route path="/eat-together/room/:roomId/friend/:friendName" element={<FriendInfo />} /> */}
              <Route path="/system-config/*" element={<SystemConfig />} />
              <Route path="/approval-request/*" element={<ApprovalRequest />} />
              <Route path="/user-manager/*" element={<UserManager />} />
              <Route path="/member-info-room/*" element={<MemberInfoInRoom />} />
              <Route path="/friend-info/*" element={<PaymentMealDiffPrice />} />
               <Route path="/room/*" element={<Room />} />
              {/* <Route
                path="/eat-together/room/:roomId/payment-diff-price"
                element={<PaymentMealDiffPrice />}
              /> */}
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
        
      </React.Fragment>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <AppRoutes />
        </div>
       </AuthProvider>
      </Router>
  );
}

export default App;

