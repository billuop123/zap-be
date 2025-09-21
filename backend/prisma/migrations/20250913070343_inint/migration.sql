/*
  Warnings:

  - Added the required column `metadata` to the `Action` table without a default value. This is not possible if the table is not empty.
  - Added the required column `metadata` to the `Trigger` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Action" ADD COLUMN     "metadata" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "public"."Trigger" ADD COLUMN     "metadata" JSONB NOT NULL;
