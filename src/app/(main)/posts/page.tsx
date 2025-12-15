'use client';
import { PageHeader } from "@/components/shared/page-header";
import { PostsTable } from "@/components/posts/posts-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { placeholderPosts } from "@/lib/placeholder-data";
import type { Post } from "@/lib/types";
import { useEffect, useState } from "react";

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
            // replace placeholder with stored post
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

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setPosts(getPosts());
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Posts"
        description="Manage your blog posts. Create, edit, and delete articles."
      >
        <Button asChild>
          <Link href="/posts/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Post
          </Link>
        </Button>
      </PageHeader>
      <PostsTable posts={posts} />
    </div>
  );
}
