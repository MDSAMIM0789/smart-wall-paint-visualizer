import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home/Home.jsx'
import Login from '../pages/Login/Login.jsx'
import Register from '../pages/Register/Register.jsx'
import Dashboard from '../pages/Dashboard/Dashboard.jsx'
import Visualizer from '../pages/Visualizer/Visualizer.jsx'
import Colors from '../pages/Colors/Colors.jsx'
import Textures from '../pages/Textures/Textures.jsx'
import Projects from '../pages/Projects/Projects.jsx'
import Admin from '../pages/Admin/Admin.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/visualizer" element={<Visualizer />} />
      <Route path="/colors" element={<Colors />} />
      <Route path="/textures" element={<Textures />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
