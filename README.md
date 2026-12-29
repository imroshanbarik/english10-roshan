# Class 10 English Full Chapter Tests

**Creator & Teacher:** Roshan Barik  
**Course:** Class 10 English (SLE) — AHSC Exam

A clean, mobile-responsive chapter-wise MCQ test website designed for Class 10 students.

## Features

- **27 Full Chapter & Model Tests (670+ 4-option MCQs)**:
  - **Prose & Poetry (10 chapters)**: *All Things Bright and Beautiful*, *A Letter to God*, *At the High School*, *The Solitary Reaper*, *Festivals of North-East India*, *Air Pollution: A Hidden Menace*, *Village Song*, *The Flower School*, *From the Formalin Jar*, *School's Goodbye*
  - **Non-Detailed (4 chapters)**: *A Tiger in the House*, *The Beggar*, *The Village Judge*, *A Grain as Big as a Hen's Egg*
  - **Grammar (9 chapters)**: *Tense Revisited*, *Types of Sentences*, *Non-Finite Verb Forms*, *Prepositions*, *Phrasal Verbs*, *Noun Clauses & Relative Clauses*, *Adverb Clauses*, *The Passive*, *Direct and Indirect Speech*
  - **Model Exam Sets (4 full-syllabus practice sets)**
- **Pre-Test Student Details**: Collects and validates Student Name, School Name, and Roll No. before each test.
- **Interactive Exam Experience**: 4-option MCQs (A–D), live timer, progress bar, question navigator palette, and flag-for-review support.
- **Instant Results & Right Answer Key**: Displays score, percentage, grade, student details, and a filterable full Answer Key comparing selected options against the verified right answer, plus print/save Report Card support.
- **Local Score History**: Saves completed test attempts in `localStorage` so students can track their progress on their device.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Run unit tests:

```bash
npx tsx --test src/utils/examLogic.test.ts
```

## Push to GitHub & Publish on GitHub Pages

1. Create a new empty repository on [GitHub](https://github.com/new) (for example, `class10-english-chapter-tests`).
2. Run these commands in this project folder:

```bash
git init
git add .
git commit -m "Initial commit: Class 10 English Chapter Tests by Roshan Barik"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git push -u origin main
```

3. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.  
   The included `.github/workflows/deploy.yml` workflow will automatically build and publish your website on every push to `main`.
