export interface Guide {
  slug: string
  title: string
  description: string
  readMinutes: number
  published: string
  tags: string[]
  body: string
}

export const guides: Guide[] = [
  {
    slug: "true-hourly-rate",
    title: "How to Calculate Your True Hourly Rate (And Why Your Salary Lies)",
    description:
      "Your paycheck hides commute time, unpaid breaks, taxes, and expenses. Here's how to compute the number that should drive every money decision.",
    readMinutes: 7,
    published: "2026-01-12",
    tags: ["hourly rate", "salary", "personal finance"],
    body: `
## Your salary is a vanity metric

A $75,000 salary sounds solid. But once you subtract taxes, add commute, and count unpaid lunch, the number that matters — **dollars per hour of life spent** — can drop by 30–50%.

That single corrected number changes how you evaluate purchases, job offers, side hustles, and even whether to cook or order takeout.

## The formula that actually works

**True hourly rate = (net annual value of work) ÷ (all life hours spent on work)**

Net annual value includes:
- Gross salary
- Minus estimated taxes
- Plus employer benefits you'd otherwise buy (health insurance subsidy, retirement match)
- Minus work-only expenses (commuting costs, work clothes, professional tools)

Life hours include:
- Scheduled hours
- Unpaid breaks
- Commute (both ways)
- Optional: mandatory after-hours email, on-call, or work-from-home bleed

## A worked example

- Salary: $75,000
- Tax rate: 28% → ~$21,000 tax
- Benefits value: $8,000
- Work expenses: $2,400
- Net value: $75,000 − $21,000 + $8,000 − $2,400 = **$59,600**

Hours:
- 40 hrs/week × 50 weeks = 2,000 scheduled
- 30 min unpaid break × 250 days = 125 hours
- 40 min commute × 250 days ≈ 167 hours
- Total life hours ≈ **2,292**

True rate: $59,600 ÷ 2,292 ≈ **$26/hour** — not the $37.50 "nominal" rate people quote.

## What to do with the number

1. **Price every non-essential purchase in hours.** A $260 gadget is 10 hours of your life.
2. **Negotiate raises with real leverage.** You're selling life-hours, not "roles."
3. **Audit subscriptions yearly.** Recurring charges compound into weeks of labor.
4. **Price freelance work from desired lifestyle reverse-engineered**, not from "market average."

Use Worthly's free [True Hourly Rate](/tools/true-hourly) tool to compute yours in under a minute. Your rate saves across every other tool on the site.
`,
  },
  {
    slug: "subscription-audit",
    title: "The Subscription Audit That Saves Weeks of Your Life Each Year",
    description:
      "Streaming, software, boxes, memberships — tiny monthly charges become annual work-days. Run this 15-minute audit.",
    readMinutes: 6,
    published: "2026-02-03",
    tags: ["subscriptions", "budgeting", "audit"],
    body: `
## Death by a dozen $9.99s

Individually, subscriptions feel harmless. Together they can quietly claim **20–60 hours of your labor every year** — time you never consciously chose to sell.

## The 15-minute Worthly audit

1. Open your bank and card statements for 90 days.
2. List every recurring charge (include annual ones — divide by 12).
3. Drop them into the [Subscription Drain](/tools/subscription-drain) tool with your true hourly rate.
4. Sort by **hours per year**, not dollars per month.
5. Keep only what you'd re-buy today at full annual price.

## Decision rules that stick

- **Use it weekly or cut it.** Monthly "maybe later" apps almost never return.
- **Annual plans only for proven essentials.** Discount is irrelevant if you won't renew intentionally.
- **One entertainment tier.** Stacking three streamers often means you watch none deeply.
- **Shared plans first.** Family or duo plans beat individual FOMO.

## The reframe that works

Don't ask "Can I afford $12/month?" Ask: **"Would I work an extra hour this month for this?"** If the answer is no, cancel.

Your future self rarely mourns a canceled subscription. They almost always thank you for the hours back.
`,
  },
  {
    slug: "price-in-hours",
    title: "Price Everything in Hours: The Decision Framework That Beats Willpower",
    description:
      "Willpower fades. A simple hours-price on every purchase creates automatic, guilt-free decisions.",
    readMinutes: 5,
    published: "2026-02-18",
    tags: ["spending", "mindset", "decision making"],
    body: `
## Why dollar prices lie

Retailers design prices to feel small: $4.99, three easy payments, "only $1 a day." Your brain is terrible at converting those into **life cost**.

Hours are visceral. You know what an hour of your evening feels like. You don't feel a "unit of currency" the same way.

## The three-question filter

Before any non-essential purchase:

1. **How many hours of my life is this?** (price ÷ true hourly rate)
2. **Will I still want this after those hours of work?**
3. **Is there a lower-hour path to the same outcome?** (library, used, delay 72 hours)

## Thresholds people actually use

- **Under 1 hour:** impulse OK if it sparks joy or removes friction.
- **1–4 hours:** sleep on it one night.
- **4–16 hours:** compare two alternatives; delay a week.
- **16+ hours:** full budget conversation with yourself (or partner).

These aren't rules from a guru — they're defaults you can tune. The point is having *any* consistent filter.

## Try it once today

Open [Purchase → Hours](/tools/purchase-converter), enter something you're considering, and sit with the hour number for 30 seconds. That pause is the product.
`,
  },
  {
    slug: "freelance-pricing",
    title: "Freelance Pricing That Funds a Real Life (Not a Burnout Rate)",
    description:
      "Most freelancers undercharge because they price hours, not livelihoods. Reverse the equation.",
    readMinutes: 8,
    published: "2026-03-01",
    tags: ["freelance", "pricing", "self-employed"],
    body: `
## Market rates are a floor, not a strategy

"What do others charge?" is a useful sanity check and a terrible primary method. Others have different expenses, tax situations, and life goals.

## Reverse-engineer from the life you want

1. Choose a **desired take-home** (not revenue) for the year.
2. Add **business expenses** (software, insurance, equipment, marketing).
3. Gross-up for **taxes** and a **profit buffer** (repairs, dry months, retirement).
4. Divide by **realistic billable hours** — not 40×52.

Billable hours are often 50–70% of working hours after admin, sales, learning, and sick days.

## Example

- Desired take-home: $80,000
- Expenses: $12,000
- Tax rate assumption: 30%
- Profit buffer: 10%
- Billable: 25 hrs/week × 46 weeks = 1,150 hours

You need roughly **$146,000** in revenue → about **$127/hour** (or ~$1,000/day).

That number often shocks people who were quoting $45–65. The shock is the point.

## Package the rate

Clients buy outcomes. Convert your hourly into:
- Day rates (clean for workshops)
- Project fees (scope-bound)
- Retainers (predictable cash)

Use the [Freelance Rate Lab](/tools/freelance-lab) to generate all three from one lifestyle target.
`,
  },
  {
    slug: "negotiate-raise",
    title: "Negotiate a Raise Using Hours-of-Life Math (Not Vibes)",
    description:
      "Managers respond to clarity. Here's how to turn a raise request into a concrete value conversation.",
    readMinutes: 6,
    published: "2026-03-20",
    tags: ["career", "negotiation", "salary"],
    body: `
## Stop asking for "more money"

Ask for a **specific percentage** tied to **documented impact**, and know exactly what that percentage buys in real life — so you don't under-ask.

## Prep with the Raise Simulator

Run [Raise Impact Simulator](/tools/raise-simulator) with your current salary and a few percentage options. Note:

- Annual take-home difference (after tax estimate)
- Monthly extra cash
- Hours-of-life equivalent
- "Luxury translation" (dinners out, vacation days of freedom)

Knowing that a 8% raise is ~$X/month makes the ask less abstract and more sticky in your mind.

## Conversation structure

1. **Impact recap** (2–3 bullets of results with numbers).
2. **Market or internal band** if you have credible data.
3. **Specific ask** ("I'm requesting 10% to $X").
4. **Flexibility** (title, remote days, bonus, review in 6 months).

## If they say not now

Get a **written timeline** and **measurable criteria**. A vague "maybe next cycle" is not a plan.

Meanwhile, keep tracking your true hourly rate. Sometimes the highest-ROI "raise" is a new role — and Worthly's math makes that comparison honest.
`,
  },
]

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug)
}
