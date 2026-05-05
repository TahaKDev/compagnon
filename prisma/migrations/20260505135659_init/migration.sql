-- CreateTable
CREATE TABLE "Itineraire" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "titre" TEXT NOT NULL,
    "client" TEXT NOT NULL,
    "dateDepart" DATETIME NOT NULL,
    "dateRetour" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Etape" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ville" TEXT NOT NULL,
    "pays" TEXT NOT NULL,
    "dateArrivee" DATETIME NOT NULL,
    "dateDepart" DATETIME NOT NULL,
    "hebergement" TEXT,
    "activites" TEXT,
    "itineraireId" TEXT NOT NULL,
    CONSTRAINT "Etape_itineraireId_fkey" FOREIGN KEY ("itineraireId") REFERENCES "Itineraire" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
