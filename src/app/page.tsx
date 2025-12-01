"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardCorners from '@/components/sections/hero/HeroBillboardCorners';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Facebook, Instagram, Mail } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="small"
      sizing="medium"
      background="floatingGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="flat"
      secondaryButtonStyle="layered"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Gallery"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Gallery", id: "products" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCorners
          title="Capture Your Moments"
          description="Explore stunning photography that tells stories. From portraits to landscapes, every image is crafted with passion and precision."
          tag="Visual Storytelling"
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618420941-97p15u9s.jpg",
              imageAlt: "Professional portrait photography"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618422310-tcl74bu6.jpg",
              imageAlt: "Landscape photography"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618423801-24ymf549.jpg",
              imageAlt: "Nature photography"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618424877-ya7jba8s.jpg",
              imageAlt: "Urban photography"
            }
          ]}
          buttons={[
            { text: "View Gallery", href: "products" },
            { text: "Get in Touch", href: "contact" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About My Work"
          description={[
            "Photography is my passion. With over a decade of experience, I specialize in capturing authentic moments that matter. Whether it's a portrait session, wedding day, or landscape adventure, I bring creativity and technical expertise to every shot.",
            "My approach combines artistic vision with meticulous attention to detail. I believe every photograph should tell a story and evoke emotion. I work closely with clients to understand their vision and deliver images that exceed expectations."
          ]}
          buttons={[
            { text: "Explore Portfolio", href: "products" }
          ]}
          showBorder={true}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Collections"
          description="Browse through my diverse collection of photography across different genres and styles."
          tag="Portfolio"
          products={[
            {
              id: "1",
              name: "Portrait Sessions",
              price: "Professional Headshots",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618426223-vkbclu6k.jpg",
              imageAlt: "Professional portrait photography"
            },
            {
              id: "2",
              name: "Wedding Photography",
              price: "Timeless Moments",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618427537-rnop6v4c.jpg",
              imageAlt: "Wedding photography collection"
            },
            {
              id: "3",
              name: "Landscape Series",
              price: "Nature's Beauty",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618428872-257zb7b6.jpg",
              imageAlt: "Landscape photography collection"
            },
            {
              id: "4",
              name: "Event Coverage",
              price: "Live Moments",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618430121-mhmnq27t.jpg",
              imageAlt: "Event photography"
            },
            {
              id: "5",
              name: "Product Photography",
              price: "Studio Excellence",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618431668-njid9u9p.jpg",
              imageAlt: "Product photography"
            },
            {
              id: "6",
              name: "Wildlife & Nature",
              price: "Animal Kingdom",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618433060-uepm59uw.jpg",
              imageAlt: "Wildlife photography"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Client Reviews"
          description="Hear from clients who have trusted me to capture their special moments."
          tag="Testimonials"
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Bride",
              company: "Wedding Client",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618434573-uef22mqn.jpg",
              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",
              name: "James Chen",
              role: "Executive",
              company: "Corporate Headshots",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618435833-nhtn3ehq.jpg",
              imageAlt: "James Chen"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "Event Organizer",
              company: "Corporate Events",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618436736-5xhkbsuc.jpg",
              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",
              name: "Michael Thompson",
              role: "Art Director",
              company: "Creative Studio",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618437961-8ois5r30.jpg",
              imageAlt: "Michael Thompson"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common questions about my photography services and booking process."
          tag="Help"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1764618439118-1mwtxo7y.jpg"
          imageAlt="Photography equipment and studio setup"
          mediaPosition="left"
          faqs={[
            {
              id: "1",
              title: "What is your booking process?",
              content: "Simply reach out through our contact form or email. We'll discuss your vision, timeline, and budget to create a customized package that works for you."
            },
            {
              id: "2",
              title: "How long does it take to receive edited photos?",
              content: "Typically, edited photos are delivered within 2-3 weeks of your session. Rush delivery options are available upon request."
            },
            {
              id: "3",
              title: "Do you offer print services?",
              content: "Yes! We provide high-quality prints in various sizes and finishes. We can also help with framing and album design."
            },
            {
              id: "4",
              title: "What is your cancellation policy?",
              content: "Cancellations made 48 hours in advance receive a full refund. Cancellations within 48 hours retain a 50% deposit."
            },
            {
              id: "5",
              title: "Do you offer digital or print rights?",
              content: "Yes, we offer both options. All clients receive digital copies, and commercial usage rights can be negotiated."
            }
          ]}
          textboxLayout="default"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get In Touch"
          title="Ready to Book Your Session?"
          description="Let's create something beautiful together. Reach out to discuss your photography needs and get a personalized quote."
          inputPlaceholder="Enter your email"
          buttonText="Get Started"
          termsText="We respect your privacy. You can unsubscribe from our mailing list anytime."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Gallery"
          columns={[
            {
              title: "Services",
              items: [
                { label: "Portraits", href: "products" },
                { label: "Weddings", href: "products" },
                { label: "Events", href: "products" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About", href: "about" },
                { label: "Contact", href: "contact" },
                { label: "Portfolio", href: "products" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: Mail, href: "mailto:contact@gallery.com", ariaLabel: "Email" }
          ]}
          copyrightText="© Gallery, 2025. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}