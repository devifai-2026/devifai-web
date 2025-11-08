'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, Loader2, User, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

type Message = {
  text: string;
  isUser: boolean;
};

export default function DevifAIAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleInitialGreeting = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/devifai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: [], query: "Hello" }),
      });
      const data = await response.json();
      setMessages([{ text: data.response, isUser: false }]);
    } catch (error) {
      console.error('Error fetching initial greeting:', error);
      setMessages([{ text: "Sorry, I'm having trouble connecting. Please try again later.", isUser: false }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    handleInitialGreeting();
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { text: input, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/devifai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: messages,
          query: input,
        }),
      });
      const data = await response.json();
      const botMessage: Message = { text: data.response, isUser: false };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = { text: "Sorry, something went wrong. Please try again.", isUser: false };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-[70vh] shadow-lg border-primary/20">
      <CardHeader className="flex flex-row items-center gap-3">
         <Avatar>
          <AvatarFallback><Bot /></AvatarFallback>
        </Avatar>
        <div>
          <p className="text-lg font-semibold">DevifAI Assistant</p>
          <p className="text-sm text-muted-foreground">Your smart software consultant</p>
        </div>
      </CardHeader>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-end gap-2',
                message.isUser ? 'justify-end' : 'justify-start'
              )}
            >
              {!message.isUser && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback><Bot /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xs rounded-lg p-3 text-sm md:max-w-md',
                  message.isUser
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                {message.text}
              </div>
               {message.isUser && (
                <Avatar className="h-8 w-8">
                   <AvatarFallback><User /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-end gap-2 justify-start">
               <Avatar className="h-8 w-8">
                 <AvatarFallback><Bot /></AvatarFallback>
               </Avatar>
               <div className="max-w-xs rounded-lg p-3 text-sm md:max-w-md bg-muted">
                 <Loader2 className="h-5 w-5 animate-spin" />
               </div>
             </div>
          )}
        </div>
      </ScrollArea>
      <CardFooter className="border-t p-4">
        <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
