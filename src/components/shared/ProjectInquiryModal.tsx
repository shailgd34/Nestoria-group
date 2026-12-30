'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui';
import { Typography } from '@/components/ui/Typography';
import { siteConfig } from '@/config/site';
import { projectsData } from '@/data/projects';

export interface ProjectInquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultProjectTitle?: string;
  mode?: 'inquiry' | 'site-visit';
}

/**
 * Reusable accessible booking & project inquiry modal wired to verified
 * Nestoria contact channels.
 */
export function ProjectInquiryModal({
  open,
  onClose,
  defaultProjectTitle = 'Nestoria Atulyam',
  mode = 'inquiry',
}: ProjectInquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const project = selectedProject ?? defaultProjectTitle;

  const handleClose = () => {
    setSubmitted(false);
    setSelectedProject(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const modalTitle =
    mode === 'site-visit' ? 'Book a Site Visit' : 'Request Project Details';
  const modalDescription =
    mode === 'site-visit'
      ? 'Schedule a guided inspection of our Dholera SIR townships with our advisory team.'
      : 'Receive verified survey documents, plot availability, and layout plans from Nestoria Group.';

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={modalTitle}
      description={modalDescription}
      size="md"
    >
      {submitted ? (
        <div className="space-y-5 py-4">
          <div className="flex items-start gap-3 border border-border bg-background-alt p-5">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-foreground"
              strokeWidth={1.5}
            />
            <div className="space-y-1.5">
              <Typography variant="h4" as="h3">
                Request Recorded
              </Typography>
              <Typography variant="body-sm" tone="muted">
                Thank you, {name}. Our property advisory team will reach out regarding{' '}
                <strong className="font-medium text-foreground">{project}</strong> on{' '}
                {phone}. For immediate assistance, call{' '}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  {siteConfig.contact.phone}
                </a>
                .
              </Typography>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <Button variant="primary" size="md" onClick={handleClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Full Name"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Phone / WhatsApp Number"
              type="tel"
              placeholder="+91 98XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Email Address (Optional)"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Select
              label="Select Project"
              value={project}
              onChange={(e) => setSelectedProject(e.target.value)}
              options={projectsData.map((item) => ({
                label: `${item.title} — ${item.location}`,
                value: item.title,
              }))}
            />
          </div>

          <Textarea
            label="Preferred Plot Size / Questions"
            placeholder="Share your preferred plot size or preferred site visit date..."
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Direct line: {siteConfig.contact.phone}</span>
            </a>

            <Button
              type="submit"
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              {mode === 'site-visit' ? 'Confirm Site Visit' : 'Submit Inquiry'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
