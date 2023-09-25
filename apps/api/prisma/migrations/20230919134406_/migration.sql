/*
  Warnings:

  - You are about to drop the column `reportCategoryId` on the `Report` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `ReportCategory` table. All the data in the column will be lost.
  - Added the required column `reportTypeId` to the `Report` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `ReportCategory` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "REPORT_STATUS" AS ENUM ('PENDING', 'RESOLVED', 'ARCHIVED');

-- DropForeignKey
ALTER TABLE "Report" DROP CONSTRAINT "Report_companyId_fkey";

-- DropForeignKey
ALTER TABLE "Report" DROP CONSTRAINT "Report_reportCategoryId_fkey";

-- AlterTable
ALTER TABLE "Report" DROP COLUMN "reportCategoryId",
ADD COLUMN     "reportTypeId" INTEGER NOT NULL,
ALTER COLUMN "companyId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "ReportCategory" DROP COLUMN "name",
ADD COLUMN     "title" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "ReportType" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReportType_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_reportTypeId_fkey" FOREIGN KEY ("reportTypeId") REFERENCES "ReportType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReportType" ADD CONSTRAINT "ReportType_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "ReportCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
