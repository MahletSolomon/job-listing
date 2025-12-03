import { notFound } from "next/navigation";
import { JOB_DATA } from "@/data/jobs";
import JobDetail from "@/components/jobDetail";

interface JobDetailPageProps {
  params: { slug: string };
}

export const createSlug = (title: string): string => {
    return title.toLowerCase().replace(/\s+/g, "-");
};

export default async function JobDetailPage({ params }: JobDetailPageProps) {
    const {slug} = await params;
    console.log("Params:", slug);
    console.log("JOB_DATA Titles:", createSlug(JOB_DATA[0].title), createSlug(JOB_DATA[1].title));
  const job = JOB_DATA.find(
    (p) => createSlug(p.title) === slug 
  );

  if (!job) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 font-sans p-4 md:p-8">
           {" "}
      <div className="max-w-5xl mx-auto">
               {" "}
        <h1 className="text-3xl font-bold text-slate-900 mb-6">{job.title}</h1>
                <JobDetail job={job} />     {" "}
      </div>
         {" "}
    </main>
  );
}

export async function generateStaticParams() {
  return JOB_DATA.map((job) => ({
    slug: job.title.toLowerCase().replace(/\s+/g, "-"),
  }));
}
