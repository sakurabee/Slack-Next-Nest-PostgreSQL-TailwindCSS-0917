"use client";

// RJC

import { createContext, useContext, useState } from "react";

const TabsContext = createContext<any>(null);

export function Tabs({ defaultValue, children }: any) {
  const [value, setValue] = useState(defaultValue);

  return (
    <TabsContext.Provider value={{ value, setValue }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

export const useTabs = () => useContext(TabsContext);