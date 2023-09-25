/*
  Warnings:

  - Added the required column `icon` to the `ReportCategory` table without a default value. This is not possible if the table is not empty.
  - Added the required column `icon` to the `ReportType` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ReportCategory" ADD COLUMN     "icon" VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE "ReportType" ADD COLUMN     "icon" VARCHAR(255) NOT NULL;
