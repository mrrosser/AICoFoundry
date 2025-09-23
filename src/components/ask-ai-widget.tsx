
'use client';

import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import React from 'react';

export function AskAiWidget() {
  const handleButtonClick = async () => {
    try {
      // Ensure the custom element is defined before trying to use it
      await customElements.whenDefined('elevenlabs-convai');
      const widget = document.querySelector('elevenlabs-convai');

      if (widget && 'open' in widget && typeof widget.open === 'function') {
        widget.open();
      } else {
        console.error(
          'ElevenLabs Convai widget not found or .open() method is not available.'
        );
      }
    } catch (error) {
      console.error('Error opening ElevenLabs Convai widget:', error);
    }
  };

  return (
    <>
      {/* The widget is placed here but can be controlled from anywhere */}
      <elevenlabs-convai agent-id="agent_3701k5f4rp0wf9jbze3pwte684pj" />

      <div className="mt-8">
        <Button onClick={handleButtonClick} size="lg">
          <Sparkles className="mr-2 h-5 w-5" />
          Ask our AI
        </Button>
      </div>
    </>
  );
}
