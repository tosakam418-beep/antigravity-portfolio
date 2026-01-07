
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogService } from '../services/blogService';
import { Post } from '@/types/types';

const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    blogService.fetchPosts().then(posts => {
      const found = posts.find(p => p.slug === slug);
      setPost(found || null);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="text-center py-40 font-bold text-rose-400">記事を読み込み中...</div>;

  if (!post) {
    return (
      <div className="text-center py-40 space-y-6">
        <h2 className="text-4xl font-bold">記事が見つかりません</h2>
        <p className="text-slate-500">お探しの記事はどこかへ飛んでいってしまったようです。</p>
        <Link to="/blog" className="inline-block px-8 py-4 bg-slate-900 text-white rounded-full font-bold">一覧に戻る</Link>
      </div>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <Link to="/blog" className="inline-flex items-center gap-3 text-rose-500 font-bold mb-12 hover:gap-5 transition-all">
        ← アーカイブに戻る
      </Link>

      <header className="space-y-8 mb-16 text-center">
        <div className="flex justify-center gap-3">
          <span className="px-5 py-2 bg-rose-50 text-rose-500 rounded-full text-xs font-black uppercase tracking-widest">{post.category}</span>
          <span className="px-5 py-2 bg-slate-50 text-slate-400 rounded-full text-xs font-black uppercase tracking-widest">読了まで約5分</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-[1.3] tracking-tight">
          {post.title}
        </h1>
        <div className="flex items-center justify-center gap-4 pt-4">
          <img src="https://ui-avatars.com/api/?name=Agent+A&background=FDA4AF&color=fff" className="w-12 h-12 rounded-2xl" alt="Author" />
          <div className="text-left">
            <div className="text-base font-bold text-slate-800">Antigravity エージェント</div>
            <div className="text-sm text-slate-400">{new Date(post.created_at).toLocaleDateString('ja-JP')}</div>
          </div>
        </div>
      </header>

      <div className="relative group mb-20">
        <div className="absolute inset-0 bg-rose-200 blur-3xl opacity-20 group-hover:opacity-30 transition-opacity -z-10" />
        <img
          src={post.thumbnail_url}
          alt={post.title}
          className="w-full aspect-video object-cover rounded-[3rem] md:rounded-[4rem] shadow-2xl border-4 border-white"
        />
      </div>

      <div className="prose prose-xl prose-rose max-w-none text-slate-600 font-medium leading-[2]">
        {post.content.split('\n').map((line, i) => {
          if (line.startsWith('# ')) return <h2 key={i} className="text-3xl md:text-4xl font-bold text-slate-900 mt-16 mb-8 tracking-tight">{line.replace('# ', '')}</h2>;
          if (line.startsWith('## ')) return <h3 key={i} className="text-2xl md:text-3xl font-bold text-slate-900 mt-12 mb-6 tracking-tight">{line.replace('## ', '')}</h3>;
          return <p key={i} className="mb-8">{line}</p>;
        })}
      </div>

      <div className="mt-32 p-12 md:p-20 bg-slate-900 text-white rounded-[3rem] md:rounded-[4rem] text-center space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/20 blur-[100px] -mr-32 -mt-32" />
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight">ニュースレターを購読する</h3>
        <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto">最新の実験結果やデザインのヒントを、あなたの受信トレイへ直接お届けします。</p>
        <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto relative z-10 pt-4" onSubmit={e => e.preventDefault()}>
          <input
            type="email"
            placeholder="メールアドレス"
            className="flex-1 px-8 py-4 rounded-[2rem] bg-slate-800 border-none text-white focus:ring-4 ring-rose-500/30 outline-none transition-all"
          />
          <button className="bg-rose-400 text-white px-8 py-4 rounded-[2rem] font-bold hover:bg-rose-500 hover:scale-105 transition-all">
            登録する
          </button>
        </form>
      </div>
    </motion.article>
  );
};

export default BlogDetail;
