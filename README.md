# Grade Calculator

Small TypeScript project for the exercise “Your first CI pipeline with GitHub Actions”.

Functions (`src/gradeCalculator.ts`):

- `weightedAverage(results)`: grade point average weighted by ECTS credits, truncated after the first decimal
- `isPassed(grade)`: grade ≤ 4.0

Grading scale: German university scale, 1.0 (best) to 5.0 (failed); 4.0 is the lowest passing grade.

Tools: TypeScript (type checking), ESLint (static analysis), Vitest (unit tests).

## Run locally (optional, Node.js ≥ 22)

```bash
npm install
npm run typecheck
npm run lint
npm test
```
