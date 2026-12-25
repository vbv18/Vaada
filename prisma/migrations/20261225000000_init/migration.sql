-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "CaseMode" AS ENUM ('recording', 'recollection');

-- CreateEnum
CREATE TYPE "StepStatus" AS ENUM ('waiting', 'working', 'done', 'failed');

-- CreateEnum
CREATE TYPE "PromiseCategory" AS ENUM ('returns', 'lock_in', 'premium_term', 'surrender', 'cover', 'tax', 'other');

-- CreateEnum
CREATE TYPE "PromiseResult" AS ENUM ('matches', 'doesnt_match', 'ask_in_writing');

-- CreateTable
CREATE TABLE "cases" (
    "id" TEXT NOT NULL,
    "owner_uid" TEXT NOT NULL,
    "mode" "CaseMode" NOT NULL,
    "received_on" DATE,
    "expires_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "cases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "steps" (
    "case_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" "StepStatus" NOT NULL DEFAULT 'waiting',
    "sarvam_job_id" TEXT,
    "error" TEXT,

    CONSTRAINT "steps_pkey" PRIMARY KEY ("case_id","name")
);

-- CreateTable
CREATE TABLE "utterances" (
    "case_id" TEXT NOT NULL,
    "id" TEXT NOT NULL,
    "speaker" TEXT,
    "start_s" REAL,
    "end_s" REAL,
    "text" TEXT NOT NULL,

    CONSTRAINT "utterances_pkey" PRIMARY KEY ("case_id","id")
);

-- CreateTable
CREATE TABLE "blocks" (
    "case_id" TEXT NOT NULL,
    "id" TEXT NOT NULL,
    "page" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "bbox_norm" REAL[],

    CONSTRAINT "blocks_pkey" PRIMARY KEY ("case_id","id")
);

-- CreateTable
CREATE TABLE "promises" (
    "case_id" TEXT NOT NULL,
    "id" TEXT NOT NULL,
    "claim_en" TEXT NOT NULL,
    "category" "PromiseCategory" NOT NULL,
    "is_specific" BOOLEAN NOT NULL,
    "utterance_ids" TEXT[],
    "result" "PromiseResult",
    "result_block_id" TEXT,
    "result_reason" TEXT,

    CONSTRAINT "promises_pkey" PRIMARY KEY ("case_id","id")
);

-- CreateTable
CREATE TABLE "clause_scores" (
    "case_id" TEXT NOT NULL,
    "promise_id" TEXT NOT NULL,
    "block_id" TEXT NOT NULL,
    "supports" REAL NOT NULL,
    "contradicts" REAL NOT NULL,
    "unrelated" REAL NOT NULL,

    CONSTRAINT "clause_scores_pkey" PRIMARY KEY ("case_id","promise_id","block_id")
);

-- CreateIndex
CREATE INDEX "cases_owner_uid_idx" ON "cases"("owner_uid");

-- CreateIndex
CREATE INDEX "cases_expires_at_idx" ON "cases"("expires_at");

-- AddForeignKey
ALTER TABLE "steps" ADD CONSTRAINT "steps_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "cases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "utterances" ADD CONSTRAINT "utterances_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "cases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "blocks" ADD CONSTRAINT "blocks_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "cases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "promises" ADD CONSTRAINT "promises_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "cases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clause_scores" ADD CONSTRAINT "clause_scores_case_id_promise_id_fkey" FOREIGN KEY ("case_id", "promise_id") REFERENCES "promises"("case_id", "id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clause_scores" ADD CONSTRAINT "clause_scores_case_id_block_id_fkey" FOREIGN KEY ("case_id", "block_id") REFERENCES "blocks"("case_id", "id") ON DELETE CASCADE ON UPDATE CASCADE;
