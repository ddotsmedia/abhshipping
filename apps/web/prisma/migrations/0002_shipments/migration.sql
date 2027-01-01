-- CreateEnum
CREATE TYPE "ShipmentMode" AS ENUM ('ROAD', 'SEA', 'AIR', 'RAIL');

-- CreateTable
CREATE TABLE "Shipment" (
    "id" TEXT NOT NULL,
    "reference" TEXT NOT NULL,
    "mode" "ShipmentMode" NOT NULL,
    "region" TEXT NOT NULL,
    "origin" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "cost" DOUBLE PRECISION NOT NULL,
    "shippedAt" TIMESTAMP(3) NOT NULL,
    "promisedAt" TIMESTAMP(3) NOT NULL,
    "deliveredAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Shipment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Shipment_reference_key" ON "Shipment"("reference");
CREATE INDEX "Shipment_shippedAt_idx" ON "Shipment"("shippedAt");
CREATE INDEX "Shipment_mode_idx" ON "Shipment"("mode");
CREATE INDEX "Shipment_region_idx" ON "Shipment"("region");
