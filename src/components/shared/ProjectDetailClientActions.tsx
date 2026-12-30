'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProjectInquiryModal } from '@/components/shared/ProjectInquiryModal';

export function ProjectDetailClientActions({
  projectTitle,
}: {
  projectTitle: string;
}) {
  const [modalMode, setModalMode] = useState<'inquiry' | 'site-visit' | null>(null);

  return (
    <>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button
          variant="primary"
          size="lg"
          rightIcon={<ArrowRight className="h-4 w-4" />}
          onClick={() => setModalMode('site-visit')}
        >
          Book a Site Visit
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => setModalMode('inquiry')}
        >
          Request Survey &amp; Legal Docs
        </Button>
      </div>

      <ProjectInquiryModal
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        defaultProjectTitle={projectTitle}
        mode={modalMode ?? 'inquiry'}
      />
    </>
  );
}
