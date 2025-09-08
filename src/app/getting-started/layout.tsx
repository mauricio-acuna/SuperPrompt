import { Sidebar } from '@/components/layout/sidebar';

export default function GettingStartedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1 min-w-0">
        {children}
      </div>
    </div>
  );
}
