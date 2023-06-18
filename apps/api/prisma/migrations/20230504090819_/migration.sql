-- CreateTable
CREATE TABLE "modelBrand" (
    "id" SERIAL NOT NULL,
    "brandId" INTEGER NOT NULL,
    "modelId" INTEGER NOT NULL,

    CONSTRAINT "modelBrand_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "modelBrand" ADD CONSTRAINT "modelBrand_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "modelBrand" ADD CONSTRAINT "modelBrand_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
