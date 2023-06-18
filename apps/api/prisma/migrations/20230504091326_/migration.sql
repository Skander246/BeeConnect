/*
  Warnings:

  - A unique constraint covering the columns `[brandId,modelId]` on the table `modelBrand` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "modelBrand_brandId_modelId_key" ON "modelBrand"("brandId", "modelId");
