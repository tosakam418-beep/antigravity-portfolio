
import { Post } from "@/types/types";

export const blogService = {
  async fetchPosts(): Promise<Post[]> {
    // AI機能を使用せず、スタティックなデータを返します
    return this.getFallbackPosts();
  },

  getFallbackPosts(): Post[] {
    return [
      {
        id: '1',
        title: '重力を感じさせないインターフェースの作り方',
        content: '# 浮遊感の美学\nデジタルな体験は、呼吸するように自然であるべきです。柔らかい色彩と滑らかな動きを組み合わせることで、ユーザーを優しく迎え入れる空間をデザインできます...',
        slug: 'building-weightless-interfaces',
        thumbnail_url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        category: 'デザイン'
      },
      {
        id: '2',
        title: 'クリエイティブ・コーディングの未来',
        content: '# キャンバスとしてのコード\n次世代のデベロッパーは単なるエンジニアではありません。Framer MotionやWebGLを駆使し、境界線を押し広げる digital 職人です...',
        slug: 'future-of-creative-coding',
        thumbnail_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        category: '開発'
      },
      {
        id: '3',
        title: 'ミニマリズムと「揺らぎ」の調和',
        content: '# 完璧さをあきらめる\n極限まで削ぎ落とされたデザインの中に、あえて「計算された不規則性」を忍ばせる。それがデジタルに体温を宿す鍵となります...',
        slug: 'minimalism-and-fluctuation',
        thumbnail_url: 'https://images.unsplash.com/photo-1518131359073-ad293c3f90ae?q=80&w=800&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        category: 'デザイン'
      }
    ];
  }
};
