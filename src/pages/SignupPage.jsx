import { Link } from "react-router-dom";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
        <h2 className="text-3xl font-semibold text-gray-900 mb-3">Sign Up</h2>
        <p className="text-gray-600 mb-8">
          Signup is not enabled yet. We will connect this flow shortly.
        </p>

        <div className="flex justify-center gap-3">
          <Link
            to="/"
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
          >
            Back to Home
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Go to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
