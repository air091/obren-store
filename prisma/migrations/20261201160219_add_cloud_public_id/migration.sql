/*
  Warnings:

  - You are about to drop the column `allText` on the `ProductImage` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ProductImage" DROP COLUMN "allText",
ADD COLUMN     "altText" TEXT;
