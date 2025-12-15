"use client";
import type { Post } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { PostPreviewModal } from "@/components/posts/post-preview-modal";

export function DashboardPosts({ initialPosts }: { initialPosts: Post[] }) {
  // In a real app, you'd use a state management library or hooks to manage posts
  const posts = initialPosts;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Card key={post.id} className="flex flex-col overflow-hidden">
          <CardHeader className="p-0">
            <div className="relative aspect-video w-full">
              <Image
                src={post.heroImage.src}
                alt={post.heroImage.alt}
                fill
                className="object-cover"
                data-ai-hint={post.heroImage.aiHint}
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-4 space-y-2">
            <CardTitle className="font-headline text-lg line-clamp-2">{post.title}</CardTitle>
            <Badge variant={post.status === 'live' ? 'default' : 'secondary'}>
              {post.status}
            </Badge>
          </CardContent>
          <CardFooter className="p-4 flex justify-end gap-2 bg-muted/50">
            <PostPreviewModal post={post}>
               <Button variant="ghost" size="sm">
                <Eye className="mr-2 h-4 w-4" /> View
              </Button>
            </PostPreviewModal>
            <Button variant="outline" size="sm" asChild>
                <Link href={`/posts/${post.id}`}>
                    <Pencil className="mr-2 h-4 w-4" /> Edit
                </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
