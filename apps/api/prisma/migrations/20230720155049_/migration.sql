/*
  Warnings:

  - Made the column `localityId` on table `Agency` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Agency" DROP CONSTRAINT "Agency_localityId_fkey";

-- AlterTable
ALTER TABLE "Agency" ALTER COLUMN "localityId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Agency" ADD CONSTRAINT "Agency_localityId_fkey" FOREIGN KEY ("localityId") REFERENCES "Locality"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
