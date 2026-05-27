-- CreateTable
CREATE TABLE "AppSettings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "workspaceName" TEXT NOT NULL,
    "ownerName" TEXT NOT NULL,
    "defaultHourlyRate" INTEGER NOT NULL,
    "defaultCurrency" TEXT NOT NULL,
    "accentColor" TEXT NOT NULL,
    "dashboardDensity" TEXT NOT NULL,
    "showRevenue" BOOLEAN NOT NULL,
    "defaultProjectPrice" INTEGER NOT NULL,
    "defaultMonthlyMaintenanceFee" INTEGER NOT NULL,
    "defaultPackageName" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
