"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { PostHogProvider } from "./PostHogProvider";
import MetaPixelView from "./MetaPixelView";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <PostHogProvider>
      <QueryClientProvider client={queryClient}>
        <MetaPixelView />
        <Sonner />
        {children}
      </QueryClientProvider>
    </PostHogProvider>
  );
}
