/*
  Warnings:

  - You are about to drop the column `createdAt` on the `appointment` table. All the data in the column will be lost.
  - The primary key for the `bloodstock` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `bloodstock` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `donation` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[appointmentId]` on the table `Donation` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `appointment` DROP FOREIGN KEY `Appointment_donorId_fkey`;

-- DropForeignKey
ALTER TABLE `donation` DROP FOREIGN KEY `Donation_donorId_fkey`;

-- DropIndex
DROP INDEX `Appointment_donorId_fkey` ON `appointment`;

-- DropIndex
DROP INDEX `Donation_donorId_fkey` ON `donation`;

-- AlterTable
ALTER TABLE `appointment` DROP COLUMN `createdAt`,
    MODIFY `status` ENUM('SCHEDULED', 'CANCELLED', 'COMPLETED') NOT NULL DEFAULT 'SCHEDULED';

-- AlterTable
ALTER TABLE `bloodrequest` ADD COLUMN `userId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `bloodstock` DROP PRIMARY KEY,
    DROP COLUMN `id`,
    ADD PRIMARY KEY (`bloodGroup`);

-- AlterTable
ALTER TABLE `donation` DROP COLUMN `createdAt`,
    ADD COLUMN `appointmentId` VARCHAR(191) NULL,
    ADD COLUMN `bloodGroup` VARCHAR(191) NULL,
    ADD COLUMN `units` INTEGER NULL;

-- AlterTable
ALTER TABLE `hospital` MODIFY `address` VARCHAR(191) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Donation_appointmentId_key` ON `Donation`(`appointmentId`);

-- AddForeignKey
ALTER TABLE `BloodRequest` ADD CONSTRAINT `BloodRequest_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Appointment` ADD CONSTRAINT `Appointment_donorId_fkey` FOREIGN KEY (`donorId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donation` ADD CONSTRAINT `Donation_donorId_fkey` FOREIGN KEY (`donorId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donation` ADD CONSTRAINT `Donation_appointmentId_fkey` FOREIGN KEY (`appointmentId`) REFERENCES `Appointment`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
