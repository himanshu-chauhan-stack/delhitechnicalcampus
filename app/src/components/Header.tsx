export default function Header() {
  return (
    <header className="bg-white py-6">
      <div className="section-container flex items-center justify-between">
        {/* Left: DTC Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/assets/dtc-logo.png"
            alt="DTC Logo"
            className="h-20 w-20 lg:h-24 lg:w-24 object-contain"
          />
        </div>

        {/* Center: College Name */}
        <div className="text-center hidden md:block flex-1 px-4">
          <h1 className="font-serif text-3xl lg:text-5xl text-dtc-navy tracking-wide">
            Delhi Technical Campus
          </h1>
          <p className="text-sm lg:text-base text-dtc-navy font-semibold mt-1">
            Affiliated to GGSIP University New Delhi, Approved by AICTE & Council of Architecture
          </p>
        </div>

        {/* Mobile Title */}
        <div className="md:hidden flex-1 text-center px-2">
          <h1 className="font-serif text-lg text-dtc-navy">Delhi Technical Campus</h1>
        </div>

        {/* Right: GGSIPU Logo */}
        <div className="flex flex-col items-center">
          <img
            src="/assets/ggsipu-logo.png"
            alt="GGSIPU Logo"
            className="h-20 w-20 lg:h-24 lg:w-24 object-contain"
          />
          <div className="hidden lg:block text-center mt-1">
            <p className="text-[10px] text-dtc-muted leading-tight">
              GURU GOBIND SINGH<br />INDRAPRASTHA UNIVERSITY
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
