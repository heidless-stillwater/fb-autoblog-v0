import { placeholderPosts } from '@/lib/placeholder-data';
import type { Post } from '@/lib/types';
import { PageHeader } from '@/components/shared/page-header';
import { PostForm } from '@/components/posts/post-form';
import { notFound } from 'next/navigation';

async function getPost(id: string): Promise<Post | null> {
    if (id.startsWith('new-')) {
        return null;
    }
    const post = placeholderPosts.find(p => p.id === id);
    return post ?? null;
}

export default async function EditPostPage({ params }: { params: { id: string } }) {
    const post = await getPost(params.id);

    if (!post && !params.id.startsWith('new-')) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title={post ? "Edit Post" : "New AI-Generated Post"}
                description="Refine and publish your masterpiece."
            />
            <PostForm post={post} postId={params.id} />
        </div>
    );
}
