-- AlterTable
ALTER TABLE "Animal" ADD COLUMN     "userId" TEXT NOT NULL DEFAULT NULLIF(current_setting('app.current_user_id', true), '');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "Animal" ADD CONSTRAINT "Animal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Animal" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Animal" FORCE ROW LEVEL SECURITY;

CREATE POLICY "rls_animal_all" ON "Animal"
    FOR ALL
    USING ("userId" = NULLIF(current_setting('app.current_setting_id', true), ''))
    WITH CHECK ("userId" = NULLIF(current_setting('app.current_user_id', true), ''));

