
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import CodeReview from './pages/CodeReview'
import ReviewHistory from './pages/ReviewHistory'
import Profile from './pages/Profile'

import MainLayout from './layouts/MainLayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Application Routes */}
        <Route
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
          path="/dashboard"
        />

        <Route
          path="/projects"
          element={<MainLayout><Projects /></MainLayout>}
        />

        <Route
          path="/review"
          element={<MainLayout><CodeReview /></MainLayout>}
        />

        <Route
          path="/history"
          element={<MainLayout><ReviewHistory /></MainLayout>}
        />

        <Route
          path="/profile"
          element={<MainLayout><Profile /></MainLayout>}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
