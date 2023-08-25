/*
  Warnings:

  - You are about to drop the column `operationId` on the `Employment` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Employment_operationId_key";

-- AlterTable
ALTER TABLE "Employment" DROP COLUMN "operationId";
