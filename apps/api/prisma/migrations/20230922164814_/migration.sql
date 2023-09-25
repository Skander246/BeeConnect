/*
  Warnings:

  - You are about to drop the `Misson` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Misson" DROP CONSTRAINT "Misson_companyId_fkey";

-- DropForeignKey
ALTER TABLE "Misson" DROP CONSTRAINT "Misson_courierId_fkey";

-- DropTable
DROP TABLE "Misson";

-- CreateTable
CREATE TABLE "Mission" (
    "id" SERIAL NOT NULL,
    "description" VARCHAR NOT NULL,
    "companyId" INTEGER NOT NULL,
    "courierId" INTEGER NOT NULL,
    "status" "Task_Status" NOT NULL DEFAULT 'PENDING',
    "date" TIMESTAMP(3),
    "quantity" INTEGER NOT NULL,
    "address" VARCHAR,
    "longitude" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "latitude" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Mission_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Mission" ADD CONSTRAINT "Mission_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mission" ADD CONSTRAINT "Mission_courierId_fkey" FOREIGN KEY ("courierId") REFERENCES "Courier"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
