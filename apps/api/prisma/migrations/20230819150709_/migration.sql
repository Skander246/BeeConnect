-- CreateEnum
CREATE TYPE "Employment_Status" AS ENUM ('COMPLETED', 'ONGOING', 'PENDING');

-- AlterTable
ALTER TABLE "Employment" ADD COLUMN     "status" "Employment_Status" NOT NULL DEFAULT 'PENDING';
