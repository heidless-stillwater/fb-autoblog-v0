"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { generateBlogTopics } from "@/ai/flows/generate-blog-topics";
import { generateBlogPostFromTopic, type GenerateBlogPostFromTopicOutput } from "@/ai/flows/generate-blog-post-from-topic";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Wand2, RefreshCw } from "lucide-react";
import { LoadingGears } from "@/components/shared/loading-gears";
import { ScheduleForm } from "./schedule-form";
import type { Media, Post } from "@/lib/types";

async function generateTopicsAction() {
  return await generateBlogTopics();
}

async function generatePostAction(topic: string): Promise<string> {
    const newPostData = await generateBlogPostFromTopic(topic);
    const mockId = `new-${Date.now()}`;
    const newPost: Post = {
        id: mockId,
        title: newPostData.title,
        content: newPostData.content,
        heroImage: {
            src: newPostData.heroImage,
            alt: `Hero image for ${newPostData.title}`,
            aiHint: topic,
        },
        status: 'draft',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    
    if (typeof window !== 'undefined') {
        sessionStorage.setItem(`post-${mockId}`, JSON.stringify(newPost));

        // Save hero image to media library
        const mediaLibrary: Media[] = JSON.parse(sessionStorage.getItem('media') || '[]');
        const newMedia: Media = {
            id: `media-${Date.now()}`,
            name: `${topic.split(' ').slice(0, 3).join('_')}_hero.png`,
            url: newPostData.heroImage,
            type: 'image',
            size: 1024 * 1024, // Mock size
            uploadedAt: new Date().toISOString(),
        };
        mediaLibrary.unshift(newMedia);
        sessionStorage.setItem('media', JSON.stringify(mediaLibrary));
    }
    return mockId;
}

export function AutoBlogContainer() {
  const [topics, setTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [isGeneratingTopics, setIsGeneratingTopics] = useState(false);
  const [isGeneratingPost, setIsGeneratingPost] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleGenerateTopics = async () => {
    setIsGeneratingTopics(true);
    setTopics([]);
    setSelectedTopic(null);
    try {
      const result = await generateTopicsAction();
      setTopics(result.topics);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error Generating Topics",
        description: "Could not generate new blog topics. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingTopics(false);
    }
  };

  const handleGeneratePost = async () => {
    if (!selectedTopic) {
        toast({ title: "No Topic Selected", description: "Please select a topic to generate a post.", variant: "destructive" });
        return;
    }
    setIsGeneratingPost(true);
    try {
        const newPostId = await generatePostAction(selectedTopic);
        toast({ title: "Post Generated!", description: "Redirecting you to the editor..." });
        router.push(`/posts/${newPostId}`);
    } catch (error) {
        console.error(error);
        toast({ title: "Error Generating Post", description: "Could not generate the blog post.", variant: "destructive" });
        setIsGeneratingPost(false);
    }
  };
  
  useEffect(() => {
    if(topics.length === 0 && !isGeneratingTopics) {
        handleGenerateTopics();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>1. Generate Blog Topics</CardTitle>
                    <CardDescription>
                    Generate a list of steampunk-related topics. Select one to create a post about.
                    </CardDescription>
                </CardHeader>
                <CardContent className="min-h-[200px]">
                    {isGeneratingTopics && (
                        <div className="flex flex-col items-center justify-center p-8">
                            <LoadingGears />
                            <p className="mt-4 text-muted-foreground">Generating topics...</p>
                        </div>
                    )}
                    {!isGeneratingTopics && topics.length > 0 && (
                        <RadioGroup onValueChange={setSelectedTopic} value={selectedTopic ?? undefined} className="space-y-2">
                            {topics.map((topic, index) => (
                                <div key={index} className="flex items-center space-x-3 p-3 rounded-md border has-[[data-state=checked]]:border-primary">
                                    <RadioGroupItem value={topic} id={`topic-${index}`} />
                                    <Label htmlFor={`topic-${index}`} className="cursor-pointer flex-1">{topic}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    )}
                     {!isGeneratingTopics && topics.length === 0 && (
                         <p className="text-muted-foreground text-center p-8">No topics found. Try generating them.</p>
                     )}
                </CardContent>
                <CardFooter>
                    <Button onClick={handleGenerateTopics} disabled={isGeneratingTopics}>
                        <RefreshCw className={`mr-2 h-4 w-4 ${isGeneratingTopics ? 'animate-spin' : ''}`} />
                        {isGeneratingTopics ? 'Refreshing...' : 'Refresh Topics'}
                    </Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>2. Generate Blog Post</CardTitle>
                    <CardDescription>
                    Use the selected topic to generate a full blog post. The post will be created as a draft.
                    </CardDescription>
                </CardHeader>
                <CardContent className="min-h-[150px]">
                    {isGeneratingPost && (
                        <div className="flex flex-col items-center justify-center p-8">
                            <LoadingGears />
                            <p className="mt-4 text-muted-foreground animate-pulse">Generating your masterpiece...</p>
                        </div>
                    )}
                     {!isGeneratingPost && (
                        <p className="text-muted-foreground p-4">
                            {selectedTopic ? `Selected topic: "${selectedTopic}"` : "Select a topic above to begin."}
                        </p>
                     )}
                </CardContent>
                <CardFooter>
                    <Button onClick={handleGeneratePost} disabled={!selectedTopic || isGeneratingPost}>
                        <Wand2 className="mr-2 h-4 w-4" />
                        {isGeneratingPost ? 'Generating...' : 'Generate Post'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
        <div className="lg:col-span-1">
             <Card>
                <CardHeader>
                    <CardTitle>Schedule Post</CardTitle>
                    <CardDescription>
                    Automatically generate a post on a schedule (UI placeholder).
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ScheduleForm />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
