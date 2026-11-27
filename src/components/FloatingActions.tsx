import { Phone, MessageCircle } from 'lucide-react';

const FloatingActions = () => {
  const phoneNumberIntl = '+919959059632';
  const whatsappLink = `https://wa.me/919959059632`;
  const phoneLink = `tel:${phoneNumberIntl}`;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end space-y-3">
      <a
        href={phoneLink}
        aria-label="Call us"
        className="group inline-flex items-center justify-center w-14 h-14 rounded-full bg-pink-600 hover:bg-pink-700 text-white shadow-lg shadow-pink-600/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
      >
        <Phone className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400"
      >
        <span className="relative inline-flex items-center justify-center">
          <MessageCircle className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
          <Phone className="h-3.5 w-3.5 absolute" strokeWidth={3} />
        </span>
      </a>
    </div>
  );
};

export default FloatingActions;


