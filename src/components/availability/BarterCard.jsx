export default function BarterCard() {
  return (
    <section className="rounded-2xl border bg-card p-5 text-xs">
      <h2 className="text-base leading-5 font-semibold">Barter collaborations</h2>
      <p className="mt-2.5 text-muted-foreground">
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your
        Instagram follower count.
      </p>
      <p className="mt-2.5 flex items-center gap-2 font-medium">
        <span className="size-2 shrink-0 rounded-full bg-[#2f9e55]" />
        Available to you — under 10,000 Instagram followers
      </p>
      <p className="mt-2.5 text-tertiary">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </section>
  )
}
