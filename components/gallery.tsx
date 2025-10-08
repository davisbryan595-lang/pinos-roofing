"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Image from "next/image"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import BeforeAfterSlider from "@/components/before-after-slider"

const galleryImages = [
  {
    src: "/media/gallery-1.jpg",
    alt: "Completed residential roof installation with asphalt shingles",
  },
  {
    src: "/media/gallery-2.jpg",
    alt: "Professional roof repair work in progress",
  },
  {
    src: "/media/gallery-3.jpg",
    alt: "Metal siding installation on commercial building",
  },
  {
    src: "/media/gallery-4.jpg",
    alt: "Gutter cleaning and maintenance service",
  },
  {
    src: "/media/gallery-5.jpg",
    alt: "Roof replacement with premium materials",
  },
  {
    src: "/media/gallery-6.jpg",
    alt: "Team inspecting roof damage closeup",
  },
  {
    src: "/media/gallery-7.jpg",
    alt: "Aerial view of completed roofing project",
  },
  {
    src: "/media/gallery-8.jpg",
    alt: "Before and after roof restoration",
  },
  {
    src: "/media/gallery-9.jpg",
    alt: "Commercial roofing installation Delta Colorado",
  },
  {
    src: "/media/gallery-10.jpg",
    alt: "Roof materials and tools on site",
  },
  {
    src: "/media/gallery-11.jpg",
    alt: "Professional roofing crew at work",
  },
  {
    src: "/media/gallery-12.jpg",
    alt: "Finished residential roof with mountain view",
  },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Work</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            See the quality craftsmanship in every project we complete
          </p>
        </motion.div>

        {/* Before/After Slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Before & After</h3>
          <BeforeAfterSlider
            beforeImage="/media/before.jpg"
            afterImage="/media/after.jpg"
            beforeAlt="Damaged roof before repair"
            afterAlt="Restored roof after professional repair"
          />
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.05 }}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={400}
                  height={300}
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-6 w-6" />
            </Button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full"
            >
              <Image
                src={galleryImages[selectedImage].src || "/placeholder.svg"}
                alt={galleryImages[selectedImage].alt}
                width={1200}
                height={800}
                className="w-full h-auto rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
