
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PrivateRoute from './components/PrivateRoute';

function App() {

 //return <h1>Frontend Auth  🔐</h1>
return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard"
         element={
         <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
         
         } />
      </Routes>
    </BrowserRouter>
  );
}

export default App
