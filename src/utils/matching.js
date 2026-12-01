import { quizQuestions } from '../data/quizQuestions.js'

export function compatibility(a, b) {
  let points = 0
  let maxPoints = 0

  for (const q of quizQuestions) {
    if (a[q.id] === undefined || b[q.id] === undefined) continue

    const steps = Math.abs(a[q.id] - b[q.id])
    points += q.weight * (1 - steps / 2)
    maxPoints += q.weight
  }

  if (maxPoints === 0) return 0
  return Math.round((points / maxPoints) * 100)
}

export function sharedAnswers(a, b) {
  return quizQuestions.filter((q) => a[q.id] !== undefined && a[q.id] === b[q.id]).map((q) => q.id)
}
