'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import type { Post } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Upload } from 'lucide-react';
import { PostPreviewModal } from './post-preview-modal';

interface PostFormProps {
    post: Post | null;
    postId: string;
}

export function PostForm({ post: initialPost, postId }: PostFormProps) {
    const [post, setPost] = useState<Partial<Post> | null>(null);
    const router = useRouter();
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (postId.startsWith('new-')) {
            const storedPostData = sessionStorage.getItem(`post-${postId}`);
            if (storedPostData) {
                const parsedData = JSON.parse(storedPostData);
                setPost(parsedData);
            } else {
                setPost({ title: '', content: '', status: 'draft', heroImage: { src: '', alt: '', aiHint: ''} });
            }
        } else {
            setPost(initialPost);
        }
    }, [initialPost, postId]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPost(prevPost => ({
                    ...prevPost,
                    heroImage: {
                        src: reader.result as string,
                        alt: file.name,
                        aiHint: 'uploaded'
                    }
                }));
                toast({
                    title: 'Image Uploaded',
                    description: 'The hero image has been updated.',
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const completePost: Post = {
            id: postId,
            createdAt: post?.createdAt || new Date().toISOString(),
            ...post,
            title: post?.title || 'Untitled Post',
            content: post?.content || '',
            heroImage: post?.heroImage || { src: 'https://picsum.photos/seed/placeholder/800/400', alt: 'placeholder', aiHint: 'placeholder' },
            status: post?.status || 'draft',
            updatedAt: new Date().toISOString(),
        };

        if (postId.startsWith('new-')) {
             sessionStorage.setItem(`post-${postId}`, JSON.stringify(completePost));
        }

        // Add or update post in the main 'posts' list in sessionStorage
        let posts: Post[] = JSON.parse(sessionStorage.getItem('posts') || '[]');
        const postIndex = posts.findIndex((p: Post) => p.id === postId);

        if (postIndex > -1) {
            posts[postIndex] = completePost;
        } else {
            posts.push(completePost);
        }
        sessionStorage.setItem('posts', JSON.stringify(posts));

        toast({
            title: 'Post Saved!',
            description: `Your post "${completePost.title}" has been saved.`,
        });
        
        router.push('/posts');
        router.refresh(); // Refresh the page to show the new post
    };

    if (!post) {
        return <div>Loading post editor...</div>;
    }
    
    const previewPost : Post = {
        id: postId,
        createdAt: post.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        title: post.title || 'Untitled Preview',
        content: post.content || 'No content yet.',
        heroImage: post.heroImage || { src: 'https://picsum.photos/seed/placeholder/800/400', alt: 'placeholder', aiHint: 'placeholder' },
        status: post.status || 'draft',
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Post Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={post.title ?? ''}
                                    onChange={(e) => setPost({ ...post, title: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="content">Content (Markdown supported)</Label>
                                <Textarea
                                    id="content"
                                    value={post.content ?? ''}
                                    onChange={(e) => setPost({ ...post, content: e.target.value })}
                                    rows={20}
                                    className="min-h-[400px]"
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Publishing</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <RadioGroup
                                value={post.status}
                                onValueChange={(status: 'live' | 'draft') => setPost({ ...post, status })}
                            >
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="draft" id="draft" />
                                    <Label htmlFor="draft">Draft</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="live" id="live" />
                                    <Label htmlFor="live">Live</Label>
                                </div>
                            </RadioGroup>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Hero Image</CardTitle>
                            <CardDescription>Upload a new image or use the existing one.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             {post.heroImage && post.heroImage.src && (
                                <div className="relative aspect-video w-full">
                                    <Image
                                        src={post.heroImage.src}
                                        alt={post.heroImage.alt}
                                        fill
                                        className="object-cover rounded-md border"
                                        data-ai-hint={post.heroImage.aiHint}
                                        unoptimized={post.heroImage.src.startsWith('data:')}
                                    />
                                </div>
                             )}
                            <Input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={handleImageUpload}
                                accept="image/*"
                            />
                            <Button
                                variant="outline"
                                className="w-full"
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Upload className="mr-2 h-4 w-4" />
                                Upload Image
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
            <div className="flex justify-end gap-2">
                <PostPreviewModal post={previewPost}>
                    <Button variant="outline" type="button">Preview</Button>
                </PostPreviewModal>
                <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit">Save Post</Button>
            </div>
        </form>
    );
}
