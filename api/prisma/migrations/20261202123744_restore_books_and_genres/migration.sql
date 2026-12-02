-- Restore the normalized genre catalog and book metadata removed by the
-- borrow and booking migration.
CREATE TABLE "Genre" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "Genre_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Genre_name_key" ON "Genre"("name");

ALTER TABLE "Book"
ADD COLUMN "totalCopies" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN "availableCopies" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN "published" INTEGER,
ADD COLUMN "genreId" INTEGER,
ADD COLUMN "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

INSERT INTO "Genre" ("name")
VALUES ('Uncategorized')
ON CONFLICT ("name") DO NOTHING;

UPDATE "Book"
SET "genreId" = (SELECT "id" FROM "Genre" WHERE "name" = 'Uncategorized')
WHERE "genreId" IS NULL;

ALTER TABLE "Book"
ALTER COLUMN "genreId" SET NOT NULL;

ALTER TABLE "Book"
ADD CONSTRAINT "Book_genreId_fkey"
FOREIGN KEY ("genreId") REFERENCES "Genre"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
