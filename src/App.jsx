import { Toaster } from "./components/ui/toaster"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClientInstance } from "./lib/query-client"
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom"

import PageNotFound from "./lib/PageNotFound"
import { AuthProvider, useAuth } from "./lib/AuthContext"
import UserNotRegisteredError from "./components/UserNotRegisteredError"

import AppLayout from "./components/layout/AppLayout"
import Dashboard from "./pages/Dashboard"
import Vitals from "./pages/Vitals"
import Medications from "./pages/Medications"
import MealPlanner from "./pages/MealPlanner"

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth()

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    )
  }

  if (authError) {
    if (authError.type === "user_not_registered") {
      return <UserNotRegisteredError />
    } 
    else if (authError.type === "auth_required") {
      navigateToLogin()
      return null
    }
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>

        <Route path="/" element={<Navigate to="/Dashboard" replace />} />

        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Vitals" element={<Vitals />} />
        <Route path="/Medications" element={<Medications />} />
        <Route path="/MealPlanner" element={<MealPlanner />} />

      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>

          <AuthenticatedApp />

        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App