"use client";

import { createContext, useContext, useState } from "react";

type ContextType = {
  isLoading: boolean;
  startLoading: () => void;
  stopLoading: () => void;
};

const RouteLoadingContext = createContext<ContextType | null>(null);

export function RouteLoadingProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);

  const startLoading = () => setIsLoading(true);
  const stopLoading = () => setIsLoading(false);

  return (
    <RouteLoadingContext.Provider value={{ isLoading, startLoading, stopLoading }}>
      {children}

      {/* 🔥 Global Overlay */}
      {isLoading && (
        <div className="fixed inset-0 top-[60%] z-[9999] flex items-center justify-center transition-all duration-300">
          <div className="flex flex-col items-center gap-4">
            <div className="w-11 h-11 border-5 border-blue-500 border-t-transparent rounded-full animate-spin" />
            {/* <div className="flex space-x-2">
              <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div> */}
            <p className="text-sm text-gray-600">Loading...</p>
          </div>
        </div>
      )}
    </RouteLoadingContext.Provider>
  );
}

export function useRouteLoading() {
  const ctx = useContext(RouteLoadingContext);
  if (!ctx) throw new Error("useRouteLoading must be used within provider");
  return ctx;
}