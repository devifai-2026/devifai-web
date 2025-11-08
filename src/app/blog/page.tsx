import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import { BLOG_ARTICLES } from "@/lib/data.tsx";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Calendar, User } from "lucide-react";
import BlogGenerator from "@/components/pages/blog/blog-generator";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Blog",
  description: "Read the latest articles from the DevifAI team on software development, AI, technology trends, and more.",
};

export default function BlogPage() {
  return (
    <>
      <PageSection>
        <PageSectionHeader>
          <PageSectionSubtitle>Our Blog</PageSectionSubtitle>
          <PageSectionTitle>Insights and Ideas</PageSectionTitle>
          <PageSectionDescription>
            Stay updated with the latest trends in technology, software development, and AI from our team of experts.
          </PageSectionDescription>
        </PageSectionHeader>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_ARTICLES.map(article => {
            const image = PlaceHolderImages.find(p => p.id === article.image);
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
                  <CardDescription className="mt-2 line-clamp-3">{article.description}</CardDescription>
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
                   <Link href={`/blog/${article.slug}`} className="font-semibold text-primary">Read More <ArrowRight className="inline-block h-4 w-4" /></Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </PageSection>

      <Separator />

      <PageSection>
        <PageSectionHeader>
          <PageSectionSubtitle>AI-Powered Content</PageSectionSubtitle>
          <PageSectionTitle>Strategic Blog Publication</PageSectionTitle>
          <PageSectionDescription>
            Boost your SEO by generating draft blog articles with our AI agent. Just provide a topic, keywords, and tone, then edit before publishing.
          </PageSectionDescription>
        </PageSectionHeader>
        <BlogGenerator />
      </PageSection>
    </>
  );
}
