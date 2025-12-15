import { PageHeader } from '@/components/shared/page-header';
import { PostForm } from '@/components/posts/post-form';

export default function NewPostPage() {
    return (
        <div className="space-y-6">
            <PageHeader
                title="Create New Post"
                description="Craft your next article from scratch."
            />
            <PostForm post={null} postId={`new-manual-${Date.now()}`} />
        </div>
    );
}
