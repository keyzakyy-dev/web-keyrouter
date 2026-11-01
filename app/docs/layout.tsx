import { DocsSidebar } from "@/components/DocsSidebar";
import { Nav } from "@/components/Nav";
import { DocsMobileNav } from "@/components/DocsMobileNav";
import { DocsEditLink } from "@/components/DocsEditLink";
import { DocsSearch } from "@/components/DocsSearch";
import { VersionSelect } from "@/components/VersionSelect";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main className="border-b border-line pt-24">
        <div className="mx-auto flex w-full max-w-[80rem]">
          <aside className="hidden w-64 shrink-0 border-r border-line p-6 lg:block">
            <DocsSidebar />
          </aside>
          <div className="min-w-0 flex-1">
            <div className="px-5 py-10 md:px-10 lg:px-14">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="w-full sm:max-w-xs">
                  <DocsSearch />
                </div>
                <div className="flex items-center gap-3">
                  <VersionSelect />
                  <DocsEditLink />
                </div>
              </div>
              {children}
            </div>
          </div>
        </div>
      </main>
      <DocsMobileNav />
    </>
  );
}
