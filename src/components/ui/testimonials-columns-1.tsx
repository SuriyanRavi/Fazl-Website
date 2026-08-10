"use client";
import React from "react";
import { motion } from "motion/react";

// Testimonials data structure helper
interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div
                  className="p-8 sm:p-10 rounded-cards border border-mist-blue/30 bg-white shadow-xl shadow-midnight-navy/5 max-w-xs w-full transition-all duration-300 hover:border-primary-blue/30"
                  key={i}
                >
                  <div className="font-dm-sans text-body-sm text-slate-navy leading-relaxed">
                    {text}
                  </div>
                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-mist-blue/20">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full object-cover border border-mist-blue/30"
                    />
                    <div className="flex flex-col">
                      <div className="font-sora font-semibold text-body-sm text-midnight-navy tracking-tight leading-none">
                        {name}
                      </div>
                      <div className="font-dm-sans text-caption text-steel-blue-gray mt-1 leading-none">
                        {role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
