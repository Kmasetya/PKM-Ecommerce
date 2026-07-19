import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Typography & Info */}
          <div className="lg:col-span-5 flex flex-col h-full justify-center">
            <div className="mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-black tracking-tight leading-[1.1] mb-6">
                Let's get in touch
              </h1>
              <p className="text-lg text-gray-500 max-w-md leading-relaxed">
                Don't be afraid to say hello with us! We're here to help answer any questions you might have.
              </p>
            </div>

            <div className="space-y-8 bg-gray-50 p-8 sm:p-10 rounded-3xl border border-gray-100">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-gray-100 text-black">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-1">Email</h3>
                  <a href="mailto:Info@gmail.com" className="text-lg font-medium text-black hover:text-gray-600 transition-colors">
                    Info@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-gray-100 text-black">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-1">Phone</h3>
                  <a href="tel:0812345678" className="text-lg font-medium text-black hover:text-gray-600 transition-colors">
                    0812345678
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-gray-100 text-black">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-1">Location</h3>
                  <address className="text-lg font-medium text-black not-italic">
                    Surakarta, Jawa Tengah<br />Indonesia
                  </address>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] p-8 sm:p-12 shadow-xl shadow-black/5 border border-gray-100">
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-black mb-3">Contact Us</h2>
              <p className="text-sm text-gray-500">Fill out the form below and we'll get back to you shortly.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700 ml-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700 ml-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700 ml-1">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="0812..."
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-700 ml-1">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    placeholder="How can we help?"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700 ml-1">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Your message here..."
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-black focus:border-transparent transition-all outline-none resize-none"
                ></textarea>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-xs text-gray-400 leading-relaxed sm:max-w-[200px]">
                  By submitting this form you agree to our terms and conditions.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-black text-white px-10 py-4 rounded-xl font-bold text-sm hover:bg-gray-900 transition-all shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/20 active:scale-[0.98]"
                >
                  Kirim
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
