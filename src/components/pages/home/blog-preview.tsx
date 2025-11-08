import Link from "next/link";
import Image from "next/image";
import {
  PageSection,
  PageSectionDescription,
  PageSectionHeader,
  PageSectionTitle,
  PageSectionSubtitle,
} from "@/components/shared/page-section";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BLOG_ARTICLES } from "@/lib/data.tsx";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User } from "lucide-react";

export function BlogPreview() {
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <PageSection>
      <PageSectionHeader>
        <PageSectionSubtitle>Insights</PageSectionSubtitle>
        <PageSectionTitle>From Our Blog</PageSectionTitle>
        <PageSectionDescription>
            Stay updated with the latest trends in technology, software development, and AI from our team of experts.
        </PageSectionDescription>
      </PageSectionHeader>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {featuredArticles.map((article) => {
          const image = PlaceHolderImages.find((p) => p.id === article.image);
          return (
             <Card key={article.slug} className="group flex flex-col overflow-hidden">
                <CardHeader className="p-0">
                  <Link href={`/blog/${article.slug}`} className="block overflow-hidden">
                    <div className="relative h-56 w-full">
                      {image && (
                        <Image
                          src={image.imageUrl}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={image.imageHint}
                        />
                      )}
                    </div>
                  </Link>
                </CardHeader>
                <CardContent className="flex-1 p-6">
                  <CardTitle className="font-headline text-xl">
                    <Link href={`/blog/${article.slug}`} className="hover:text-primary transition-colors">{article.title}</Link>
                  </CardTitle>
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-4 p-6 pt-0">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                </CardFooter>
              </Card>
          );
        })}
      </div>
      <div className="mt-12 text-center">
        <Button asChild size="lg" variant="outline">
          <Link href="/blog">Read Our Blog</Link>
        </Button>
      </div>
    </PageSection>
  );
}
