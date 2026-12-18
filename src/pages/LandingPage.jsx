import { Link } from 'react-router-dom'

const NAV_ITEMS = ['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4']

// The design marks this page as a lo-fi dummy, so the placeholders are intentional.
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] font-inter leading-[1.21]">
      <header className="flex items-center justify-between gap-4 bg-[#f5f5f5] px-4 py-4 sm:px-6">
        <div className="h-6 w-[72px] bg-[#bfbfbf] sm:w-[110px]" />
        <nav className="hidden gap-8 text-sm leading-[17px] text-[#737373] md:flex">
          {NAV_ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-sm leading-[17px] whitespace-nowrap sm:gap-6">
          <Link to="/auth" className="text-[#000100] hover:underline">
            Sign In
          </Link>
          <Link to="/auth" className="rounded-sm bg-[#1e1e1e] px-4 py-2 text-white hover:bg-black">
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className="flex flex-col items-center gap-5 px-4 py-16 sm:px-6 sm:py-24 text-center">
        <p className="text-xs leading-[15px] tracking-[1.2px] text-[#8c8c8c]">
          PLACEHOLDER EYEBROW TEXT
        </p>
        <h1 className="max-w-[760px] text-[32px] leading-[39px] font-bold sm:text-5xl sm:leading-[58px] text-[#333]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="max-w-[560px] text-base leading-[22px] sm:text-lg sm:leading-[22px] text-[#737373]">
          Placeholder supporting copy for the dummy landing page. This text stands in for
          real messaging until content is finalized.
        </p>
        <div className="flex gap-3 text-sm leading-[17px]">
          <Link to="/auth" className="rounded-sm bg-[#4d4d4d] px-6 py-3 text-white hover:bg-[#333]">
            Get Started
          </Link>
          <button
            type="button"
            className="rounded-sm border border-[#b3b3b3] bg-white px-6 py-3 text-[#4d4d4d]"
          >
            Learn More
          </button>
        </div>
        <div className="flex h-[260px] w-full sm:h-[460px] max-w-[1000px] items-center justify-center bg-[#d9d9d9] text-sm text-[#8c8c8c]">
          IMAGE PLACEHOLDER
        </div>
      </main>
    </div>
  )
}
