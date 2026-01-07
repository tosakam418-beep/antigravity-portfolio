
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { blogService } from '../services/blogService';
import { Post } from '@/types/types';
import { ArrowUpRight, LayoutGrid } from 'lucide-react';

const BlogCard: React.FC<{ post: Post; index: number }> = ({ post, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.2 }}
      className={`relative group ${index % 2 !== 0 ? 'lg:mt-32' : ''}`}
    >
      <Link to={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-100 shadow-xl group-hover:shadow-rose-100 transition-all duration-300 border-2 border-white">
          <img
            src={post.thumbnail_url}
            alt={post.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

          <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest rounded-full mb-4 border border-white/20">
              {post.category}
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight mb-2">
              {post.title}
            </h3>
            <div className="text-white/40 text-[10px] font-black uppercase tracking-widest">
              {new Date(post.created_at).toLocaleDateString('ja-JP')}
            </div>
          </div>

          <div className="absolute top-6 right-6 w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 -rotate-45 group-hover:rotate-0 transition-all duration-300">
            <ArrowUpRight size={20} className="text-white" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const BlogList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogService.fetchPosts().then(data => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <motion.div
          animate={{ rotate: 180, scale: [1, 0.8, 1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="w-10 h-10 bg-rose-400 rounded-xl"
        />
        <p className="text-slate-400 font-black tracking-[0.3em] text-[10px] uppercase">Receiving Signal...</p>
      </div>
    );
  }

  return (
    <div className="space-y-20 pb-20">
      <header className="flex flex-col lg:flex-row gap-8 items-start lg:items-end justify-between border-b-2 border-slate-100 pb-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-slate-900">
            <LayoutGrid size={24} />
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none">THE<br />LAB.</h1>
          </div>
          <p className="text-lg font-medium text-slate-400 max-w-md">
            実験の記録、技術の断片、そして無重力な思考たち。
          </p>
        </div>
        <div className="vertical-text text-rose-200 text-3xl font-black tracking-[0.4em] hidden md:block select-none">
          思考を集める
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {posts.map((post, i) => (
          <BlogCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </div>
  );
};

export default BlogList;
