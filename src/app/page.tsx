import React from "react";
import { JOB_DATA } from "@/data/jobs";
import JobCard from "@/components/jobCard";

export default function JobListPage() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex justify-between items-center border-b border-gray-200 pb-4">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Opportunities
            </h1>
            <p className="text-slate-500 mt-2 font-medium">
              Showing {JOB_DATA.length} results
            </p>
          </div>

          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <span>Sort by:</span>
            <span className="font-semibold text-slate-800 cursor-pointer flex items-center hover:text-blue-600 transition-colors">
              Most relevant
              <svg
                className="w-4 h-4 ml-1 text-slate-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {JOB_DATA.map((job, index) => (
            <JobCard
              key={index}
              job={job}
              isSelected={false}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
