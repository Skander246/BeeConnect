/*
  Warnings:

  - The values [ENDED] on the enum `Employment_Status` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Employment_Status_new" AS ENUM ('COMPLETED', 'ONGOING', 'PENDING', 'REFUSED');
ALTER TABLE "Employment" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Employment" ALTER COLUMN "status" TYPE "Employment_Status_new" USING ("status"::text::"Employment_Status_new");
ALTER TYPE "Employment_Status" RENAME TO "Employment_Status_old";
ALTER TYPE "Employment_Status_new" RENAME TO "Employment_Status";
DROP TYPE "Employment_Status_old";
ALTER TABLE "Employment" ALTER COLUMN "status" SET DEFAULT 'PENDING';
COMMIT;
