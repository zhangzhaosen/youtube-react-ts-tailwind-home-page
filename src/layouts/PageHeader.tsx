import { ArrowLeft, Bell, Menu, Mic, Search, Upload, User } from "lucide-react";
import logo from '../assets/Logo.png'
import Button from "../components/Button";
import { useState } from "react";
import { useSidebarContext } from "../contexts/sidebarContext";
export default function PageHeader() {
  const [showFullWidthSearch, setShowFullWidthSearch] = useState(false)
  const { toggle } = useSidebarContext()
  
  return (
    <div className="flex gap-10 lg:gap-20 justify-between pt-2 mb-6 mx-4">
       <PageHeaderFirstSection hidden={showFullWidthSearch } />
     
      <form className={`  gap-4 grow justify-center 
        ${showFullWidthSearch ? 'flex ' : 'hidden md:flex'}`}>

        {showFullWidthSearch && <Button variant={'ghost'} size="icon" className="shrink-0" type="button"
          onClick={() => setShowFullWidthSearch(false)}
        >
          <ArrowLeft />
        </Button>
        }
        <div className="flex grow max-w-150">
          <input type="search" placeholder="search"
            className="rounded-l-full border border-secondary-border
          shadow-inner shadow-secondary
          py-1 px-4 text-lg w-full
          focus:border-blue-500 outline-none
          "
          />
          <Button className="shrink-0 px-4 rounded-r-full border border-l-0 border-secondary-border" type="button">
            <Search />
          </Button>
        </div>

        <Button type="button" size="icon" className="shrink-0">
          <Mic />
        </Button>
      </form>
      <div className={`shrink-0 gap-1 md:gap-2 ${showFullWidthSearch ? 'hidden' : 'flex'}`}>
        <Button onClick={() => setShowFullWidthSearch(true)} size="icon" className="md:hidden shrink-0 rounded-r-full  ">
          <Search />
        </Button>
        <Button type="button" size="icon" className="md:hidden shrink-0">
          <Mic />
        </Button>
        <Button size="icon" variant={'ghost'}>
          <Upload />
        </Button>
        <Button size="icon" variant={'ghost'}>
          <Bell />
        </Button>
        <Button size="icon" variant={'ghost'}>
          <User />
        </Button>
      </div>
    </div>
  )
}

type PageHeaderFirstSectionProps = {
  hidden?: boolean
}

export function PageHeaderFirstSection({
  hidden = false,
}: PageHeaderFirstSectionProps) {
  const { toggle } = useSidebarContext()

  return (
    <div
      className={`gap-4 items-center shrink-0 ${
        hidden ? "hidden" : "flex"
      }`}
    >
      <Button onClick={toggle} variant="ghost" size="icon">
        <Menu />
      </Button>
      <a href="/">
        <img src={logo} className="h-6" />
      </a>
    </div>
  )
}