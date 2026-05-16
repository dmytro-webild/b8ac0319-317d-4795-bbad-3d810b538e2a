"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="solid"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Visa",
          id: "visa",
        },
        {
          name: "Destinations",
          id: "destinations",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Alam Safar"
      button={{
        text: "WhatsApp Us",
        href: "https://wa.me/yournumber",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      title="عالم سفر… رحلتك تبدأ من هنا | Your Journey Begins Here"
      description="Experience luxury travel across the globe with Alam Safar. From seamless visa processing to curated holiday packages, we redefine your travel standards."
      buttons={[
        {
          text: "Explore Offers",
          href: "#offers",
        },
        {
          text: "Apply Visa",
          href: "#visa",
        },
        {
          text: "WhatsApp",
          href: "https://wa.me/yournumber",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-plane-view-with-rainbow_23-2150169072.jpg"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-view-clouds-captured-from-airplane-window_181624-7729.jpg",
          alt: "Luxury traveler 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sky-april-17-2024_58702-17102.jpg",
          alt: "Luxury traveler 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/view-from-airplane-window-clouds-blue-sky_23-2151978118.jpg",
          alt: "Luxury traveler 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-shot-beautiful-view-sea-clouds-seen-from-airplane_181624-20289.jpg",
          alt: "Luxury traveler 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/silhouette-palm-tree-with-umbrella_74190-4056.jpg",
          alt: "Luxury traveler 5",
        },
      ]}
      avatarText="Trusted by 5,000+ Travelers"
      marqueeItems={[
        {
          type: "text",
          text: "Worldwide Destinations",
        },
        {
          type: "text",
          text: "Fast-Track Visa",
        },
        {
          type: "text",
          text: "Premium Concierge",
        },
        {
          type: "text",
          text: "Customized Itineraries",
        },
        {
          type: "text",
          text: "24/7 Global Support",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Flight Tickets",
          description: "Global ticketing with top-tier airlines.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-world-tourism-day-logos_23-2148608834.jpg",
        },
        {
          title: "Visa Services",
          description: "Fast track visa services for Schengen, USA, and more.",
          imageSrc: "http://img.b2bpic.net/free-photo/covid-19-vaccine-certificate-passport-gold-neon-graphic_53876-176878.jpg",
        },
        {
          title: "Hotel Booking",
          description: "Luxury accommodations at curated prices.",
          imageSrc: "http://img.b2bpic.net/free-vector/travel-pattern-with-elements-dash-lines_23-2148059760.jpg",
        },
      ]}
      title="Our Premium Services"
      description="Comprehensive travel solutions tailored for Omani citizens and residents."
    />
  </div>

  <div id="visa" data-section="visa">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "v1",
          brand: "Visa",
          name: "Schengen Visa",
          price: "Req. Varies",
          rating: 5,
          reviewCount: "100+",
          imageSrc: "http://img.b2bpic.net/free-photo/airplane-miniature-notebook-world-map-brown-background-flat-lay_169016-28419.jpg",
        },
        {
          id: "v2",
          brand: "Visa",
          name: "Saudi/Qatar Visa",
          price: "Req. Varies",
          rating: 5,
          reviewCount: "200+",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-map-with-travel-accessories_23-2148232414.jpg",
        },
        {
          id: "v3",
          brand: "Visa",
          name: "UK/USA Visa",
          price: "Req. Varies",
          rating: 5,
          reviewCount: "50+",
          imageSrc: "http://img.b2bpic.net/free-photo/maps-toy-planes-blue-background_23-2148169748.jpg",
        },
      ]}
      title="Visa Services"
      description="Professional assistance for Omanis and residents."
    />
  </div>

  <div id="destinations" data-section="destinations">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "d1",
          brand: "Destination",
          name: "Maldives",
          price: "From $1200",
          rating: 5,
          reviewCount: "500+",
          imageSrc: "http://img.b2bpic.net/free-photo/sunset-maldives-island_1203-7346.jpg",
        },
        {
          id: "d2",
          brand: "Destination",
          name: "Turkey",
          price: "From $800",
          rating: 5,
          reviewCount: "300+",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-villa-with-pool-sunset_23-2151974408.jpg",
        },
        {
          id: "d3",
          brand: "Destination",
          name: "Singapore",
          price: "From $1500",
          rating: 5,
          reviewCount: "200+",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-swim-wear-by-ocean_1303-15405.jpg",
        },
      ]}
      title="Featured Destinations"
      description="Discover your next adventure in luxury."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <MediaAbout
      useInvertedBackground={false}
      title="Why Choose Alam Safar"
      description="Your trusted travel partner in Oman, offering unmatched expertise and dedicated support throughout your journey."
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-luxury-outdoor-swimming-pool-hotel-resort-with-sea-ocean-around-coconut-palm-tree-white-cloud-blue-sky_74190-8954.jpg"
    />
  </div>

  <div id="offers" data-section="offers">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          badge: "Limited",
          price: "$899",
          subtitle: "Luxury Escape Package",
          features: [
            "3 Nights Hotel",
            "Visa Included",
            "Transfers",
          ],
        },
        {
          id: "p2",
          badge: "Premium",
          price: "$1299",
          subtitle: "All-Inclusive Holiday",
          features: [
            "5 Nights Hotel",
            "Full Board",
            "Flight Tickets",
          ],
        },
      ]}
      title="Special Travel Deals"
      description="Exclusive seasonal packages at the best prices."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Ahmed Al-Saidi",
          handle: "@ahmed_oman",
          testimonial: "Exceptional visa service! Fast and reliable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-good-looking-woman-traveler-orange-jumper-carries-rucksack-wears-headband_273609-25971.jpg",
        },
        {
          id: "t2",
          name: "Fatima Al-Harthi",
          handle: "@fatima_travels",
          testimonial: "The best packages for Maldives. Loved the experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/charismatic-male-pondering-while-holding-cup-coffee-his-hand_23-2148112118.jpg",
        },
        {
          id: "t3",
          name: "John Doe",
          handle: "@expat_oman",
          testimonial: "Helpful consultants and great support.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-using-mobile-phone-back-seat-car_53876-22944.jpg",
        },
        {
          id: "t4",
          name: "Sara Al-Balushi",
          handle: "@sara_o",
          testimonial: "Very professional and friendly staff.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-friends-enjoying-time-together_23-2148395399.jpg",
        },
        {
          id: "t5",
          name: "Hamad Al-Lawati",
          handle: "@hamad_lawati",
          testimonial: "Seamless hotel booking experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/nervous-hesitant-attractive-worried-blond-woman-cringing-frowning-clench-teeth-pointing-seek_1258-134470.jpg",
        },
      ]}
      showRating={true}
      title="What Our Travelers Say"
      description="Stories from satisfied clients across Oman."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get Started"
      title="Ready to plan your next trip?"
      description="Our experts are here to help you. Message us via WhatsApp or submit an inquiry below."
      imageSrc="http://img.b2bpic.net/free-photo/abstract-luxury-gradient-blue-background-smooth-dark-blue-with-black-vignette-studio-banner_1258-108752.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/silhouette-palm-tree-beach-with-swimming-pool_74190-3892.jpg"
      logoText="Alam Safar عالم سفر"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Visa Services",
              href: "#visa",
            },
            {
              label: "Flights",
              href: "#services",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "WhatsApp",
              href: "https://wa.me/yournumber",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
