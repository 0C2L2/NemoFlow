-- CreateEnum
CREATE TYPE "Plan" AS ENUM ('FREE', 'LITE', 'PRO', 'ENTERPRISE');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "plan" "Plan" NOT NULL DEFAULT 'FREE';
