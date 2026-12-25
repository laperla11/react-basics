import { UserManagementPage } from '../features/users/components/UserManagementPage'
import { UserCreationWizard } from '../features/users/components/UserCreationWizard'
import { Navigate, Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <Routes>
      <Route path="/users" element={<UserManagementPage />} />
      <Route path="/users/new/*" element={<UserCreationWizard />} />
      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  )
}
