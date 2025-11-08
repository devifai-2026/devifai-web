'use client';

import { streamFlow } from '@genkit-ai/next/client';
import { useRef, useState, type FormEvent, useEffect } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ChatMessage {
  role: 'user' | 'model';
  message: string;
}

export function BookingAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input) return;

    const userMessage: ChatMessage = { role: 'user', message: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    const newMessages = [...messages, userMessage];

    try {
      const stream = streamFlow('bookingAssistantFlow', {
        history: newMessages.map(msg => ({
          role: msg.role,
          content: [{ text: msg.message }]
        })),
      });

      let modelResponse = '';
      const modelMessage: ChatMessage = { role: 'model', message: '' };
      setMessages((prev) => [...prev, modelMessage]);

      for await (const chunk of stream) {
        if (chunk) {
            modelResponse += chunk;
            setMessages((prev) =>
              prev.map((msg, i) =>
                i === prev.length - 1
                  ? { ...msg, message: modelResponse }
                  : msg
              )
            );
        }
      }
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage: ChatMessage = {
        role: 'model',
        message: 'Sorry, I am having trouble connecting. Please try again later.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  return (
    <Card className="h-[70vh] flex flex-col">
       <CardHeader>
        <div className="flex items-center gap-4">
            <Avatar>
                <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle className="font-headline">DevifAI Assistant</CardTitle>
                <p className="text-sm text-green-500">● Online</p>
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
        <ScrollArea className="flex-1 pr-4" >
          <div className="space-y-4" ref={scrollAreaRef}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'model' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`rounded-lg px-4 py-2 max-w-sm ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  {msg.message}
                </div>
                 {msg.role === 'user' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <form ref={formRef} onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder="Type your message..."
            autoFocus
          />
          <Button type="submit" size="icon" disabled={!input}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
