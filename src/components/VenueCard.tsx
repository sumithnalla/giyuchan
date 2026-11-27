import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Monitor,
  IndianRupee,
  Sparkles,
  Images,
  ChevronLeft,
  ChevronRight,
  X,
  Clock
} from 'lucide-react';

interface VenueCardProps {
  venue: {
    id: string;
    name: string;
    image: string;
    galleryImages: string[];
    price: number;
    baseMembers: number;
    screenSize: string;
    decorationFee: number;
    slots: string[]; // kept in type for compatibility but not used in render
    features: string[];
    refundPolicy: string;
  };
}

const VenueCard = ({ venue }: VenueCardProps) => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [showGallery, setShowGallery] = useState<boolean>(false);
  const [galleryImageIndex, setGalleryImageIndex] = useState<number>(0);

  // Auto-rotate slideshow only when not hovered and there are multiple images
  useEffect(() => {
    if (!isHovered && venue.galleryImages && venue.galleryImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) =>
          prev === venue.galleryImages.length - 1 ? 0 : prev + 1
        );
      }, 3000);
      return () => clearInterval(interval);
    }
    return;
  }, [isHovered, venue.galleryImages]);

  const handleBookNow = (venueId: string) => {
    // use template literal correctly
    navigate(`/payment?venue=${venueId}`);
  };

  const openGallery = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!venue.galleryImages || venue.galleryImages.length === 0) return;
    setGalleryImageIndex(0);
    setShowGallery(true);
  };

  const closeGallery = () => {
    setShowGallery(false);
  };

  const nextGalleryImage = () => {
    if (!venue.galleryImages || venue.galleryImages.length === 0) return;
    setGalleryImageIndex((prev) =>
      prev === venue.galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevGalleryImage = () => {
    if (!venue.galleryImages || venue.galleryImages.length === 0) return;
    setGalleryImageIndex((prev) =>
      prev === 0 ? venue.galleryImages.length - 1 : prev - 1
    );
  };

  return (
    <>
      <div className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-purple-200/50 transition-all duration-500 h-full flex flex-col border border-gray-100">
        <div
          className="relative overflow-hidden aspect-video"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img
            src={
              venue.galleryImages && venue.galleryImages.length > 0
                ? venue.galleryImages[currentImageIndex]
                : venue.image
            }
            alt={`${venue.name} - Premium private theater venue`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

          {/* Gallery Button (only if gallery images exist) */}
          {venue.galleryImages && venue.galleryImages.length > 0 && (
            <button
              onClick={openGallery}
              className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-sm"
              aria-label="Open gallery"
            >
              <Images className="h-4 w-4" />
            </button>
          )}

          {/* Slideshow indicators (only if multiple images) */}
          {venue.galleryImages && venue.galleryImages.length > 1 && (
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {venue.galleryImages.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex ? 'bg-white shadow-sm' : 'bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-4 md:p-6 flex-1 flex flex-col">
          <div className="mb-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-start md:gap-4 space-y-3 md:space-y-0">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 text-center md:text-left">
                {venue.name}
              </h3>

              <div className="inline-block px-4 py-3 bg-purple-50 text-purple-800 rounded-full mx-auto md:mx-0 flex-shrink-0 border border-purple-100 font-bold">
                <div className="flex items-center justify-center gap-1">
                  <IndianRupee className="h-6 w-6 flex-shrink-0" />
                  <span className="text-xl sm:text-2xl font-bold">{venue.price}</span>
                </div>
                <div className="text-sm sm:text-base text-center mt-1 leading-tight text-purple-700 font-bold">
                  {venue.name === 'Aura' && '(for 6 or less people)'}
                  {venue.name === 'Lunar' && '(for 4 or less people)'}
                  {venue.name === 'Minimax' && '(for 8 or less people)'}
                  {venue.name === 'Couple' && '(for 2 people)'}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-5 mb-6 flex-1">
            <div className="flex items-start gap-3 text-gray-700 font-bold">
              <Users className="h-5 md:h-6 w-5 md:w-6 text-purple-600 flex-shrink-0" />
              <span className="text-base sm:text-lg leading-relaxed">{venue.features[0]}</span>
            </div>

            <div className="flex items-start gap-3 text-gray-700 font-bold">
              <Monitor className="h-5 md:h-6 w-5 md:w-6 text-purple-600 flex-shrink-0" />
              <span className="text-base sm:text-lg leading-relaxed">{venue.screenSize}</span>
            </div>

            {venue.name === 'Couple' ? (
              <div className="flex items-start gap-3 text-gray-700 font-bold">
                <Sparkles className="h-5 md:h-6 w-5 md:w-6 text-purple-600 flex-shrink-0" />
                <span className="text-base sm:text-lg leading-relaxed">{venue.features[1]}</span>
              </div>
            ) : (
              <div className="flex items-start gap-3 text-gray-700 font-bold">
                <Sparkles className="h-5 md:h-6 w-5 md:w-6 text-purple-600 flex-shrink-0" />
                <span className="text-base sm:text-lg leading-relaxed">Decoration fee: ₹{venue.decorationFee}</span>
              </div>
            )}
          </div>

          {/* Book Now placed right after decoration fee (timings removed) */}
          <button
            onClick={() => handleBookNow(venue.id)}
            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 sm:py-4 px-4 rounded-xl transition-colors duration-300 font-bold text-lg sm:text-xl mt-auto shadow-sm"
            aria-label={`Book ${venue.name} venue now`}
          >
            Book Now
          </button>

          <p className="text-gray-600 text-sm sm:text-base mt-4 text-center leading-relaxed font-bold">
            {venue.refundPolicy}
          </p>
        </div>
      </div>

      {/* Gallery Modal (only show if images exist) */}
      {showGallery && venue.galleryImages && venue.galleryImages.length > 0 && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={closeGallery}
              className="absolute top-4 right-4 text-white hover:text-pink-400 transition-colors duration-300 z-10"
              aria-label="Close gallery"
            >
              <X className="h-8 w-8" />
            </button>

            {/* Previous button */}
            <button
              onClick={prevGalleryImage}
              className="absolute left-4 text-white hover:text-pink-400 transition-colors duration-300 z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>

            {/* Next button */}
            <button
              onClick={nextGalleryImage}
              className="absolute right-4 text-white hover:text-pink-400 transition-colors duration-300 z-10"
              aria-label="Next image"
            >
              <ChevronRight className="h-10 w-10" />
            </button>

            {/* Gallery image */}
            <img
              src={venue.galleryImages[galleryImageIndex]}
              alt={`${venue.name} gallery image ${galleryImageIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-lg"
            />

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-base bg-black/50 px-3 py-1 rounded-full font-bold">
              {galleryImageIndex + 1} / {venue.galleryImages.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VenueCard;
