/*
  Warnings:

  - You are about to drop the column `addressId` on the `Misson` table. All the data in the column will be lost.
  - You are about to drop the column `addressId` on the `Task` table. All the data in the column will be lost.
  - You are about to drop the `Address` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Misson" DROP CONSTRAINT "Misson_addressId_fkey";

-- DropForeignKey
ALTER TABLE "Task" DROP CONSTRAINT "Task_addressId_fkey";

-- AlterTable
ALTER TABLE "Misson" DROP COLUMN "addressId",
ADD COLUMN     "address" VARCHAR;

-- AlterTable
ALTER TABLE "Task" DROP COLUMN "addressId",
ADD COLUMN     "address" VARCHAR;

-- DropTable
DROP TABLE "Address";
