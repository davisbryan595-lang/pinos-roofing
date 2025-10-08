"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "John Martinez",
    role: "Homeowner",
    avatar: "/media/avatar-1.jpg",
    rating: 5,
    text: "Pinos Roofing did an amazing job on our roof replacement. Professional, timely, and the quality is outstanding. Highly recommend!",
  },
  {
    name: "Sarah Thompson",
    role: "Property Manager",
    avatar: "/media/avatar-2.jpg",
    rating: 5,
    text: "We use Pinos for all our properties. Their attention to detail and customer service is unmatched. They always go above and beyond.",
  },
  {
    name: "Mike Roberts",
    role: "Business Owner",
    avatar: "/media/avatar-3.jpg",
    rating: 5,
    text: "Had them install metal siding on our commercial building. The transformation is incredible and the team was a pleasure to work with.",
  },
  {
    name: "Lisa Garcia",
    role: "Homeowner",
    avatar: "/media/avatar-4.jpg",
    rating: 5,
    text: "Quick response to our emergency roof repair. They fixed the leak and even helped with our insurance claim. Truly exceptional service!",
  },
  {
    name: "David Chen",
    role: "Contractor",
    avatar: "/media/avatar-5.jpg",
    rating: 5,
    text: "As a contractor, I recommend Pinos Roofing to all my clients. Their craftsmanship and reliability are second to none in Delta.",
  },
  {
    name: "Jennifer Wilson",
    role: "Homeowner",
    avatar: "/media/avatar-6.jpg",
    rating: 5,
    text: "From quote to completion, everything was seamless. Our new roof looks beautiful and we have peace of mind with their warranty.",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section id="testimonials" className="py-24 bg-[#F8F6F5]">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Don't just take our word for it — hear from our satisfied customers
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-glass border-border shadow-xl">
                <CardContent className="p-8 md:p-12">
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="w-16 h-16">
                      <AvatarImage
                        src={testimonials[current].avatar || "/placeholder.svg"}
                        alt={testimonials[current].name}
                      />
                      <AvatarFallback>{testimonials[current].name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-bold text-lg">{testimonials[current].name}</h4>
                      <p className="text-muted-foreground">{testimonials[current].role}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#6D776A] text-[#6D776A]" />
                    ))}
                  </div>

                  <blockquote className="text-lg leading-relaxed text-foreground italic">
                    "{testimonials[current].text}"
                  </blockquote>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prev}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === current ? "bg-primary w-8" : "bg-border"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={next}>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
