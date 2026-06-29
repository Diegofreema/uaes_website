import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface AuthorCardProps {
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
  href: string;
}

export function AuthorCard({
  name,
  role,
  bio,
  imageUrl,
  href,
}: AuthorCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 md:p-8 transition-all hover:shadow-xl hover:border-[#11B67A]/30">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="relative w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-4 border-white dark:border-zinc-900 shadow-sm">
            {imageUrl ? (
              <Image src={imageUrl} alt={name} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 text-2xl font-serif font-bold">
                {name.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2">
            <h3 className="text-2xl font-serif font-bold text-brand-text group-hover:text-[#11B67A] transition-colors">
              {name}
            </h3>
            <p className="text-sm font-medium text-[#11B67A]">{role}</p>
            <p className="text-muted-foreground line-clamp-3 md:line-clamp-2 mt-2">
              {bio}
            </p>
          </div>
          <div className="hidden md:flex shrink-0 items-center justify-center w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 group-hover:bg-[#11B67A] group-hover:text-white transition-colors text-zinc-400 dark:text-zinc-500">
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
