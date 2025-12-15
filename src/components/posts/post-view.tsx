import type { Post } from "@/lib/types";
import Image from "next/image";

function MarkdownContent({ content }: { content: string }) {
    const sections = content.split('\n').map((line, index) => {
        if (line.startsWith('### ')) {
            return <h3 key={index} className="font-headline text-2xl font-bold mt-6 mb-2 border-b pb-2">{line.replace('### ', '')}</h3>
        }
        if (line.startsWith('## ')) {
            return <h2 key={index} className="font-headline text-3xl font-bold mt-8 mb-4 border-b pb-2">{line.replace('## ', '')}</h2>
        }
        if (line.startsWith('# ')) {
             return <h1 key={index} className="font-headline text-4xl font-bold mt-10 mb-6 border-b pb-2">{line.replace('# ', '')}</h1>
        }
        // Handle markdown images: ![alt text](url)
        const imageRegex = /!\[(.*?)\]\((.*?)\)/;
        const imageMatch = line.match(imageRegex);
        if (imageMatch) {
            const [, alt, src] = imageMatch;
            return (
                <div key={index} className="relative aspect-video my-6">
                    <Image src={src} alt={alt} fill className="object-contain rounded-lg border" />
                </div>
            )
        }
        if (line.trim() === '') {
            return null;
        }
        return <p key={index} className="my-4 text-base leading-relaxed">{line}</p>
    }).filter(Boolean);
    return <>{sections}</>;
}


export function PostView({ post }: { post: Post }) {
  return (
    <article className="max-w-none">
        <div className="relative w-full aspect-video mb-8">
            <Image
                src={post.heroImage.src}
                alt={post.heroImage.alt}
                fill
                className="object-cover rounded-lg border"
                data-ai-hint={post.heroImage.aiHint}
                unoptimized={post.heroImage.src.startsWith('data:')}
            />
        </div>
        <div>
            <MarkdownContent content={post.content} />
        </div>
    </article>
  )
}
