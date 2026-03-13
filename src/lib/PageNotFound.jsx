import { useLocation } from "react-router-dom"

export default function PageNotFound() {

  const location = useLocation()
  const pageName = location.pathname.substring(1)

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">

      <div className="max-w-md w-full text-center space-y-6">

        {/* 404 Code */}
        <div>
          <h1 className="text-7xl font-light text-slate-300">404</h1>
          <div className="h-0.5 w-16 bg-slate-200 mx-auto mt-2"></div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-slate-800">
            Page Not Found
          </h2>

          <p className="text-slate-600">
            The page <span className="font-medium">{pageName}</span> does not exist.
          </p>
        </div>

        {/* Button */}
        <button
          onClick={() => window.location.href = "/"}
          className="px-4 py-2 text-sm bg-slate-900 text-white rounded-lg hover:bg-slate-800"
        >
          Go Home
        </button>

      </div>

    </div>
  )
}