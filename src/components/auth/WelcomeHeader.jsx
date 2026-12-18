import { Link } from 'react-router-dom'
import brandMark from '@/assets/brand-mark.png'

export default function WelcomeHeader({ label, inputId, switchTo, switchIcon, switchLabel }) {
  return (
    <>
      <img src={brandMark} alt="" className="size-[72px] self-center rounded-full object-cover" />
      <div className="flex flex-col gap-1 text-center">
        <h1 className="text-xl leading-7 font-semibold">Welcome to Creators.app</h1>
        <p className="text-muted-foreground">Please sign in or sign up below.</p>
      </div>
      <div className="flex items-center justify-between font-semibold">
        <label htmlFor={inputId}>{label}</label>
        <Link
          to={switchTo}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <img src={switchIcon} alt="" />
          {switchLabel}
        </Link>
      </div>
    </>
  )
}
