/*
  Warnings:

  - You are about to drop the column `address` on the `Misson` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `Task` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Misson" DROP COLUMN "address",
ADD COLUMN     "addressId" INTEGER;

-- AlterTable
ALTER TABLE "Task" DROP COLUMN "address",
ADD COLUMN     "addressId" INTEGER;

-- CreateTable
CREATE TABLE "Address" (
    "id" SERIAL NOT NULL,
    "label" VARCHAR NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Address_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Misson" ADD CONSTRAINT "Misson_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE SET NULL ON UPDATE CASCADE;
