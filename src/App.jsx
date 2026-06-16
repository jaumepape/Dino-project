import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Encyclopedia from './pages/Encyclopedia.jsx'
import Comparison from './pages/Comparison.jsx'
import DinosaurDetail from './pages/DinosaurDetail.jsx'
import Terms from './pages/Terms.jsx'
import AdminList from './pages/admin/AdminList.jsx'
import AdminForm from './pages/admin/AdminForm.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/encyclopedia" element={<Encyclopedia />} />
        <Route path="/comparison" element={<Comparison />} />
        <Route path="/dinosaur/:slug" element={<DinosaurDetail />} />
        <Route path="/legal/terms-of-service" element={<Terms />} />
        <Route path="/admin" element={<AdminList />} />
        <Route path="/admin/new" element={<AdminForm />} />
        <Route path="/admin/:slug/edit" element={<AdminForm />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
