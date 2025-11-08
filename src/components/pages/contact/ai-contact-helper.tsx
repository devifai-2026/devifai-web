"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  aiDrivenContact,
  type AIDrivenContactOutput,
} from "@/ai/flows/ai-driven-contact";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Bot, Loader2, User } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  query: z.string().min(10, "Please describe your needs in more detail."),
});

type Message = {
  role: 'user' | 'assistant' | 'system';
  content: string;
  recommendation?: string;
};

export default function AiContactHelper() {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! How can I help you today? For example, are you looking for a price or do you want to discuss an idea?" }
  ]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: values.query };
    setMessages(prev => [...prev, userMessage]);

    try {
      const { recommendation } = await aiDrivenContact({ query: values.query });
      let content = "";
      let recommendedOption = "";

      if (recommendation.includes("Get a Free Quote")) {
        content = "It sounds like you're looking for a price estimate. The best way to get that is to request a free quote. You can provide some details and we'll get back to you with an estimate.";
        recommendedOption = "Get a Free Quote";
      } else if (recommendation.includes("Book a Free Consultation")) {
        content = "It seems you're ready to discuss your project in more detail. Booking a free consultation is the perfect next step. We can talk through your ideas and see how we can help.";
        recommendedOption = "Book a Free Consultation";
      } else {
        content = "I can help you decide how to proceed. What are you looking to do today?";
      }

      const assistantMessage: Message = { role: 'assistant', content, recommendation: recommendedOption };
      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error(error);
      const errorMessage: Message = { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now. Please use the contact form to reach out." };
      setMessages(prev => [...prev, errorMessage]);
      toast({
        title: "AI Assistant Error",
        description: "There was an issue with the AI assistant. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      form.reset();
    }
  }

  return (
    <Card className="flex flex-col h-full">
      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {messages.map((message, index) => (
                <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : '')}>
                    {message.role === 'assistant' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                    <div className={cn(
                        "rounded-lg p-3 max-w-[85%]",
                        message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                    )}>
                        <p className="text-sm">{message.content}</p>
                        {message.recommendation && (
                            <Button asChild size="sm" className="mt-3">
                                <Link href="/contact">
                                    {message.recommendation}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        )}
                    </div>
                     {message.role === 'user' && <User className="h-6 w-6 text-muted-foreground flex-shrink-0" />}
                </div>
            ))}
             {isLoading && (
                <div className="flex items-start gap-3">
                    <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                    <div className="rounded-lg p-3 bg-secondary">
                        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                    </div>
                </div>
            )}
        </div>
        <div className="mt-4 pt-4 border-t">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
            <FormField
              control={form.control}
              name="query"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I want a quote for a new mobile app...'"
                      {...field}
                      className="min-h-[40px]"
                      rows={1}
                      disabled={isLoading}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            form.handleSubmit(onSubmit)();
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} size="icon">
                <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </Form>
        </div>
      </CardContent>
    </Card>
  );
}
