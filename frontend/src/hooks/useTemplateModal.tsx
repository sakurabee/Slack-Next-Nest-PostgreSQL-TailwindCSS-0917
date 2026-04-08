// hooks/useTemplateModal.ts
import { useState, useCallback, useEffect } from 'react';
import { TEMPLATES } from '@/components/Layout/templates/TemplateModal/constants';
import { Template } from '@/components/Layout/templates/TemplateModal/types';

interface UseTemplateModalProps {
  initialTemplateId?: string;
  channelId?: string;
  onTemplateApplied?: (templateId: string, data: any) => void;
}

export function useTemplateModal({ 
  initialTemplateId, 
  channelId, 
  onTemplateApplied 
}: UseTemplateModalProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState(initialTemplateId || TEMPLATES[0].id);
  const [activeTab, setActiveTab] = useState("overview");
  const [templateData, setTemplateData] = useState<Record<string, any>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedTemplate = TEMPLATES.find(t => t.id === selectedTemplateId) || TEMPLATES[0];

  const handleTemplateChange = useCallback((templateId: string) => {
    setSelectedTemplateId(templateId);
    setActiveTab("overview");
    setError(null);
  }, []);

  const handleOpen = useCallback(() => {
    setIsOpen(true);
    setError(null);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setError(null);
  }, []);

  const handleNext = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Validate required fields
      if (selectedTemplateId === 'project-starter-kit' && !templateData.projectDescription) {
        throw new Error('Please add a project description');
      }

      // Save template configuration
      const response = await fetch('/api/templates/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId: selectedTemplateId,
          channelId,
          data: templateData,
        }),
      });

      if (!response.ok) throw new Error('Failed to apply template');
      
      const result = await response.json();
      onTemplateApplied?.(selectedTemplateId, result);
      setIsOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [selectedTemplateId, templateData, channelId, onTemplateApplied]);

  const updateTemplateData = useCallback((key: string, value: any) => {
    setTemplateData(prev => ({ ...prev, [key]: value }));
  }, []);

  return {
    isOpen,
    selectedTemplate,
    selectedTemplateId,
    activeTab,
    setActiveTab,
    templateData,
    isLoading,
    error,
    handleOpen,
    handleClose,
    handleNext,
    handleTemplateChange,
    updateTemplateData,
    templates: TEMPLATES,
  };
}