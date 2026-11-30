"use client";

import { useEffect, useRef, useState } from "react";

// Who visitors can reach on WhatsApp, grouped by what they need.
// To change a contact: edit the label, the name, or the number below.
// Numbers are written with the country code and no "+", spaces or dashes.
const WHATSAPP_CONTACTS = [
  {
    label: "General questions about Islam",
    name: "Muhammad Aswad",
    number: "5016348892",
    message: "Hello, I found you through the Islamic Dawah Center of Belize website and have a question about Islam.",
  },
  {
    label: "Donations and support",
    name: "Nuri Muhammad",
    number: "5016230077",
    message: "Hello, I found you through the Islamic Dawah Center of Belize website and would like to ask about donating or supporting the Center.",
  },
  {
    label: "Sisters' enquiries",
    name: "Kerby Bennett",
    number: "5016381411",
    message: "Hello, I found you through the Islamic Dawah Center of Belize website and have a sisters' enquiry.",
  },
];

const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function Birdcomponent() {
  const [shouldPulse, setShouldPulse] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Pulse animation every 5 seconds to catch attention
    const pulseInterval = setInterval(() => {
      setShouldPulse(true);
      setTimeout(() => setShouldPulse(false), 2000); // Pulse for 2 seconds
    }, 5000);

    return () => {
      clearInterval(pulseInterval);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    // Close the menu when the visitor clicks elsewhere or presses Escape
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-4 md:right-8 md:bottom-8 z-[100] flex flex-col items-end gap-3"
    >
      {/* Chooser menu */}
      {isOpen && (
        <div
          id="whatsapp-chooser"
          className="w-[min(18rem,calc(100vw-2rem))] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
        >
          <div className="bg-[#25D366] text-white px-4 py-3 flex items-center gap-2 font-bold text-sm">
            <WhatsAppIcon className="w-5 h-5 fill-current shrink-0" />
            Chat with us on WhatsApp
          </div>
          <ul className="divide-y divide-gray-100">
            {WHATSAPP_CONTACTS.map((contact) => (
              <li key={contact.number}>
                <a
                  href={whatsappLink(contact.number, contact.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 hover:bg-teal-50 focus:bg-teal-50 focus:outline-none transition-colors"
                >
                  <span className="block text-sm font-semibold text-gray-900">
                    {contact.label}
                  </span>
                  <span className="block text-xs text-gray-500">
                    {contact.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Button: label + parrot */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="whatsapp-chooser"
        aria-label="Need help? Chat with us on WhatsApp"
        className="group cursor-pointer flex flex-col items-end gap-2 bg-transparent border-0 p-0"
      >
        {!isOpen && (
          <span className="relative bg-[#25D366] text-white px-4 py-2 rounded-xl shadow-xl whitespace-nowrap text-sm font-bold flex items-center gap-2 border-2 border-white">
            Need help?
            <WhatsAppIcon className="w-5 h-5 fill-current" />
            {/* Tooltip Arrow */}
            <span className="absolute -bottom-2 right-6 w-4 h-4 bg-[#25D366] rotate-45 border-r-2 border-b-2 border-white -z-10"></span>
          </span>
        )}

        {/* Parrot with pulsing animation */}
        <span
          className={`block transition-transform duration-300 w-[70px] h-[70px] md:w-[100px] md:h-[100px] group-hover:scale-110
          ${shouldPulse && !isOpen ? "animate-pulse-grow" : ""}`}
          style={{
            backgroundImage: "url(/keel-bird-reading.png)",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        ></span>
      </button>
    </div>
  );
}
