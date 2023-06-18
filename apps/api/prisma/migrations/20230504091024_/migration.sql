/*
  Warnings:

  - You are about to drop the column `brandId` on the `Model` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Model" DROP CONSTRAINT "Model_brandId_fkey";

-- AlterTable
ALTER TABLE "Model" DROP COLUMN "brandId";
