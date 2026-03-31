'use client'

// @author:Ra IlGwon

import { useTabs } from "./Taps";
export function TabsContent({ value, children }: any) {
  const { value: active } = useTabs();

  if (active !== value) return null;

  return <div className="mt-4 ml-[10px]">{children}</div>;
}