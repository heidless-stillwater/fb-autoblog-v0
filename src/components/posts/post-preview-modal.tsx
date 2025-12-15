'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Post } from "@/lib/types";
import { PostView } from "./post-view";
import { ScrollArea } from "@/components/ui/scroll-area";

interface PostPreviewModalProps {
    post: Post;
    children: React.ReactNode;
}

export function PostPreviewModal({ post, children }: PostPreviewModalProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="max-w-4xl w-full h-[90vh] flex flex-col p-0">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="font-headline text-2xl">{post.title}</DialogTitle>
                </DialogHeader>
                <ScrollArea className="flex-1">
                    <div className="p-6">
                      <PostView post={post} />
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
}
