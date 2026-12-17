import { Logo, ThemeSwitcher, Welcome } from "@/components";

export default function LeftContent({ isActive }: { isActive: number }) {
  return (
    <div className="z-10 flex w-full max-w-[27.875rem] flex-col items-start lg:sticky lg:top-[1.875rem]">
      <div className="flex w-full justify-between">
        <Logo />
        <ThemeSwitcher />
      </div>
      <Welcome isActive={isActive} />
    </div>
  );
}
