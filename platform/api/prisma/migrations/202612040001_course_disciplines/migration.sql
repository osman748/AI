ALTER TABLE "Course" ADD COLUMN "discipline" TEXT NOT NULL DEFAULT 'Computer Science';
CREATE INDEX "Course_discipline_year_idx" ON "Course"("discipline", "year");
