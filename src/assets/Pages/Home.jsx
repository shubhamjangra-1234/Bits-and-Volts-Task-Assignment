import { useState } from "react";

export default function Home() {
  const [openIndex, setOpenIndex] = useState(0);
  const [testIndex, setTestIndex] = useState(0);
  const testimonials = [
    {
      quote:
        "Positivus transformed our online presence. Their team took the time to understand our business goals and crafted a digital marketing strategy that delivered measurable results. Our website traffic doubled, and we saw a 40% increase in qualified leads within six months. Their communication and transparency throughout the process made us feel like true partners.",
      name: "John Smith",
      title: "Marketing Director, XYZ Corp",
    },
    {
      quote:
        "Working with Positivus was a game-changer for our product launch. They provided deep market insights and executed targeted campaigns across multiple channels. The creative content and paid ads drove engagement beyond our expectations. We appreciated their proactive approach and attention to detail at every stage.",
      name: "Priya Patel",
      title: "Product Lead, Acme Co",
    },
    {
      quote:
        "The Positivus team exceeded our expectations in both design and technical execution. They helped us refine our brand messaging and built a robust SEO strategy that improved our search rankings dramatically. Their ongoing support and analytics reporting gave us confidence in every decision.",
      name: "Mark Johnson",
      title: "Founder, Startup Inc",
    },
    {
      quote:
        "From the initial consultation to campaign launch, Positivus demonstrated expertise and genuine care for our business. Their social media management and content creation brought our brand story to life, resulting in increased engagement and customer loyalty. We highly recommend their services to anyone looking to grow online.",
      name: "Linda Chen",
      title: "Head of Growth, BrightFuture Solutions",
    },
  ];

  const prevTestimonial = () =>
    setTestIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const nextTestimonial = () =>
    setTestIndex((i) => (i + 1) % testimonials.length);

  return (
    <div className="w-full bg-white text-slate-900">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        {/* Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-mono leading-tight">
              Navigating the digital landscape for success
            </h1>
            <p className="text-slate-600 max-w-xl text-base sm:text-md">
              Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button className="px-5 py-3 rounded-md bg-slate-900 text-white shadow w-full sm:w-auto">
                <a href="#contact"> Book a consultation</a>
              </button>

            </div>
          </div>
          <div className="flex justify-center md:justify-end mt-8 md:mt-0">
            <div className="w-full max-w-xs sm:max-w-sm md:max-w-md  p-2 sm:p-4">
              <img
                src="https://decorah.k12.ia.us/app/uploads/2021/10/megaphone-g07b260e75_1280.png"
                alt="hero"
                className="w-full p-4  object-cover"
              />
            </div>
          </div>
        </section>

        {/* Logos */}
        <div className="w-full flex flex-wrap items-center justify-evenly  gap-4 sm:gap-6 mt-6 opacity-80">
          <img src="https://pngimg.com/d/amazon_PNG13.png" alt="amazon" className="h-6 w-auto" />
          <img src="https://logos-world.net/wp-content/uploads/2023/09/Dribbble-Logo-2009.png" alt="dribbble" className="h-6 w-auto" />
          <img src="https://carminemastropierro.com/wp-content/uploads/2021/12/HubSpot-logo.png" alt="hubspot" className="h-6 w-auto" />
          <img src="https://backuplabs.io/wp-content/uploads/2023/11/BUL-Blog-Thumbnail-6.png" alt="notion" className="h-6 w-auto" />
          <img src="https://1000logos.net/wp-content/uploads/2017/05/Netflix-Logo.png" alt="netflix" className="h-6 w-auto" />
          <img src="https://cdn.prod.website-files.com/65421d646a315eff20bf6de4/66697e55490992506e61b8ac_Zoom-Logo.png" alt="zoom" className="h-6 w-auto" />
        </div>

        {/* Services section */}
        <section id="services" className="mt-10 sm:mt-12">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6">
            <div className="bg-[#B9FF66] text-[hsl(var(--accent-foreground))] px-3 rounded-md text-xl font-semibold">
              Services
            </div>
            <p className="text-slate-600 flex-1">
              At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-2xl border border-b-4 border-slate-600  flex flex-col justify-between">
              <div>
                <div className="inline-block text-sm font-medium mb-3">
                  <h2 className="text-lg  px-3 py-1 rounded-md bg-[#B9FF66] text-[#191A23] font-mono font-semibold">Search engine</h2>
                  <h2 className="text-lg  px-3 py-1 rounded-md bg-[#B9FF66] text-[#191A23] font-mono font-semibold">optimization</h2>
                </div>
                <p className="text-slate-600 text-sm mt-2">
                  Improve your organic rankings, increase visibility and drive qualified traffic with a tailored SEO strategy.
                </p>
              </div>
              <div className="mt-6 flex items-start justify-start gap-2">
                <div className="w-8 h-8 text-xl rounded-full bg-slate-900 text-[#B9FF66] flex items-center justify-center">→</div>
                <div className="text-sm py-2 text-slate-700 font-medium">Learn more</div>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-[#B9FF66] text-[#191A23] border border-b-4 border-slate-600 flex flex-col justify-between">
              <div>
                <div className="inline-block text-sm font-medium mb-3">
                  <h2 className="text-lg  px-3  rounded-md bg-white text-[#191A23] font-mono font-semibold">Pay-per-click</h2>
                  <h2 className="text-lg  px-3  rounded-md bg-white text-[#191A23] font-mono font-semibold">Advertising</h2>
                </div>
                <p className="mt-2 text-sm">
                  Fast, measurable results using targeted ads across search and social to drive conversions and sales.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-start  gap-2">
                <div className="w-8 h-8 text-xl rounded-full bg-slate-900 text-[#B9FF66] flex items-center justify-center">→</div>
                <div className="text-sm py-2 text-slate-700 font-medium">Learn more</div>
              </div>
            </div>
          </div>
        </section>

        {/* Working Process section */}
        <section id="working" className="mt-10 sm:mt-12">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <div className="bg-[#B9FF66] text-[hsl(var(--accent-foreground))] px-3 rounded-md text-xl font-semibold">
              Our Working Process
            </div>
            <p className="text-slate-600 flex-1 p-1">
              Step-by-Step Guide to Achieving Your Business Goals
            </p>
          </div>
          <div className="mt-6 space-y-4">
            {/* Item 1 */}
            <div className={`rounded-2xl p-4 sm:p-6 ${openIndex === 0 ? "bg-[#B9FF66] text-[hsl(var(--primary))]" : "bg-white border border-slate-200"}`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 sm:gap-6">
                  <div>
                    <div className="font-medium inline-block"><h1 className="text-2xl sm:text-3xl font-mono font-bold">01</h1>
                      Consultation
                      </div>
                    {openIndex === 0 && (
                      <p className="text-sm text-slate-700 mt-2">
                        During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setOpenIndex(openIndex === 0 ? -1 : 0)}
                  className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center mt-2 sm:mt-0"
                >
                  {openIndex === 0 ? "−" : "+"}
                </button>
              </div>
            </div>
            {/* Item 2 */}
            <div className={`rounded-2xl p-4 sm:p-6 ${openIndex === 1 ? "bg-[#B9FF66] text-[hsl(var(--primary))]" : "bg-white border border-slate-200"}`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 sm:gap-6">
                  <div>
                    <div className="font-medium"><h1 className="text-2xl sm:text-3xl font-mono font-bold">02</h1>
                      Research and Strategy Development</div>
                    {openIndex === 1 && (
                      <p className="text-sm text-slate-700 mt-2">
                        Market research, user interviews and strategic planning to create a roadmap that aligns product goals with customer needs.
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setOpenIndex(openIndex === 1 ? -1 : 1)}
                  className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center mt-2 sm:mt-0"
                >
                  {openIndex === 1 ? "−" : "+"}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials slider */}
        <section id="testimonials" className="mt-10 sm:mt-12">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6">
            <div className="bg-[#B9FF66] text-[hsl(var(--accent-foreground))] px-3 rounded-md text-xl font-semibold">
              Testimonials
            </div>
            <p className="text-slate-600 flex-1">Hear from Our Satisfied Clients</p>
          </div>
          <div className="relative rounded-2xl bg-slate-900 text-white p-4 sm:p-8 overflow-x-auto">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{
                  transform: `translateX(-${testIndex * 100}%)`,
                }}
              >
                {testimonials.map((t, idx) => (
                  <div key={idx} className="w-full flex-shrink-0 px-2 sm:px-4">
                    <div className="p-4 sm:p-6 rounded-lg border border-slate-800 bg-slate-900">
                      <p className="text-sm text-slate-200">{t.quote}</p>
                      <div className="mt-4 text-sm text-green-400 font-medium">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Controls */}
            <div className="absolute inset-y-0 left-2 sm:left-4 flex items-center">
              <button
                aria-label="Previous"
                onClick={prevTestimonial}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-800 text-white flex items-center justify-center"
              >
                ‹
              </button>
            </div>
            <div className="absolute inset-y-0 right-2 sm:right-4 flex items-center">
              <button
                aria-label="Next"
                onClick={nextTestimonial}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-800 text-white flex items-center justify-center"
              >
                ›
              </button>
            </div>
            {/* Dots */}
            <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestIndex(i)}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${i === testIndex ? "bg-green-400" : "bg-slate-700"}`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
