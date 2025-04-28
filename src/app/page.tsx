import React from "react";

export default function LawFirmHomepage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header Section */}
      <header className="bg-slate-900 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Jeff Denton Attorney at Law
        </h1>
        <p className="mt-4 text-xl text-slate-300">(Not a real law firm)</p>
      </header>

      {/* Three Equal Sections */}
      <div className="flex flex-col flex-1">
        {/* Section 1 */}
        <section className="flex-1 bg-slate-100 p-8 sm:flex flex-row">
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-slate-300 w-full h-64 flex items-center justify-center rounded-lg shadow-md">
              <span className="text-slate-600 text-lg">
                Practice Areas Image
              </span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center p-4">
            <h2 className="text-2xl font-bold text-slate-800 mt-6">
              Practice Areas
            </h2>
            <p className="mt-2 text-slate-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatum suscipit mollitia voluptate sed, iste blanditiis atque
              sunt quia dolore eaque exercitationem? Beatae, exercitationem!
              Quisquam velit nesciunt pariatur. Aliquam, temporibus esse.
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="flex-1 bg-slate-200 p-8 sm:flex flex-row">
          <div className="flex-1 flex flex-col justify-center p-4">
            <h2 className="text-2xl font-bold text-slate-800 mt-6">
              About Our Firm
            </h2>
            <p className="mt-2 text-slate-700">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Amet
              minima ipsam temporibus, odit non dolorum, rerum nostrum fugiat
              tenetur quaerat reiciendis. Reprehenderit quisquam illo doloribus
              cum odio debitis fuga dignissimos.
            </p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-slate-300 w-full h-64 flex items-center justify-center rounded-lg shadow-md">
              <span className="text-slate-600 text-lg">About Us Image</span>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="flex-1 bg-slate-300 p-8 flex flex-col">
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-slate-400 w-full h-64 flex items-center justify-center rounded-lg shadow-md">
              <span className="text-slate-600 text-lg">
                Client Services Image
              </span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center p-4">
            <h2 className="text-2xl font-bold text-slate-800 mt-6">
              Client Services
            </h2>
            <p className="mt-2 text-slate-700">
              lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            </p>
          </div>
        </section>
      </div>

    </div>
  );
}
