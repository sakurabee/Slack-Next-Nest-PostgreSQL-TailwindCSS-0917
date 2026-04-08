// components/Layout/templates/TemplateModal/index.tsx
'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

const TemplateModalClient = dynamic(
    () => import('./TemplateModalClient'),
    { ssr: false }
);

interface TemplateModalProps {
    onClose: () => void;
    channelName?: string;
    channelId?: string;
}

export default function TemplateModal({ onClose, channelName, channelId }: TemplateModalProps) {
    const [isOpen, setIsOpen] = useState(true);

    const handleClose = () => {
        setIsOpen(false);
        onClose();
    };

    const handleNext = () => {
        setIsOpen(false);
        onClose();
    };

    return (
        <TemplateModalClient
            isOpen={isOpen}
            onClose={handleClose}
            onNext={handleNext}
            channelName={channelName}
            channelId={channelId}
        />
    );
}