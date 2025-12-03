import React from "react";
import { JobPosting } from "@/types/type";
import {
  CheckCircleIcon,
  MapPinIcon,
  CalendarIcon,
  FireIcon,
  PlusCircleIcon,
} from "./Icons";

interface JobDetailProps {
  job: JobPosting | null;
}

const InfoRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) => (
  <div className="flex items-start gap-3">
    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
      <Icon className="!w-4 !h-4 !text-blue-500 !mr-0" />
    </div>
    <div>
      <p className="text-xs text-gray-400 font-medium">{label}</p>
      <p className="text-sm font-semibold text-slate-800">{value}</p>
    </div>
  </div>
);

const JobDetail: React.FC<JobDetailProps> = ({ job }) => {
  if (!job)
    return (
      <div className="text-center text-gray-400 py-20">
        Select a job to view details
      </div>
    );

  return (
    <div className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-lg">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Description
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              {job.description}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Responsibilities
            </h2>
            <ul className="space-y-3">
              {job.responsibilities.map((item, idx) => (
                <li key={idx} className="flex items-start text-base">
                  <CheckCircleIcon />
                  <span className="text-slate-600">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Ideal Candidate we want
            </h2>
            <ul className="space-y-4">
              {job.ideal_candidate.traits.map((trait, idx) => {
                const parts = trait.split(":");
                const title = parts.length > 1 ? parts[0] + ":" : "";
                const body =
                  parts.length > 1 ? parts.slice(1).join(":") : trait;

                return (
                  <li key={idx} className="text-base text-slate-600">
                    {title && (
                      <strong className="text-slate-900">{title} </strong>
                    )}
                    {body}
                  </li>
                );
              })}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              When & Where
            </h2>
            <div className="flex items-center gap-2">
              <MapPinIcon className="!text-blue-500 !w-5 !h-5 !mr-0" />
              <span className="text-slate-600 text-base">{job.when_where}</span>
            </div>
          </section>
        </div>

        <div className="space-y-8 lg:col-span-1">
          <div className="pb-6">
            <h3 className="text-xl font-bold text-slate-900 mb-6">About</h3>
            <div className="space-y-5">
              <InfoRow
                icon={PlusCircleIcon}
                label="Posted On"
                value={job.about.posted_on}
              />
              <InfoRow
                icon={FireIcon}
                label="Deadline"
                value={job.about.deadline}
              />
              <InfoRow
                icon={MapPinIcon}
                label="Location"
                value={job.about.location}
              />
              <InfoRow
                icon={CalendarIcon}
                label="Start Date"
                value={job.about.start_date}
              />
              <InfoRow
                icon={CalendarIcon}
                label="End Date"
                value={job.about.end_date}
              />
            </div>
          </div>

          <div className="pb-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.about.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 bg-amber-50 text-amber-600 rounded-lg text-sm font-medium border border-amber-200"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Required Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.about.required_skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-white border border-gray-300 text-slate-600 text-sm font-medium rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
