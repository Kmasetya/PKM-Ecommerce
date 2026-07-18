import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { FcGoogle } from 'react-icons/fc';

export default function Register() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, email, password, confirmPassword } = formData;

    if (!fullName || !email || !password || !confirmPassword) {
      setError('Harap isi semua kolom!');
      return;
    }

    if (password !== confirmPassword) {
      setError('Password dan konfirmasi password tidak cocok!');
      return;
    }

    // Simulate successful registration
    setSuccess('Registrasi berhasil! Mengalihkan ke halaman login...');
    setTimeout(() => {
      setLocation('/login');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-10">
      <div className="box p-2 h-[700px] w-[550px] border border-gray-300 text-center rounded-4xl py-14 flex justify-center items-center shadow-xl shadow-black/5">
        <form onSubmit={handleSubmit} className="w-full max-w-md text-left space-y-4">

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 rounded-lg p-3 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 rounded-lg p-3 text-sm">
              {success}
            </div>
          )}

          <div>
            <h1 className="text-[30px] font-sm tracking-wider">Get started on</h1>
            <p className="text-[13px] font-semibold text-[#292D32] mb-3">
              Sign up to see photos and videos from your friends.
            </p>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg p-3 bg-white hover:bg-gray-50 transition mb-4"
            >
              <FcGoogle className="text-2xl" />
              <span className="font-medium text-[#292D32]">Continue with Google</span>
            </button>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full bg-[#C8C8C8] p-3 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full bg-[#C8C8C8] p-3 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full bg-[#C8C8C8] p-3 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full bg-[#C8C8C8] p-3 rounded-lg outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#292D32] text-white p-3 rounded-lg hover:bg-gray-800 transition font-semibold"
          >
            Register
          </button>

          <div className="flex justify-center items-center gap-1 pt-2 text-sm">
            <span>Already have an account?</span>
            <Link href="/login" className="text-blue-500 underline hover:text-blue-600">
              Login
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}
