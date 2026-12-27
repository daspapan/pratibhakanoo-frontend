import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/home/Hero";
import ClubPlans from "@/components/home/ClubPlans";
import Bookshelf from "@/components/home/Bookshelf";
import Reels from "@/components/home/Reels";
import Testimonials from "@/components/home/Testimonials";
import TrackOrder from "@/components/TrackOrder";
import StoriesShelf from "@/components/home/StoriesShelf";
import AboutPratibha from "@/components/home/AboutPratibha";
import EnquirySection from "@/components/EnquirySection";
import Footer from "@/components/Footer";
import MiniPlayer from "@/components/MiniPlayer";
import { BOOKS } from "@/data/books";

export default function HomePage() {
  return (
    
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": "https://www.pratibhakanoo.com/#website",
                url: "https://www.pratibhakanoo.com/",
                name: "Story with Pratibha",
                inLanguage: ["en-IN", "hi-IN"],
                publisher: { "@id": "https://www.pratibhakanoo.com/#pratibha" },
              },
              {
                "@type": "Person",
                "@id": "https://www.pratibhakanoo.com/#pratibha",
                name: "Pratibha Kanoo",
                url: "https://www.pratibhakanoo.com/",
                image: "https://www.pratibhakanoo.com/images/pratibha-portrait.webp",
                jobTitle: "Children's author, storyteller and voice artist",
                description:
                  "Storyteller who tells dramatic stories with expressions and voices to children up to 8, in English and Hindi. Spoken word artist, trained actor and certified child educator based in Bhubaneswar, raising confident communicators through storytelling workshops and sessions.",
                address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
                knowsLanguage: ["en", "hi"],
                sameAs: [
                  "https://www.youtube.com/@pratibhakanoo07",
                  "https://www.instagram.com/story_with_pratibha/",
                  "https://www.instagram.com/nature_everybit/",
                  "https://www.facebook.com/pratibhakanoo",
                ],
              },
              ...BOOKS.map((b) => ({
                "@type": "Book",
                name: b.title,
                author: { "@id": "https://www.pratibhakanoo.com/#pratibha" },
                illustrator: { "@type": "Person", name: "Papan Das" },
                isbn: b.isbn,
                numberOfPages: b.pages,
                bookFormat: "https://schema.org/Paperback",
                inLanguage: "en",
                typicalAgeRange: b.ages,
                offers: {
                  "@type": "Offer",
                  price: b.price,
                  priceCurrency: "INR",
                  availability:
                    b.status === "preorder" ? "https://schema.org/PreOrder" : b.status === "available" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                  url: "https://www.pratibhakanoo.com/books/",
                },
              })),
              {
                "@type": "Service",
                name: "Storytelling sessions for kids",
                serviceType: "Children's storytelling",
                provider: { "@id": "https://www.pratibhakanoo.com/#pratibha" },
                areaServed: [{ "@type": "City", name: "Bhubaneswar" }, { "@type": "Country", name: "India" }],
                audience: { "@type": "Audience", audienceType: "Parents, schools, housing societies" },
                availableChannel: { "@type": "ServiceChannel", serviceUrl: "https://www.pratibhakanoo.com/#enquiry" },
              },
            ],
          }),
        }}
      />
      <SiteHeader />
      <main className="overflow-x-hidden">
        <Hero />
        <ClubPlans />
        <Bookshelf />
        <Reels />
        <Testimonials />
        <TrackOrder />
        <StoriesShelf />
        <AboutPratibha />
        <EnquirySection />
      </main>
      <Footer />
      <MiniPlayer />
    </>
  );
}
