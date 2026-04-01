/*
  Warnings:

  - The primary key for the `bloodstock` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `availableUnits` on the `bloodstock` table. All the data in the column will be lost.
  - The required column `id` was added to the `BloodStock` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `quantity` to the `BloodStock` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `BloodStock` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `bloodstock` DROP PRIMARY KEY,
    DROP COLUMN `availableUnits`,
    ADD COLUMN `id` VARCHAR(191) NOT NULL,
    ADD COLUMN `quantity` INTEGER NOT NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    ADD PRIMARY KEY (`id`);
