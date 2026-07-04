import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiX } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import PlaceholderImage from '../../components/ui/PlaceholderImage';
import MediaRenderer from '../../components/ui/MediaRenderer';

function getYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function FacilitiesPage() {
  const { facilities } = useData();
  const publishedFacilities = facilities.filter((f) => f.published).sort((a, b) => a.order - b.order);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const youtubeId = videoUrl ? getYouTubeId(videoUrl) : null;

  return (
    <>
      <section className="pt-28 pb-16 gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Our Facilities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg max-w-2xl mx-auto"
          >
            World-class training environment built for champions
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {publishedFacilities.map((facility, index) => (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid lg:grid-cols-2 gap-8 items-center"
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative overflow-hidden rounded-2xl shadow-lg group">
                    {facility.image ? (
                      <img
                        src={facility.image}
                        alt={facility.name}
                        className="w-full h-[350px] object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <PlaceholderImage
                        text={facility.name}
                        className="w-full h-[350px]"
                        icon="🏋️"
                      />
                    )}
                    {facility.video && (
                      <button
                        onClick={() => setVideoUrl(facility.video)}
                        className="absolute inset-0 flex items-center justify-center cursor-pointer"
                        aria-label="Play video"
                      >
                        <span className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/50 transition-colors">
                          <FiPlay size={24} className="text-white ml-1" />
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-1 h-12 bg-gradient-to-b from-saffron to-india-green rounded-full" />
                    <h3 className="text-2xl md:text-3xl font-bold text-royal-blue-dark">
                      {facility.name}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {facility.description}
                  </p>

                  {facility.gallery.length > 0 && (
                    <div className="mt-6 grid grid-cols-3 gap-2">
                      {facility.gallery.slice(0, 3).map((img, i) => (
                        <MediaRenderer
                          key={i}
                          src={img}
                          alt={`${facility.name} gallery ${i + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                          placeholderText={`${facility.name}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {videoUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setVideoUrl(null)}
        >
          <button
            onClick={() => setVideoUrl(null)}
            className="absolute top-6 right-6 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            aria-label="Close video"
          >
            <FiX size={24} />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                title="Facility Video"
                className="w-full aspect-video rounded-xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video controls autoPlay className="w-full rounded-xl">
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        </motion.div>
      )}
    </>
  );
}
