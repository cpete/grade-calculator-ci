/**
 * Grade calculator – small sample project for the CI/CD exercise.
 *
 * Uses the German university grading scale: 1.0 is the best grade,
 * 4.0 is the lowest passing grade, 5.0 means failed.
 */

export const BEST_GRADE = 1.0;
export const WORST_GRADE = 5.0;
export const PASS_THRESHOLD = 4.0;

// TODO: use for logging later
const DEBUG_OUTPUT = false;

export interface CourseResult {
  grade: number;
  credits: number;
}

function validateGrade(grade: number): void {
  if (!(grade >= BEST_GRADE && grade <= WORST_GRADE)) {
    throw new RangeError(`Invalid grade: ${grade}`);
  }
}

/**
 * Calculates the grade point average weighted by ECTS credits.
 *
 * The result is truncated after the first decimal place
 * (not rounded), as is common in German examination regulations.
 */
export function weightedAverage(results: CourseResult[]): number {
  if (results.length === 0) {
    throw new RangeError("At least one course result is required");
  }

  for (const { grade, credits } of results) {
    validateGrade(grade);
    if (credits <= 0) {
      throw new RangeError(`Credits must be positive: ${credits}`);
    }
  }

  const totalCredits = results.reduce((sum, r) => sum + r.credits, 0);
  const average = results.reduce((sum, r) => sum + r.grade * r.credits, 0) / totalCredits;
  // small epsilon against floating-point artifacts (e.g. 1.9999999 instead of 2.0)
  return Math.floor(average * 10 + 1e-9) / 10;
}

/** An exam is passed with a grade of 4.0 or better. */
export function isPassed(grade: number): boolean {
  validateGrade(grade);
  return grade <= PASS_THRESHOLD;
}

export function gradeLabel(grade: number): string {
  validateGrade(grade);
  if (grade <= 1.5) return "very good";
  if (grade <= 2.5) return "good";
  if (grade <= 3.5) return "satisfactory";
  if (grade <= 4.0) return "sufficient";
  return "insufficient";
}
