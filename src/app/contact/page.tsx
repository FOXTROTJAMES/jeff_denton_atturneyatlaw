import React from "react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header would be imported and placed here */}

      {/* Page Title */}
      <div className="bg-slate-900 text-white py-12 text-center">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="mt-2 text-slate-300">
          Get in touch with our fake legal team
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Image Section (Left) */}
          <div className="w-full md:w-1/2">
            <div className="bg-slate-200 rounded-lg shadow-lg overflow-hidden h-96">
              {/* Placeholder for office image */}
              <div className="h-full w-full flex items-center justify-center bg-slate-300">
                <span className="text-slate-600 text-xl font-medium">
                  Office Building Image
                </span>
              </div>
            </div>
          </div>

          {/* Contact Information Section (Right) */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Our Office
            </h2>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-slate-800">
                    Address
                  </h3>
                  <div className="mt-1 text-slate-600">
                    <p>Jeff Denton Attorney at Law</p>
                    <p>174 Commercial St</p>
                    <p>Newport, NP20 1JN</p>
                    <p>Wales</p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-slate-800">Phone</h3>
                  <p className="mt-1 text-slate-600">(555) 123-4567</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-slate-800">Email</h3>
                  <p className="mt-1 text-slate-600">contact@jeffdenton.law</p>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <svg
                    className="h-6 w-6 text-slate-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-slate-800">
                    Office Hours
                  </h3>
                  <div className="mt-1 text-slate-600">
                    <p> Friday: 5:00 PM - 23:59 PM</p>
                    <p>Saturday: By appointment only</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Find Us</h2>
          <div className="bg-slate-200 rounded-lg shadow-lg h-64 w-full flex items-center justify-center overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2478.952921930731!2d-2.9961521999999996!3d51.587426199999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4871e7d940191a75%3A0xb0bbec4d0914fc39!2sGeek%20Retreat%20Newport!5e0!3m2!1sen!2suk!4v1745843663881!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </div>
    </div>
  );
}
