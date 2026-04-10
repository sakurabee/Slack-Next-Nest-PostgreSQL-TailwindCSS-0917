/**
 * CustomizeTabs — thin wrapper around AdminTabShell for the Customize page.
 * Uses a narrower max tab width to fit 5 tabs.
 */
'use client';

import { ReactNode } from 'react';
import { AdminTabShell } from './AdminUI';
import type { CustomizeTab } from '../../../../types/customize.types';

type Tab = { label: string; value: CustomizeTab };

type Props = {
  tabs: Tab[];
  active: CustomizeTab;
  onChange: (value: CustomizeTab) => void;
  children: ReactNode;
};

export function CustomizeTabs({ tabs, active, onChange, children }: Props) {
  return (
    <AdminTabShell
      tabs={tabs}
      active={active}
      onChange={(v) => onChange(v as CustomizeTab)}
      maxTabWidth="max-w-[150px]"
    >
      {children}
    </AdminTabShell>
  );
}
