/*
  Warnings:

  - You are about to drop the column `companyId` on the `Task` table. All the data in the column will be lost.
  - You are about to drop the column `courierId` on the `Task` table. All the data in the column will be lost.
  - Made the column `employmentId` on table `Task` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Task" DROP CONSTRAINT "Task_companyId_fkey";

-- DropForeignKey
ALTER TABLE "Task" DROP CONSTRAINT "Task_courierId_fkey";

-- DropForeignKey
ALTER TABLE "Task" DROP CONSTRAINT "Task_employmentId_fkey";

-- AlterTable
ALTER TABLE "Task" DROP COLUMN "companyId",
DROP COLUMN "courierId",
ALTER COLUMN "employmentId" SET NOT NULL;

-- CreateTable
CREATE TABLE "Misson" (
    "id" SERIAL NOT NULL,
    "description" VARCHAR NOT NULL,
    "companyId" INTEGER NOT NULL,
    "courierId" INTEGER NOT NULL,
    "type" "Task_Type" NOT NULL,
    "status" "Task_Status" NOT NULL DEFAULT 'PENDING',
    "date" TIMESTAMP(3),
    "quantity" INTEGER NOT NULL,
    "address" VARCHAR NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Misson_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_employmentId_fkey" FOREIGN KEY ("employmentId") REFERENCES "Employment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Misson" ADD CONSTRAINT "Misson_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Misson" ADD CONSTRAINT "Misson_courierId_fkey" FOREIGN KEY ("courierId") REFERENCES "Courier"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
