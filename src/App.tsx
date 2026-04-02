import React from 'react';
import Sidebar from './components/Sidebar';
import Stories from './components/Stories';
import Post from './components/Post';
import Suggestions from './components/Suggestions';
import { mockPosts } from './data';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black flex">
      {/* Sidebar - Fixed on Desktop */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 flex justify-center xl:ml-60 ml-[72px]">
        <div className="max-w-[1000px] w-full flex gap-16 px-4 py-8">
          
          {/* Feed Section */}
          <div className="flex-1 max-w-[630px]">
            {/* Stories Bar */}
            <Stories />

            {/* Posts Feed */}
            <div className="mt-8">
              {mockPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Post post={post} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Sidebar - Suggestions */}
          <Suggestions />
        </div>
      </main>

      {/* Mobile Bottom Navigation (Visible only on small screens) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-12 bg-white border-t border-gray-200 flex items-center justify-around px-4 z-50">
        {/* Mobile icons would go here, but Sidebar handles it for now in a simplified way */}
      </div>
    </div>
  );
}
