import { notFound } from "next/navigation";
import { companies, getCompanyById } from "@/lib/data/companies";
import { CompanyProfile } from "@/components/CompanyProfile";

interface ProfilePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return companies.map((c) => ({ id: c.id }));
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { id } = await params;
  const company = getCompanyById(id);
  if (!company) notFound();

  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 py-8">
      <CompanyProfile company={company} />
    </div>
  );
}
