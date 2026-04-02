import React from 'react';
import { mockStories } from '../data';

export default function Stories() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 pt-2 no-scrollbar">
      {mockStories.map((story) => (
        <div key={story.id} className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group">
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
            <div className="p-[2px] bg-white rounded-full">
              <img
                src={story.user.avatar}
                alt={story.user.username}
                className="w-14 h-14 rounded-full object-cover group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <span className="text-xs text-gray-600 truncate w-16 text-center">
            {story.user.username}
          </span>
        </div>
      ))}
    </div>
  );
}
