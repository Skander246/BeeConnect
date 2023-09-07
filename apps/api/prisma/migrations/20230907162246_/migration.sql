-- AlterTable
ALTER TABLE "Rating" ADD COLUMN     "comment" TEXT,
ADD COLUMN     "value" INTEGER NOT NULL DEFAULT 0;
