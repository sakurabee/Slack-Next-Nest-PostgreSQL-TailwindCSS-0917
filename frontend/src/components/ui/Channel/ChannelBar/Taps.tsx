"use client";

// @author:Ra IlGwon

import { createContext, useContext, useState } from "react";
const TabsContext = createContext<any>(null);

export function Tabs({ defaultValue, children }: any) {
  const [value, setValue] = useState(defaultValue);

  return (
    <TabsContext.Provider value={{ value, setValue }}>
      <div className="ml-3.5">{children}</div>
    </TabsContext.Provider>
  );
}

export const useTabs = () => useContext(TabsContext);