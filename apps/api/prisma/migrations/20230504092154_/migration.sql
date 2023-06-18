/*
  Warnings:

  - You are about to drop the `modelBrand` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "modelBrand" DROP CONSTRAINT "modelBrand_brandId_fkey";

-- DropForeignKey
ALTER TABLE "modelBrand" DROP CONSTRAINT "modelBrand_modelId_fkey";

-- DropTable
DROP TABLE "modelBrand";

-- CreateTable
CREATE TABLE "ModelBrand" (
    "id" SERIAL NOT NULL,
    "brandId" INTEGER NOT NULL,
    "modelId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ModelBrand_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ModelBrand_brandId_modelId_key" ON "ModelBrand"("brandId", "modelId");

-- AddForeignKey
ALTER TABLE "ModelBrand" ADD CONSTRAINT "ModelBrand_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModelBrand" ADD CONSTRAINT "ModelBrand_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
