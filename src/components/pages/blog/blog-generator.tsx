"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  generateBlogDraft,
  type GenerateBlogDraftOutput,
} from "@/ai/flows/strategic-blog-publication";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  topic: z.string().min(10, "Please provide a more detailed topic."),
  keywords: z.string().min(3, "Please provide at least one keyword."),
  tone: z.string().min(2, "Please select a tone."),
});

export default function BlogGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateBlogDraftOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
      keywords: "",
      tone: "Informative",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await generateBlogDraft(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error Generating Draft",
        description: "There was an issue generating the blog post draft. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generate a New Draft</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Blog Topic</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'The impact of quantum computing on modern encryption'"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keywords (comma-separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., quantum, encryption, security" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tone of Voice</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a tone" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Professional">Professional</SelectItem>
                        <SelectItem value="Casual">Casual</SelectItem>
                        <SelectItem value="Informative">Informative</SelectItem>
                        <SelectItem value="Witty">Witty</SelectItem>
                        <SelectItem value="Technical">Technical</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isLoading ? "Generating..." : "Generate Draft"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="bg-secondary">
        <CardHeader>
          <CardTitle className="font-headline">Generated Draft</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border border-dashed p-8 text-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="text-muted-foreground">AI is thinking...</p>
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex items-center justify-center rounded-lg border border-dashed p-8 text-center h-full">
              <p className="text-muted-foreground">
                Your generated blog post will appear here.
              </p>
            </div>
          )}
          {result && (
            <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none rounded-lg bg-background p-6">
              <h2 className="font-headline">{result.title}</h2>
              <div dangerouslySetInnerHTML={{ __html: result.content.replace(/\n/g, '<br />') }} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
