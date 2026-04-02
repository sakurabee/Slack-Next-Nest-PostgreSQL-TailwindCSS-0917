'use client';

import { useState } from 'react';
import FeatureItem from './feature-item';
import { Button } from './button';

const features = [
  {
    id: 'unlimited-history',
    title: 'Unlimited message history',
    description:
      "Search and view all of your team's public messages and files, which are stored indefinitely on a paid plan.",
    defaultExpanded: true,
    hasCheckmark: true,
  },
  {
    id: 'group-meetings',
    title: 'Group meetings with AI notes',
    description:
      'Use huddles in channels to get the whole team aligned. Share your screen, annotate and enable live captions.',
    defaultExpanded: false,
    hasCheckmark: false,
  },
  {
    id: 'work-organizations',
    title: 'Work with people at other organizations',
    description:
      'Make collaborating with outside partners and clients as fast and simple as working with in-house teams.',
    defaultExpanded: false,
    hasCheckmark: false,
  },
  {
    id: 'ai-summaries',
    title: 'AI conversation summaries',
    description:
      'Get up to speed in any channel or thread with one click',
    defaultExpanded: false,
    hasCheckmark: false,
    
  },
];

export default function FeatureList() {
  const [checkd, setChecked] = useState(false)
  const [expandedFeatures, setExpandedFeatures] = useState<Set<string>>(
    new Set(['unlimited-history'])
  );

  const toggleFeature = (id: string) => {
    setExpandedFeatures((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
    console.log(id);
    
  };

  return (
    <div className="space-y-1 h-[312px]">
      {features.map((feature) => (
        <FeatureItem
          key={feature.id}
          {...feature}
          setChecked = {setChecked}
          isExpanded={expandedFeatures.has(feature.id)}
          onToggle={() => toggleFeature(feature.id)}
        />
      ))}

      <Button
        variant="link"
        className="h-auto  mt-[12px] p-0 text-cyan-400 hover:text-cyan-300 hover:no-underline border-none bg-inherit text-[#236fa9] "
      >
        <svg xmlns="http://www.w3.org/2000/svg" width='15px' height='15px' viewBox="0 0 20 20" margin-right='10px' data-9du="true" data-qa="plus-filled" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M11 3.5a1 1 0 1 0-2 0V9H3.5a1 1 0 0 0 0 2H9v5.5a1 1 0 1 0 2 0V11h5.5a1 1 0 1 0 0-2H11z" clip-rule="evenodd"></path></svg>
        <h2 className='ml-[15px] text-[15px]'>Compare plans</h2>
      </Button>
    </div>
  );
}
