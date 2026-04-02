import React from 'react';
import { 
  Home, 
  Search, 
  Compass, 
  Film, 
  MessageCircle, 
  Heart, 
  PlusSquare, 
  Menu,
  Instagram
} from 'lucide-react';
import { currentUser } from '../data';

const SidebarItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
  <div className={`flex items-center gap-4 p-3 my-1 rounded-lg cursor-pointer transition-all hover:bg-gray-100 group ${active ? 'font-bold' : 'font-normal'}`}>
    <Icon className={`w-6 h-6 transition-transform group-hover:scale-110 ${active ? 'stroke-[3px]' : 'stroke-[2px]'}`} />
    <span className="hidden xl:block text-base">{label}</span>
  </div>
);

export default function Sidebar() {
  return (
    <div className="fixed left-0 top-0 h-screen w-[72px] xl:w-60 border-r border-gray-200 bg-white flex flex-col px-3 py-5 z-50">
      <div className="mb-10 px-3">
        <Instagram className="w-7 h-7 xl:hidden" />
        <span className="hidden xl:block text-2xl font-bold font-serif italic tracking-tight">Instagram</span>
      </div>

      <nav className="flex-1">
        <SidebarItem icon={Home} label="Home" active />
        <SidebarItem icon={Search} label="Search" />
        <SidebarItem icon={Compass} label="Explore" />
        <SidebarItem icon={Film} label="Reels" />
        <SidebarItem icon={MessageCircle} label="Messages" />
        <SidebarItem icon={Heart} label="Notifications" />
        <SidebarItem icon={PlusSquare} label="Create" />
        
        <div className="flex items-center gap-4 p-3 my-1 rounded-lg cursor-pointer transition-all hover:bg-gray-100 group">
          <img 
            src={currentUser.avatar} 
            alt="Profile" 
            className="w-6 h-6 rounded-full object-cover border border-gray-200 group-hover:scale-110 transition-transform"
            referrerPolicy="no-referrer"
          />
          <span className="hidden xl:block text-base">Profile</span>
        </div>
      </nav>

      <div className="mt-auto">
        <SidebarItem icon={Menu} label="More" />
      </div>
    </div>
  );
}
