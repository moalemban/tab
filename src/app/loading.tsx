import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Loader, Sparkles, Star, Heart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Loading() {
  const logo = PlaceHolderImages.find(p => p.id === 'logo');

  return (
    <div className="gradient-bg flex items-center justify-center min-h-screen p-4">
      <div className="text-center p-6 sm:p-8 glass-effect rounded-3xl shadow-2xl flex flex-col items-center gap-4 w-full max-w-sm">
        <div className="relative mb-2">
            <div className="absolute -inset-2 bg-primary/30 rounded-full blur-xl animate-pulse"></div>
            <div className="relative w-24 h-24 p-4 bg-primary/10 rounded-full flex items-center justify-center animate-float">
                {logo && (
                <Image
                    src={logo.imageUrl}
                    width={60}
                    height={60}
                    alt="لوگوی تبدیلا"
                    data-ai-hint={logo.imageHint}
                />
                )}
            </div>
        </div>

        <h1 className="text-3xl font-bold gradient-text flex items-center gap-2">
            <Loader className="w-7 h-7 text-primary/80 animate-spin" />
            تبدیلا
        </h1>
        
        <p className="text-lg text-muted-foreground font-medium">
            در حال بارگذاری<span className="animate-ellipsis"></span>
        </p>

        <Separator className="my-2" />

        <div className="flex justify-around w-full text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>سریع</span>
            </div>
            <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-blue-400" />
                <span>دقیق</span>
            </div>
             <div className="flex items-center gap-1">
                <Heart className="w-4 h-4 text-pink-400" />
                <span>محبوب</span>
            </div>
        </div>
        
        <p className="text-xs text-muted-foreground/70 pt-2">نسخه 1.1.0</p>
      </div>
    </div>
  );
}
