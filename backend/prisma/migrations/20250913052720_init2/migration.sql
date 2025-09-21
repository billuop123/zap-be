/*
  Warnings:

  - Added the required column `sortingOrder` to the `Action` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Action" ADD COLUMN     "sortingOrder" INTEGER NOT NULL;
