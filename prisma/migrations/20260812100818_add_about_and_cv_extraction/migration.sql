-- AlterTable
ALTER TABLE "cvs" ADD COLUMN     "extraction" JSONB,
ADD COLUMN     "extractionStatus" TEXT NOT NULL DEFAULT 'pending';

-- CreateTable
CREATE TABLE "abouts" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "title" TEXT,
    "bio" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "location" TEXT,
    "photoUrl" TEXT,
    "githubUrl" TEXT,
    "linkedinUrl" TEXT,
    "websiteUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "abouts_pkey" PRIMARY KEY ("id")
);
