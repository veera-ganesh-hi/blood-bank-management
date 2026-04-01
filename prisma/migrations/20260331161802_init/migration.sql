/*
  Warnings:

  - You are about to drop the column `dateTime` on the `appointment` table. All the data in the column will be lost.
  - You are about to drop the column `hospitalId` on the `appointment` table. All the data in the column will be lost.
  - You are about to drop the column `unitsRequested` on the `bloodrequest` table. All the data in the column will be lost.
  - You are about to alter the column `status` on the `donation` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(4))`.
  - You are about to drop the `donar` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[licenseId]` on the table `Hospital` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `priority` to the `BloodRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `quantity` to the `BloodRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `address` to the `Hospital` table without a default value. This is not possible if the table is not empty.
  - Added the required column `city` to the `Hospital` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contactPerson` to the `Hospital` table without a default value. This is not possible if the table is not empty.
  - Added the required column `state` to the `Hospital` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `appointment` DROP FOREIGN KEY `Appointment_donorId_fkey`;

-- DropForeignKey
ALTER TABLE `appointment` DROP FOREIGN KEY `Appointment_hospitalId_fkey`;

-- DropForeignKey
ALTER TABLE `donar` DROP FOREIGN KEY `Donar_userId_fkey`;

-- DropForeignKey
ALTER TABLE `donation` DROP FOREIGN KEY `Donation_donorId_fkey`;

-- DropIndex
DROP INDEX `Appointment_donorId_fkey` ON `appointment`;

-- DropIndex
DROP INDEX `Appointment_hospitalId_fkey` ON `appointment`;

-- DropIndex
DROP INDEX `Donation_donorId_fkey` ON `donation`;

-- AlterTable
ALTER TABLE `appointment` DROP COLUMN `dateTime`,
    DROP COLUMN `hospitalId`,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `bloodrequest` DROP COLUMN `unitsRequested`,
    ADD COLUMN `priority` ENUM('NORMAL', 'URGENT') NOT NULL,
    ADD COLUMN `quantity` INTEGER NOT NULL,
    MODIFY `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `donation` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    MODIFY `date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    MODIFY `status` ENUM('PENDING', 'COMPLETED', 'REJECTED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `hospital` ADD COLUMN `address` VARCHAR(191) NOT NULL,
    ADD COLUMN `city` VARCHAR(191) NOT NULL,
    ADD COLUMN `contactPerson` VARCHAR(191) NOT NULL,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `state` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `donar`;

-- CreateTable
CREATE TABLE `Donor` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `bloodGroup` VARCHAR(191) NOT NULL,
    `address` VARCHAR(191) NULL,

    UNIQUE INDEX `Donor_userId_key`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Hospital_licenseId_key` ON `Hospital`(`licenseId`);

-- AddForeignKey
ALTER TABLE `Donor` ADD CONSTRAINT `Donor_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BloodRequest` ADD CONSTRAINT `BloodRequest_hospitalId_fkey` FOREIGN KEY (`hospitalId`) REFERENCES `Hospital`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Appointment` ADD CONSTRAINT `Appointment_donorId_fkey` FOREIGN KEY (`donorId`) REFERENCES `Donor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donation` ADD CONSTRAINT `Donation_donorId_fkey` FOREIGN KEY (`donorId`) REFERENCES `Donor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
