/*
  Warnings:

  - You are about to drop the column `type` on the `Misson` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `Task` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Misson" DROP COLUMN "type";

-- AlterTable
ALTER TABLE "Task" DROP COLUMN "type";

-- DropEnum
DROP TYPE "Task_Type";
