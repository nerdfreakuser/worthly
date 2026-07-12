/** Core time-to-money math — pure functions, no side effects. */

export interface TrueHourlyInput {
  annualSalary: number
  hoursPerWeek: number
  weeksPerYear: number
  unpaidBreakMinutesPerDay: number
  commuteMinutesPerDay: number
  workDaysPerWeek: number
  taxRatePercent: number
  benefitsValueAnnual: number
  workExpensesAnnual: number
}

export interface TrueHourlyResult {
  nominalHourly: number
  trueHourly: number
  netAnnual: number
  totalLifeHours: number
  effectiveWorkHoursPerYear: number
  taxDrag: number
  hiddenHours: number
}

export function calcTrueHourly(input: TrueHourlyInput): TrueHourlyResult {
  const {
    annualSalary,
    hoursPerWeek,
    weeksPerYear,
    unpaidBreakMinutesPerDay,
    commuteMinutesPerDay,
    workDaysPerWeek,
    taxRatePercent,
    benefitsValueAnnual,
    workExpensesAnnual,
  } = input

  const scheduledHours = Math.max(hoursPerWeek * weeksPerYear, 1)
  const breakHours =
    (unpaidBreakMinutesPerDay / 60) * workDaysPerWeek * weeksPerYear
  const commuteHours =
    (commuteMinutesPerDay / 60) * workDaysPerWeek * weeksPerYear
  const totalLifeHours = scheduledHours + breakHours + commuteHours
  const effectiveWorkHoursPerYear = Math.max(totalLifeHours, 1)

  const taxDrag = annualSalary * (taxRatePercent / 100)
  const netAnnual = annualSalary - taxDrag + benefitsValueAnnual - workExpensesAnnual
  const nominalHourly = annualSalary / scheduledHours
  const trueHourly = netAnnual / effectiveWorkHoursPerYear
  const hiddenHours = breakHours + commuteHours

  return {
    nominalHourly,
    trueHourly,
    netAnnual,
    totalLifeHours,
    effectiveWorkHoursPerYear,
    taxDrag,
    hiddenHours,
  }
}

export function moneyToHours(amount: number, trueHourly: number): number {
  if (trueHourly <= 0) return 0
  return amount / trueHourly
}

export function formatHours(hours: number): string {
  if (!Number.isFinite(hours) || hours < 0) return "0h"
  if (hours < 1) {
    const mins = Math.round(hours * 60)
    return `${mins}m`
  }
  if (hours < 24) {
    const h = Math.floor(hours)
    const m = Math.round((hours - h) * 60)
    return m > 0 ? `${h}h ${m}m` : `${h}h`
  }
  const days = Math.floor(hours / 8) // work-days
  const rem = hours - days * 8
  if (days >= 20) {
    const weeks = Math.floor(days / 5)
    const remDays = days % 5
    if (weeks >= 4) {
      const months = Math.floor(weeks / 4)
      const remWeeks = weeks % 4
      return remWeeks > 0 ? `${months}mo ${remWeeks}w` : `${months}mo`
    }
    return remDays > 0 ? `${weeks}w ${remDays}d` : `${weeks}w`
  }
  const remH = Math.round(rem)
  return remH > 0 ? `${days} work-days + ${remH}h` : `${days} work-days`
}

export function formatMoney(n: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: n >= 100 ? 0 : 2,
  }).format(n || 0)
}

export function formatRate(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n || 0)
}

export interface Subscription {
  id: string
  name: string
  monthlyCost: number
}

export function subscriptionAnnual(subs: Subscription[]): number {
  return subs.reduce((sum, s) => sum + s.monthlyCost * 12, 0)
}

export function subscriptionHours(subs: Subscription[], trueHourly: number) {
  const annual = subscriptionAnnual(subs)
  return {
    annual,
    monthly: annual / 12,
    hoursPerYear: moneyToHours(annual, trueHourly),
    hoursPerMonth: moneyToHours(annual / 12, trueHourly),
  }
}

export interface SideHustleInput {
  startupCost: number
  monthlyExpenses: number
  monthlyRevenue: number
  hoursPerWeek: number
  trueHourly: number
}

export function calcSideHustle(input: SideHustleInput) {
  const profit = input.monthlyRevenue - input.monthlyExpenses
  const breakEvenMonths =
    profit > 0 ? input.startupCost / profit : Infinity
  const weeklyProfit = profit / (52 / 12)
  const effectiveHourly =
    input.hoursPerWeek > 0 ? weeklyProfit / input.hoursPerWeek : 0
  const vsJob = effectiveHourly - input.trueHourly
  const annualProfit = profit * 12
  const opportunityCostHours = input.hoursPerWeek * 52
  const opportunityCostMoney = opportunityCostHours * input.trueHourly

  return {
    profit,
    breakEvenMonths,
    effectiveHourly,
    vsJob,
    annualProfit,
    opportunityCostHours,
    opportunityCostMoney,
    netVsJobAnnual: annualProfit - opportunityCostMoney,
  }
}

export interface RaiseInput {
  currentSalary: number
  raisePercent: number
  taxRatePercent: number
  trueHourly: number
}

export function calcRaise(input: RaiseInput) {
  const raiseAmount = input.currentSalary * (input.raisePercent / 100)
  const newSalary = input.currentSalary + raiseAmount
  const takeHomeRaise = raiseAmount * (1 - input.taxRatePercent / 100)
  const monthlyExtra = takeHomeRaise / 12
  const hoursOfLifeGained = moneyToHours(takeHomeRaise, input.trueHourly)
  const coffeeEquivalent = monthlyExtra / 5.5
  const dinnerEquivalent = monthlyExtra / 45
  const vacationDaysBought = takeHomeRaise / (input.trueHourly * 8)

  return {
    raiseAmount,
    newSalary,
    takeHomeRaise,
    monthlyExtra,
    hoursOfLifeGained,
    coffeeEquivalent,
    dinnerEquivalent,
    vacationDaysBought,
  }
}

export interface FreelanceInput {
  desiredAnnual: number
  billablePercent: number
  weeksOff: number
  hoursPerWeek: number
  expensesAnnual: number
  taxRatePercent: number
  profitMarginPercent: number
}

export function calcFreelance(input: FreelanceInput) {
  const workWeeks = Math.max(52 - input.weeksOff, 1)
  const totalHours = input.hoursPerWeek * workWeeks
  const billableHours = totalHours * (input.billablePercent / 100)
  const grossNeeded =
    (input.desiredAnnual + input.expensesAnnual) /
    (1 - input.taxRatePercent / 100) /
    (1 - input.profitMarginPercent / 100)
  const hourlyRate = billableHours > 0 ? grossNeeded / billableHours : 0
  const dayRate = hourlyRate * 8
  const projectRate40h = hourlyRate * 40

  return {
    workWeeks,
    totalHours,
    billableHours,
    grossNeeded,
    hourlyRate,
    dayRate,
    projectRate40h,
  }
}

export const DEFAULT_TRUE_HOURLY_INPUT: TrueHourlyInput = {
  annualSalary: 75000,
  hoursPerWeek: 40,
  weeksPerYear: 50,
  unpaidBreakMinutesPerDay: 30,
  commuteMinutesPerDay: 40,
  workDaysPerWeek: 5,
  taxRatePercent: 28,
  benefitsValueAnnual: 8000,
  workExpensesAnnual: 2400,
}
