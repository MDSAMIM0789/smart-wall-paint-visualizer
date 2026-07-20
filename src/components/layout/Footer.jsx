import { Link } from 'react-router-dom'
import { PiPaintBrushDuotone } from 'react-icons/pi'
import { FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-xl text-white mb-4">
            <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white">
              <PiPaintBrushDuotone size={20} />
            </span>
            SmartPaint
          </div>
          <p className="text-sm text-slate-400 max-w-xs">See your next color before it touches the wall. Upload a photo, paint it virtually, decide with confidence.</p>
          <div className="flex gap-3 mt-5">
            {[FiInstagram, FiTwitter, FiYoutube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors focus-ring">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/visualizer" className="hover:text-white">Visualizer</Link></li>
            <li><Link to="/colors" className="hover:text-white">Color Library</Link></li>
            <li><Link to="/textures" className="hover:text-white">Texture Library</Link></li>
            <li><Link to="/dashboard" className="hover:text-white">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
            <li><a href="#" className="hover:text-white">Blog</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} SmartPaint. All rights reserved.
      </div>
    </footer>
  )
}
