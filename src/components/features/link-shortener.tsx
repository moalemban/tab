"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { shortenLink } from '@/ai/flows/shorten-link-flow';
import { Loader2, Link as LinkIcon, Copy } from 'lucide-react';
import { ZodError } from 'zod';

const FormSchema = z.object({
  url: z.string().url({ message: 'لطفا یک آدرس اینترنتی معتبر وارد کنید.' }),
});

type FormValues = z.infer<typeof FormSchema>;

export default function LinkShortener() {
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setShortUrl('');

    try {
      const result = await shortenLink({ url: data.url });
      setShortUrl(result.shortUrl);
      toast({
        title: 'موفقیت!',
        description: 'لینک شما با موفقیت کوتاه شد.',
      });
    } catch (error: any) {
      console.error(error);
      let description = 'مشکلی در ارتباط با سرور رخ داد.';
      if (error instanceof ZodError) {
        description = error.errors[0].message;
      } else if (error.message) {
        description = error.message;
      }
      toast({
        title: 'خطا در کوتاه‌سازی لینک',
        description,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handleCopy = () => {
    if (!shortUrl) return;
    navigator.clipboard.writeText(shortUrl);
    toast({
      title: 'کپی شد!',
      description: 'لینک کوتاه شده در کلیپ‌بورد کپی شد.',
    });
  };

  return (
    <CardContent className="space-y-4">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="url-input" className="text-muted-foreground">
            آدرس اینترنتی (URL) را وارد کنید
          </Label>
          <Input
            id="url-input"
            dir="ltr"
            {...register('url')}
            placeholder="https://example.com/very/long/url/to/shorten"
            className="h-12 text-lg text-center"
          />
          {errors.url && <p className="text-sm text-destructive mt-1">{errors.url.message}</p>}
        </div>

        <Button type="submit" disabled={loading} className="w-full h-12 text-base">
          {loading ? (
            <>
              <Loader2 className="ml-2 h-5 w-5 animate-spin" />
              در حال پردازش...
            </>
          ) : (
            <>
              <LinkIcon className="ml-2 h-5 w-5" />
              کوتاه کن
            </>
          )}
        </Button>
      </form>
      
      {shortUrl && (
        <div className="space-y-2">
            <Label className="text-muted-foreground">لینک کوتاه شده</Label>
            <div className="relative">
                <Input
                    readOnly
                    value={shortUrl}
                    className="h-12 text-lg text-center bg-muted/50 font-mono tracking-wider pr-12"
                    dir="ltr"
                />
                <Button variant="ghost" size="icon" className="absolute top-1/2 left-2 -translate-y-1/2 text-muted-foreground" onClick={handleCopy}>
                    <Copy className="h-5 w-5"/>
                </Button>
            </div>
        </div>
      )}

    </CardContent>
  );
}
