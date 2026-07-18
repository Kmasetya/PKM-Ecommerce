import { Link } from 'wouter';
import { FcGoogle } from 'react-icons/fc';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center p-10">
      <div className="border border-gray-300 shadow-xl shadow-black/5 text-center rounded-4xl p-2 py-14 h-[700px] w-[550px]">

        <h1 className="text-[40px] font-semibold tracking mb-5">Sobat Piko</h1>

        <div className="mb-8">
          <h1 className="text-[30px] font-semibold mb-1 tracking">Welcome Back!</h1>
          <p className="text-sm text-[#5E6282] px-12 leading-4">
            Sign in to your account to manage your products, create AI content,
            connect your social media, and monitor your business performance—all in one place.
          </p>
        </div>

        <div className="flex justify-center items-center">
          <div className="w-full max-w-md text-left">

            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg p-3 bg-white hover:bg-gray-50 transition mb-4"
            >
              <FcGoogle className="text-2xl" />
              <span className="font-medium text-[#292D32]">Continue with Google</span>
            </button>

            <h1 className="mb-2 font-semibold">Email</h1>
            <input
              type="text"
              className="w-full bg-[#C8C8C8] p-2 border-2 border-[#C8C8C8] rounded-lg mb-4"
            />

            <h1 className="mb-2 font-semibold">Password</h1>
            <input
              type="password"
              className="w-full bg-[#C8C8C8] p-2 border-2 border-[#C8C8C8] rounded-lg"
            />

            <div className="flex justify-between items-center mt-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  className="w-5 h-5 rounded-md"
                />
                <span className="text-sm font-medium">Remember me</span>
              </label>

              <Link
                href="/forgot-password"
                className="text-sm text-[#102943] underline hover:text-blue-600"
              >
                Forgot password?
              </Link>
            </div>

            <button className="w-full bg-[#292D32] text-white p-2 rounded-lg mt-10">
              Login
            </button>

            <div className="flex justify-center items-center gap-1 mt-4 text-sm">
              <span>Don't have an account?</span>
              <Link href="/register" className="text-blue-500 underline hover:text-blue-600">
                Register
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
