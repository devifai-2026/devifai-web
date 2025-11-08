
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import { BLOG_ARTICLES } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PageSection } from '@/components/shared/page-section';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';

type BlogDetailPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return BLOG_ARTICLES.map(article => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: BlogDetailPageProps): Metadata {
  const article = BLOG_ARTICLES.find(a => a.slug === params.slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: article.title,
    description: article.description,
  };
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const article = BLOG_ARTICLES.find(a => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const image = PlaceHolderImages.find(p => p.id === article.image);
  const authorImage = PlaceHolderImages.find(p => p.id === 'testimonial-1'); // Placeholder author image

  // Placeholder for full blog content. 
  // In a real app, this would come from a CMS or markdown file.
  const fullContent = `
    <p>${article.description}</p>
    <br/>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.</p>
    <p>Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Fusce ac turpis quis ligula lacinia aliquet. Mauris ipsum.</p>
    <blockquote class="border-l-4 border-primary pl-4 italic my-8">
      "The future of software is not just about functionality, but about intelligence and adaptability. We are moving towards systems that learn, evolve, and anticipate user needs."
    </blockquote>
    <p>Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh. Quisque volutpat condimentum velit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nam nec ante. Sed lacinia, urna non tincidunt mattis, tortor neque adipiscing diam, a cursus ipsum ante quis turpis. Nulla facilisi. Ut fringilla. Suspendisse potenti. Nunc feugiat mi a tellus consequat imperdiet. Vestibulum sapien. Proin quam. Etiam ultrices.</p>
    <p>Suspendisse in justo eu magna luctus suscipit. Sed lectus. Integer euismod lacus luctus magna. Quisque cursus, metus vitae pharetra auctor, sem massa mattis sem, at interdum magna augue eget diam. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Morbi lacinia molestie dui. Praesent blandit dolor. Sed non quam. In vel mi sit amet augue congue elementum. Morbi in ipsum sit amet pede facilisis laoreet. Donec lacus nunc, viverra nec, blandit vel, egestas et, augue. Vestibulum tincidunt malesuada tellus. Ut ultrices ultrices enim. Curabitur sit amet mauris. Morbi in dui quis est pulvinar ullamcorper. Nulla facilisi.</p>
  `;

  return (
    <PageSection>
      <article className="prose prose-lg dark:prose-invert mx-auto max-w-4xl">
        {image && (
          <div className="relative mb-8 h-96 w-full rounded-xl overflow-hidden shadow-lg">
            <Image
              src={image.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
              priority
            />
          </div>
        )}
        
        <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">{article.author}</Badge>
            <h1 className="font-headline text-4xl md:text-5xl !mb-4">{article.title}</h1>
            <div className="flex items-center justify-center gap-6 text-base text-muted-foreground">
                <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{article.date}</span>
                </div>
            </div>
        </div>

        <div 
          className="prose prose-base md:prose-lg dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: fullContent }} 
        />
        
        <div className="mt-12 flex items-start gap-4 rounded-lg border bg-card p-6">
            {authorImage && (
                <Avatar className="h-16 w-16">
                    <AvatarImage src={authorImage.imageUrl} alt={article.author} />
                    <AvatarFallback>{article.author.charAt(0)}</AvatarFallback>
                </Avatar>
            )}
            <div>
                <h4 className="font-headline font-semibold text-lg">About the Author</h4>
                <p className="text-muted-foreground mt-1">
                    {article.author} is a lead developer at DevifAI, specializing in creating intelligent and scalable software solutions.
                </p>
            </div>
        </div>
      </article>
    </PageSection>
  );
}
