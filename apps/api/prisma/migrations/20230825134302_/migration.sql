-- DropForeignKey
ALTER TABLE "Task" DROP CONSTRAINT "Task_employmentId_fkey";

-- AlterTable
ALTER TABLE "Task" ALTER COLUMN "employmentId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_employmentId_fkey" FOREIGN KEY ("employmentId") REFERENCES "Employment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
