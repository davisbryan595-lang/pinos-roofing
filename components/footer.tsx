import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0A0807] text-[#F8F6F5] py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-xl mb-4">Pinos Roofing LLC</h3>
            <p className="text-[#5E5C5B] text-sm leading-relaxed">Protecting Homes, One Roof at a Time</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="#services" className="text-[#5E5C5B] hover:text-[#6D776A] transition-colors text-sm">
                Services
              </Link>
              <Link href="#about" className="text-[#5E5C5B] hover:text-[#6D776A] transition-colors text-sm">
                About Us
              </Link>
              <Link href="#gallery" className="text-[#5E5C5B] hover:text-[#6D776A] transition-colors text-sm">
                Gallery
              </Link>
              <Link href="#pricing" className="text-[#5E5C5B] hover:text-[#6D776A] transition-colors text-sm">
                Pricing
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+19705550100"
                className="flex items-center gap-2 text-[#5E5C5B] hover:text-[#6D776A] transition-colors text-sm"
              >
                <Phone className="h-4 w-4" />
                (970) 555-0100
              </a>
              <a
                href="mailto:info@pinosroofing.com"
                className="flex items-center gap-2 text-[#5E5C5B] hover:text-[#6D776A] transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                info@pinosroofing.com
              </a>
              <div className="flex items-center gap-2 text-[#5E5C5B] text-sm">
                <MapPin className="h-4 w-4" />
                Delta, Colorado
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#6D776A] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#6D776A] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#6D776A] transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#5E5C5B]/30 pt-6 text-center text-sm text-[#5E5C5B]">
          <p className="mb-2">Serving Delta, Colorado & surrounding areas — Mobile consultations available</p>
          <p>© {currentYear} Pinos Roofing LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
