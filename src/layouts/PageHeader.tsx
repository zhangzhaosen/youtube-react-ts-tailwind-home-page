import { Menu } from "lucide-react";
import logo from '../assets/Logo.png'
export default function PageHeader() {
  return <div className="flex gap-10 lg:gap-20 justify-between">
    <div className="flex gap-4 items-center shrink-0">
      <button>
        <Menu />
      </button>
      <a href="/">
        <img src={logo} className="h-6" />
      </a>
    </div>
  </div>
}