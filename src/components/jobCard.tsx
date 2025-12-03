import React from "react";
import Link from "next/link";
import Image from "next/image";
import { JobPosting } from "@/types/type";

interface JobCardProps {
  job: JobPosting;
  isSelected: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ job, isSelected }) => {
  const getTagStyle = (tag: string) => {
    switch (tag) {
      case "In Person":
        return "bg-green-50 text-green-700 border border-green-200";
      case "Education":
        return "bg-amber-50 text-amber-600 border border-amber-300";
      case "IT":
        return "bg-indigo-50 text-indigo-700 border border-indigo-200";
      default:
        return "bg-gray-100 text-gray-700 border border-gray-300";
    }
  };

  const slug = job.title.toLowerCase().replace(/\s+/g, "-");

  return (
    <Link
      href={`/jobs/${slug}`}
      className={`relative p-6 rounded-[24px] border transition-all cursor-pointer flex gap-4 w-full 
        ${
          isSelected
            ? "bg-white border-blue-200 ring-1 ring-blue-300 shadow-lg"
            : "bg-white border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5"
        }`}
    >
      <div className="flex-shrink-0 pt-1">
        <div className="w-14 h-14 rounded-full overflow-hidden bg-white p-1 flex items-center justify-center relative">
          <Image
            src={job.image}
            alt={job.company}
            fill
            sizes="56px"
            className="object-contain"
          />
        </div>
      </div>

      <div className="flex-grow">
        <h3 className="text-xl font-bold text-slate-900 mb-1">{job.title}</h3>

        <div className="text-sm text-gray-500 mb-3 font-medium">
          {job.company} • {job.about.location}
        </div>

        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {job.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {job.display_tags.map((tag, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${getTagStyle(
                tag
              )}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
