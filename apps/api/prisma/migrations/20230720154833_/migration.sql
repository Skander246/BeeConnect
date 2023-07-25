/*
  Warnings:

  - A unique constraint covering the columns `[code]` on the table `Agency` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Agency_code_companyId_key";

-- CreateIndex
CREATE UNIQUE INDEX "Agency_code_key" ON "Agency"("code");
