"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRight, Mail, X } from "lucide-react";
import { siInstagram } from "simple-icons";

export default function ContactCard() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="contact-panel group w-full cursor-pointer p-8 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:p-14">
        <span className="block text-xs uppercase tracking-[0.14em] text-blue-100/80">04 / have a project in mind?</span>
        <span className="mt-4 block font-display text-4xl font-bold tracking-tight sm:text-7xl">
          Work with me <span aria-hidden className="inline-block transition-transform group-hover:translate-x-3 motion-reduce:transition-none">→</span>
        </span>
        <span className="mt-7 block text-xs tracking-wide text-blue-100/80">Get in touch ↗</span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="contact-backdrop" />
        <Dialog.Popup className="contact-dialog">
          <div className="contact-dialog-top">
            <span className="section-label">04 / contact</span>
            <Dialog.Close className="contact-dialog-close" aria-label="Close contact dialog"><X size={20} aria-hidden /></Dialog.Close>
          </div>
          <Dialog.Title className="contact-dialog-title">Let’s make<br />something <span>great.</span></Dialog.Title>
          <Dialog.Description className="contact-dialog-description">Have an idea, a question, or a project in mind? Get in touch.</Dialog.Description>
          <div className="contact-methods">
            <a className="contact-method" href="mailto:sw1ftz@bytefronts.com">
              <Mail size={20} aria-hidden />
              <span><small>Email</small><strong>sw1ftz@bytefronts.com</strong></span>
              <ArrowUpRight size={18} aria-hidden />
            </a>
            <a className="contact-method" href="https://www.instagram.com/sw1ft_zyyy/" target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={siInstagram.path} /></svg>
              <span><small>Instagram</small><strong>@sw1ft_zyyy</strong></span>
              <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

