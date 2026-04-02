import React from 'react';
import { currentUser, mockUsers } from '../data';

export default function Suggestions() {
  return (
    <div className="hidden lg:block w-[320px] pt-4">
      {/* Current User */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.username} 
            className="w-11 h-11 rounded-full object-cover border border-gray-100"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="font-semibold text-sm">{currentUser.username}</div>
            <div className="text-gray-500 text-sm">{currentUser.fullName}</div>
          </div>
        </div>
        <button className="text-blue-500 text-xs font-semibold hover:text-blue-700">Switch</button>
      </div>

      {/* Suggestions Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-gray-500 font-semibold text-sm">Suggested for you</span>
        <button className="text-xs font-semibold hover:text-gray-400">See All</button>
      </div>

      {/* Suggestions List */}
      <div className="space-y-4">
        {mockUsers.slice(0, 5).map((user) => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={user.avatar} 
                alt={user.username} 
                className="w-8 h-8 rounded-full object-cover border border-gray-100"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="font-semibold text-sm hover:text-gray-500 cursor-pointer">{user.username}</div>
                <div className="text-gray-400 text-xs">Followed by nature_lover + 2 more</div>
              </div>
            </div>
            <button className="text-blue-500 text-xs font-semibold hover:text-blue-700">Follow</button>
          </div>
        ))}
      </div>

      {/* Footer Links */}
      <div className="mt-8 text-xs text-gray-300 space-y-4">
        <p className="uppercase">
          About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language • Meta Verified
        </p>
        <p>© 2026 INSTAGRAM FROM META</p>
      </div>
    </div>
  );
}
