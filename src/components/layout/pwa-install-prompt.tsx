"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Smartphone, Download, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const PWAInstallPrompt = () => {
  const [installPromptEvent, setInstallPromptEvent] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPromptEvent(event);
      if (isClient) {
        const lastDismissed = localStorage.getItem('pwaInstallDismissed');
        if (!lastDismissed) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [isClient]);

  useEffect(() => {
     if (!installPromptEvent || !isClient) return;

     const interval = setInterval(() => {
        const lastDismissed = localStorage.getItem('pwaInstallDismissed');
        if (lastDismissed) {
            const timeSinceDismissed = Date.now() - parseInt(lastDismissed, 10);
            if (timeSinceDismissed > 10 * 60 * 1000) { // 10 minutes
                setIsVisible(true);
                localStorage.removeItem('pwaInstallDismissed');
            }
        } else {
             setIsVisible(true);
        }
     }, 10 * 60 * 1000); // Check every 10 minutes

     return () => clearInterval(interval);
  }, [installPromptEvent, isClient]);

  const handleInstallClick = useCallback(async () => {
    if (!installPromptEvent) return;
    
    installPromptEvent.prompt();
    const { outcome } = await installPromptEvent.userChoice;
    
    if (outcome === 'accepted') {
      console.log('User accepted the PWA installation');
    } else {
      console.log('User dismissed the PWA installation');
    }
    
    setIsVisible(false);
    setInstallPromptEvent(null);
  }, [installPromptEvent]);

  const handleDismiss = useCallback(() => {
    setIsVisible(false);
    localStorage.setItem('pwaInstallDismissed', Date.now().toString());
  }, []);

  if (!isClient || !isVisible || !installPromptEvent) {
    return null;
  }

  return (
    <div className={cn(
        "fixed bottom-6 right-6 z-50 w-full max-w-sm p-4 rounded-2xl shadow-2xl glass-effect border border-primary/20",
        "animate-in slide-in-from-bottom-10 fade-in-50 duration-500"
    )}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 bg-primary/20 text-primary p-3 rounded-full">
            <Smartphone className="h-6 w-6" />
        </div>
        <div className="flex-grow">
          <h4 className="font-bold text-lg text-foreground">نصب تبدیلا</h4>
          <p className="text-sm text-muted-foreground mt-1">
            برای دسترسی سریع‌تر، برنامه را نصب کنید
          </p>
        </div>
        <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full" onClick={handleDismiss}>
          <X className="h-5 w-5" />
        </Button>
      </div>
      <div className="mt-4 flex gap-2">
        <Button variant="outline" className="flex-1 h-11" onClick={handleDismiss}>
            بعداً
        </Button>
        <Button className="flex-1 h-11" onClick={handleInstallClick}>
          <Download className="ml-2 h-5 w-5" />
          نصب
        </Button>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;
