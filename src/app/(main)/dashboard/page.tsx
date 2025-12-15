'use client';
import { DashboardPosts } from '@/components/dashboard/dashboard-posts';
import { PageHeader } from '@/components/shared/page-header';
import { placeholderPosts } from '@/lib/placeholder-data';
import type { Post } from '@/lib/types';
import { useEffect, useState } from 'react';

function getPosts(): Post[] {
  if (typeof window === 'undefined') {
    return placeholderPosts;
  }
  
  const allPosts = [...placeholderPosts];
  const seenIds = new Set(allPosts.map(p => p.id));
  
  const storedPostsData = sessionStorage.getItem('posts');
  if (storedPostsData) {
      const storedPosts = JSON.parse(storedPostsData) as Post[];
      storedPosts.forEach(post => {
          if (!seenIds.has(post.id)) {
              allPosts.push(post);
              seenIds.add(post.id);
          } else {
            const index = allPosts.findIndex(p => p.id === post.id);
            if (index !== -1) {
              allPosts[index] = post;
            }
          }
      });
  }

  // Legacy support for 'post-new-*' keys
  for (let i = 0; i < sessionStorage.length; i++) {
    const key = sessionStorage.key(i);
    if (key && key.startsWith('post-new-')) {
      const postData = sessionStorage.getItem(key);
      if (postData) {
        try {
          const post = JSON.parse(postData) as Post;
          if (!seenIds.has(post.id)) {
            allPosts.push(post);
            seenIds.add(post.id);
          }
        } catch (e) {
          console.error(`Could not parse post from sessionStorage: ${key}`, e);
        }
      }
    }
  }


  allPosts.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  return allPosts;
}


export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    setPosts(getPosts());
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="An overview of your recent activity and posts."
      />
      <DashboardPosts initialPosts={posts} />
    </div>
  );
}
