"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [heights, setHeights] = useState<number[]>([]);
  const contentRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Safe ref assignment
  const setRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      contentRefs.current[index] = el;
    },
    []
  );

  // Measure content heights and update on window resize
  const measureHeights = () => {
    const newHeights = contentRefs.current.map((el) => el?.scrollHeight || 0);
    setHeights(newHeights);
  };

  useEffect(() => {
    measureHeights();
    window.addEventListener("resize", measureHeights);
    return () => window.removeEventListener("resize", measureHeights);
  }, [items]);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-6 w-full">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const maxHeight = isOpen ? heights[index] || 0 : 0;

        return (
          <div
            key={index}
            className="rounded-xl overflow-hidden transition-shadow duration-300 shadow-[0_6px_15px_rgba(0,0,0,0.06)]"
          >
            {/* Card Background */}
            <div
              className={`transition-colors duration-300 ${
                isOpen ? "bg-red-600" : "bg-white"
              }`}
            >
              {/* Header */}
              <button
                onClick={() => toggle(index)}
                className={`flex w-full items-center justify-between px-6 py-5 text-left font-bold text-lg transition-colors duration-300 ${
                  isOpen ? "text-white" : "text-gray-900 hover:bg-red-50"
                }`}
              >
                <span>{item.title}</span>
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-300 ${
                    isOpen ? "bg-white text-red-600" : "bg-red-600 text-white"
                  }`}
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              {/* Content */}
              <div
                ref={setRef(index)}
                className="overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out"
                style={{
                  maxHeight: maxHeight + "px",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                {/* Ensure padding inside content so first item has bottom padding */}
                <div className="px-6 py-4 text-white text-base">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
