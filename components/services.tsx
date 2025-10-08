"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Home, Wrench, RefreshCw, Droplets, Warehouse } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Home,
    title: "Roof Installation",
    description: "Professional new roof installation with premium materials and expert craftsmanship",
    duration: "3-5 days",
    priceRange: "$8,000 - $15,000",
  },
  {
    icon: Wrench,
    title: "Roof Repair",
    description: "Fast and reliable roof repairs for leaks, damage, and wear",
    duration: "1-2 days",
    priceRange: "$500 - $3,000",
  },
  {
    icon: RefreshCw,
    title: "Roof Replacement",
    description: "Complete roof replacement services to restore your home's protection",
    duration: "4-7 days",
    priceRange: "$10,000 - $20,000",
  },
  {
    icon: Droplets,
    title: "Gutter Cleaning",
    description: "Thorough gutter cleaning and maintenance to prevent water damage",
    duration: "2-4 hours",
    priceRange: "$150 - $400",
  },
  {
    icon: Warehouse,
    title: "Metal Siding",
    description: "Durable metal siding installation for enhanced home protection and aesthetics",
    duration: "5-10 days",
    priceRange: "$12,000 - $25,000",
  },
]

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Comprehensive roofing solutions tailored to your needs
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card border-border group">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-4 leading-relaxed">{service.description}</CardDescription>
                    <div className="space-y-2 text-sm text-muted-foreground mb-4">
                      <p>
                        <strong>Duration:</strong> {service.duration}
                      </p>
                      <p>
                        <strong>Price Range:</strong> {service.priceRange}
                      </p>
                    </div>
                    <Button asChild variant="outline" className="w-full bg-transparent">
                      <a href="#contact">Get Quote</a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
