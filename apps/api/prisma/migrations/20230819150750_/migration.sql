-- CreateEnum
CREATE TYPE "Task_Status" AS ENUM ('COMPLETED', 'ONGOING', 'PENDING');

-- AlterTable
ALTER TABLE "Task" ADD COLUMN     "status" "Task_Status" NOT NULL DEFAULT 'PENDING';
