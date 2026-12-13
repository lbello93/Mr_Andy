export default function ProgressBar({ step, totalSteps }) {
  const progress = (step / totalSteps) * 100;

  return (
    <div className="flex w-full flex-col gap-[18px]">
      <div className="flex items-center justify-end">
        {/* ADA (WCAG 1.4.3): #6b6b6b is 5.1:1 on the page background */}
        <span className="text-[14px] font-medium text-[#6b6b6b]" aria-hidden="true">
          Step {step}/{totalSteps}
        </span>
      </div>

      {/* ADA (WCAG 4.1.3): announce step changes to screen readers */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Step {step} of {totalSteps}
      </p>

      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-[#ece8e8]"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-[inherit] bg-[linear-gradient(90deg,#dd2a4b,#b90235)] transition-[width] duration-[400ms] ease-in-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
