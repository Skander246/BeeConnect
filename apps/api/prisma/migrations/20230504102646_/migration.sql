-- CreateTable
CREATE TABLE "GovernorateZone" (
    "id" SERIAL NOT NULL,
    "governorateId" INTEGER NOT NULL,
    "zoneId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GovernorateZone_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "GovernorateZone" ADD CONSTRAINT "GovernorateZone_governorateId_fkey" FOREIGN KEY ("governorateId") REFERENCES "Governorate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GovernorateZone" ADD CONSTRAINT "GovernorateZone_zoneId_fkey" FOREIGN KEY ("zoneId") REFERENCES "Zone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
