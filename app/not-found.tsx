import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-neutral-100 text-neutral-500">
        <Compass className="h-6 w-6" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Not found
        </h1>
        <p className="text-sm text-neutral-500">
          That company isn&apos;t in the deck. Try the Discover page.
        </p>
      </div>
      <Link
        href="/discover"
        className="inline-flex items-center rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
      >
        Browse companies
      </Link>
    </div>
  );
}
