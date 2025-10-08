"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Check, Download } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const pricingTiers = [
  {
    name: "Starter",
    description: "Perfect for basic repairs and maintenance",
    price: "$500",
    period: "starting at",
    features: [
      "Roof inspection",
      "Minor leak repairs",
      "Gutter cleaning",
      "Shingle replacement (up to 10)",
      "1-year warranty",
      "Emergency service available",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    description: "Ideal for major repairs and upgrades",
    price: "$8,000",
    period: "starting at",
    features: [
      "Full roof inspection",
      "Major repairs or partial replacement",
      "Premium materials",
      "Gutter system upgrade",
      "10-year warranty",
      "Priority emergency service",
      "Free annual inspection",
    ],
    cta: "Most Popular",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Complete roof replacement and installation",
    price: "$15,000",
    period: "starting at",
    features: [
      "Complete roof replacement",
      "Premium architectural shingles",
      "Underlayment and ventilation",
      "Gutter and downspout installation",
      "25-year warranty",
      "24/7 emergency service",
      "Free annual inspections",
      "Financing available",
    ],
    cta: "Get Quote",
    popular: false,
  },
]

export default function Pricing() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Transparent Pricing</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed mb-6">
            Choose the service level that fits your needs and budget
          </p>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Download Price Guide PDF
          </Button>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                className={`h-full relative ${
                  tier.popular ? "border-primary shadow-xl scale-105 bg-primary/5" : "border-border bg-card"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Best Value
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-2">{tier.name}</CardTitle>
                  <CardDescription className="text-sm">{tier.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className="text-muted-foreground ml-2">{tier.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full" variant={tier.popular ? "default" : "outline"}>
                    <a href="#contact">{tier.cta}</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
