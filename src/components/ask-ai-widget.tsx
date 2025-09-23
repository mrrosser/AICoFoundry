
"use client";

import { useEffect, useState } from 'react';
import Head from 'next/head';
import { Button } from './ui/button';
import { MessageSquare } from 'lucide-react';

export function AskAiWidget() {
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);

  useEffect(() => {
    // This is a bit of a workaround to listen for the widget's own close event.
    // We assume the widget adds a class or attribute when it's open.
    // This might need adjustment based on how the widget actually behaves.
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
          const widgetElement = document.querySelector('elevenlabs-convai');
          if (widgetElement && (widgetElement as HTMLElement).style.display === 'none') {
            setIsWidgetOpen(false);
          }
        }
      });
    });

    const widgetElement = document.querySelector('elevenlabs-convai');
    if (widgetElement) {
      observer.observe(widgetElement, { attributes: true });
    }

    return () => observer.disconnect();
  }, []);


  const handleButtonClick = async () => {
    try {
      // Wait until the custom element is defined and ready
      await customElements.whenDefined('elevenlabs-convai');
      
      const widget = document.querySelector('elevenlabs-convai') as any;
      if (widget && typeof widget.open === 'function') {
        widget.open();
        setIsWidgetOpen(true);
      } else {
        throw new Error('ElevenLabs Convai widget not found or .open() method is not available.');
      }
    } catch (error) {
       console.error(error);
    }
  };

  return (
    <>
      <Head>
        <script src="https://unpkg.com/@elevenlabs/convai-widget-embed" async type="text/javascript"></script>
      </Head>
      
      {/* The custom element is placed here. It will be hidden via CSS until the button is clicked. */}
      <elevenlabs-convai 
        agent-id="agent_3701k5f4rp0wf9jbze3pwte684pj"
        style={{ display: 'none' }} // Initially hidden
      ></elevenlabs-convai>

      <Button size="lg" className="mt-8" onClick={handleButtonClick}>
        <MessageSquare className="mr-2 h-5 w-5" />
        Ask our AI
      </Button>
    </>
  );
}
