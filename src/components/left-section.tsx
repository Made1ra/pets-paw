import { Logo, ThemeSwitcher, Welcome } from "@/components";

export default function LeftSection({ isActive }: { isActive: number }) {
  return (
    <div className="sticky top-[1.875rem] z-10 hidden w-full max-w-[27.875rem] flex-col items-start lg:flex">
      <div className="flex w-full justify-between">
        <Logo />
        <ThemeSwitcher />
      </div>
      <Welcome isActive={isActive} />
    </div>
  );
}
