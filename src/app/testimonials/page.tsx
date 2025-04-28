import React from "react";

export default function TestimonialsPage() {
  // Testimonial data
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Small Business Owner",
      content:
        "Jeff Denton helped me navigate the complex legal challenges of starting my own business. His expertise in corporate law was invaluable, and he took the time to explain everything in terms I could understand. I wouldn&apost hesitate to recommend his services to any entrepreneur.",
      rating: 5,
      image: "woman-business",
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "Personal Injury Client",
      content:
        "After my accident, I was overwhelmed with medical bills and insurance claims. Mr. Denton fought tirelessly for my rights and secured a settlement that exceeded my expectations. His compassionate approach made a difficult time much more bearable.",
      rating: 5,
      image: "man-casual",
    },
    {
      id: 3,
      name: "Emily Chen",
      title: "Family Law Client",
      content:
        "Going through a divorce was one of the hardest experiences of my life, but Jeff&aposs guidance helped me make informed decisions during an emotional time. He was always available to answer my questions and advocated strongly for my interests and those of my children.",
      rating: 5,
      image: "woman-professional",
    },
    {
      id: 4,
      name: "David Thompson",
      title: "Real Estate Developer",
      content:
        "I&aposve worked with many attorneys over my 20-year career in real estate, and Jeff Denton stands out for his attention to detail and proactive approach. He&aposs helped me close numerous complex property deals with minimal stress. A true professional.",
      rating: 5,
      image: "man-suit",
    },
    {
      id: 5,
      name: "Rebecca Williams",
      title: "Estate Planning Client",
      content:
        "Jeff helped my husband and I create a comprehensive estate plan that gave us peace of mind about our family&aposs future. He asked thoughtful questions to understand our unique situation and crafted solutions tailored to our needs.",
      rating: 5,
      image: "woman-senior",
    },
    {
      id: 6,
      name: "James Wilson",
      title: "Corporate Client",
      content:
        "Our company has relied on Jeff&aposs legal counsel for over five years. His strategic thinking and thorough knowledge of business law have been instrumental in our growth. He&aposs not just our attorney, he&aposs a valued business partner.",
      rating: 5,
      image: "man-executive",
    },
  ];

  // Function to render stars based on rating
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header would be imported and placed here */}

      {/* Page Title */}
      <div className="bg-slate-900 text-white py-12 text-center">
        <h1 className="text-4xl font-bold">Client Testimonials</h1>
        <p className="mt-2 text-slate-300">
          What our clients say about our legal services
        </p>
      </div>

      {/* Testimonials Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800">
            Trusted by Clients Across Multiple Practice Areas
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Our clients&apos experiences speak volumes about our commitment to
            excellence in legal representation. Here&aposs what some of them have to
            say about working with Jeff Denton.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden border border-slate-200 flex flex-col"
            >
              <div className="p-6 flex-1">
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                <blockquote className="italic text-slate-700 mb-6">
                &apos {testimonial.content} &apos
                </blockquote>
                <div className="flex items-center mt-auto">
                  <div className="h-12 w-12 rounded-full bg-slate-300 flex items-center justify-center">
                    <span className="text-sm text-slate-600">
                      {testimonial.image}
                    </span>
                  </div>
                  <div className="ml-4">
                    <div className="font-bold text-slate-800">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-slate-600">
                      {testimonial.title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-slate-100 py-10 px-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-slate-800">
            Ready to Discuss Your Legal Needs?
          </h3>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Whether you &apos re facing a complex legal challenge or simply need
            advice, we&aposre here to help. Schedule a consultation with Jeff Denton
            today.
          </p>
          <div className="mt-6">
            <a href="/contact">
              <button className="px-6 py-3 bg-slate-800 text-white font-medium rounded-md hover:bg-slate-700 transition duration-300">
                Contact Us
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* Footer would be imported and placed here */}
    </div>
  );
}
