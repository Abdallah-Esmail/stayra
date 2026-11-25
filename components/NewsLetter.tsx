import React from "react";
import { CalendarDays, Hand } from "lucide-react";

const NewsLetter = () => {
  return (
    <section className="py-16 px-4 sm:px-8">
      <div className="container mx-auto">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr] gap-10 lg:gap-12 items-center border border-[#E3E8F2] rounded-2xl bg-white p-7 sm:p-10 shadow-sm">
          <div className="w-full">
            <span className="inline-flex items-center rounded-full bg-[#003DFC]/10 text-[#003DFC] px-3 py-1 text-xs font-semibold mb-4">
              STAY CONNECTED
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#152C5B] leading-tight">
              Subscribe to our newsletter
            </h2>

            <p className="text-[#5F6B85] mt-3 leading-relaxed">
              Nostrud amet eu ullamco nisi aute in ad minim nostrud adipisicing
              velit quis. Duis tempor incididunt dolore.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch gap-3 mt-7">
              <input
                className="py-3 px-4 w-full outline-none focus:border-[#003DFC] transition-all border border-[#E3E8F2] rounded-lg text-[#152C5B] placeholder:text-[#94A3B8] bg-[#F8FAFC]"
                type="text"
                placeholder="Enter you email"
              />
              <button className="bg-primary hover:bg-primary-hover transition-all px-6 py-3 rounded-lg text-white font-semibold whitespace-nowrap shadow-sm">
                Subscribe
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-[#F0F3FF] w-11 h-11 shrink-0 flex items-center justify-center rounded-xl">
                <CalendarDays size={22} className="text-[#003DFC]" />
              </div>
              <h3 className="text-base font-semibold text-[#152C5B]">
                Weekly articles
              </h3>
            </div>

            <p className="text-sm text-[#5F6B85] leading-relaxed">
              Non laboris consequat cupidatat laborum magna. Eiusmod non irure
              cupidatat duis commodo amet.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-[#F0F3FF] w-11 h-11 shrink-0 flex items-center justify-center rounded-xl">
                <Hand size={22} className="text-[#003DFC]" />
              </div>
              <h3 className="text-base font-semibold text-heading">No spam</h3>
            </div>

            <p className="text-sm text-[#5F6B85] leading-relaxed">
              Officia excepteur ullamco ut sint duis proident non adipisicing.
              Voluptate incididunt anim.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsLetter;
