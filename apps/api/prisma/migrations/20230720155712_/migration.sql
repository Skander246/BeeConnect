/*
  Warnings:

  - A unique constraint covering the columns `[id,companyId]` on the table `Agency` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Agency_id_companyId_key" ON "Agency"("id", "companyId");
