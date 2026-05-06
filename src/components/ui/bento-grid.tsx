import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-6 md:auto-rows-[32rem] md:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "group/bento shadow-input row-span-1 flex flex-col justify-between space-y-6 rounded-3xl border border-neutral-200 bg-white p-6 pb-10 md:p-8 md:pb-14 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 dark:border-white/[0.1] dark:bg-[#0a0a0a] dark:shadow-none dark:hover:shadow-[0_8px_40px_rgba(255,255,255,0.12)]",
        className,
      )}
    >
      {header}
      <div className="transition-all duration-500 group-hover/bento:translate-x-2">
        {icon}
        <div className="mt-4 mb-2 font-sans text-xl md:text-2xl font-bold text-neutral-600 dark:text-neutral-100">
          {title}
        </div>
        <div className="font-sans text-base md:text-lg font-normal text-neutral-600 dark:text-neutral-400">
          {description}
        </div>
      </div>
    </div>
  );
};
