/*
  Warnings:

  - The `status` column on the `Mission` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to alter the column `image` on the `Vehicle` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - Made the column `image` on table `Vehicle` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "MISSION_STATUS" AS ENUM ('COMPLETED', 'ONGOING', 'PENDING', 'REFUSED');

-- AlterTable
ALTER TABLE "Mission" ADD COLUMN     "accepted" BOOLEAN NOT NULL DEFAULT true,
DROP COLUMN "status",
ADD COLUMN     "status" "MISSION_STATUS" NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "Vehicle" ALTER COLUMN "image" SET NOT NULL,
ALTER COLUMN "image" SET DATA TYPE VARCHAR(255);
