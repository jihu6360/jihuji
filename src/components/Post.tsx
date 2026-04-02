import React, { useState } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  MoreHorizontal,
  CheckCircle2
} from 'lucide-react';
import { Post as PostType } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Post({ post }: { post: PostType }) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [showHeart, setShowHeart] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleImageDoubleClick = () => {
    if (!isLiked) setIsLiked(true);
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 1000);
  };

  return (
    <div className="border-b border-gray-200 pb-8 mb-4">
      {/* Header */}
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <div className="p-[1.5px] rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
            <div className="p-[1.5px] bg-white rounded-full">
              <img 
                src={post.user.avatar} 
                alt={post.user.username} 
                className="w-8 h-8 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold text-sm hover:text-gray-500 cursor-pointer">
              {post.user.username}
            </span>
            {post.user.isVerified && (
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
            )}
            <span className="text-gray-500 text-sm">• {post.timestamp}</span>
          </div>
        </div>
        <MoreHorizontal className="w-5 h-5 cursor-pointer hover:text-gray-500" />
      </div>

      {/* Image */}
      <div 
        className="relative aspect-square bg-gray-100 rounded-sm overflow-hidden cursor-pointer"
        onDoubleClick={handleImageDoubleClick}
      >
        <img 
          src={post.imageUrl} 
          alt="Post content" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        <AnimatePresence>
          {showHeart && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <Heart className="w-24 h-24 text-white fill-white drop-shadow-lg" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-4">
          <motion.button 
            whileTap={{ scale: 1.2 }}
            onClick={handleLike}
          >
            <Heart className={`w-7 h-7 cursor-pointer hover:text-gray-500 transition-colors ${isLiked ? 'text-red-500 fill-red-500' : ''}`} />
          </motion.button>
          <MessageCircle className="w-7 h-7 cursor-pointer hover:text-gray-500 transition-colors" />
          <Send className="w-7 h-7 cursor-pointer hover:text-gray-500 transition-colors" />
        </div>
        <Bookmark className="w-7 h-7 cursor-pointer hover:text-gray-500 transition-colors" />
      </div>

      {/* Likes & Caption */}
      <div className="space-y-1.5">
        <span className="font-semibold text-sm block">
          {post.likes.toLocaleString()} likes
        </span>
        <div className="text-sm">
          <span className="font-semibold mr-2">{post.user.username}</span>
          {post.caption}
        </div>
        
        {post.comments.length > 0 && (
          <button className="text-gray-500 text-sm block hover:text-gray-400">
            View all {post.comments.length} comments
          </button>
        )}
        
        <div className="flex items-center justify-between pt-1">
          <input 
            type="text" 
            placeholder="Add a comment..." 
            className="text-sm w-full outline-none bg-transparent"
          />
        </div>
      </div>
    </div>
  );
}
