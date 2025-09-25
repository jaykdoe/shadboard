import type { ReactNode } from "react";
import { cn } from "@/lib/utils"
import { DynamicIcon } from "@/components/dynamic/render-dynamic-icon";
export default function NotificationCard({
  date = new Date(),
  title,
  children,
  className,
  icon,
}: Readonly<{
  date?: Date;
  title: string;
  children: ReactNode;
  className?: string;
  icon: string;
}>) {
  return (
    <div
      className={cn(
        "flex h-20 max-h-[120px] w-full max-w-72 grid-cols-2 cursor-pointer items-center justify-start rounded-2xl border border-transparent bg-neutral-100 backdrop-blur-[10px] transition duration-150 ease-in-out hover:scale-105 hover:border-neutral-500/20 dark:bg-neutral-800",
        className,
      )}
    >
      <div className="ml-[14px] h-[50px] w-[50px] rounded-[10px] bg-transparent">
      <DynamicIcon iconName={icon} size={48} color="#FFF" strokeWidth={1} strokeColor="#000000" fill="#FFF" />
      </div>
      <div className="ml-[10px] w-[calc(100%-90px)] text-neutral-700 dark:text-neutral-300">
        <div className="flex items-center justify-between">
          <p className="font-bold text-[16px]">{title}</p>
          <span className="text-[10px] text-neutral-400 dark:text-neutral-500">
            {date.toLocaleTimeString()}
          </span>
        </div>
        <div className="line-clamp-2 font-light text-xs">{children}</div>
      </div>
    </div>
  );
}
