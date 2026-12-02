import { PrismaClient } from "@prisma/client";
const p = new PrismaClient();
p.$queryRawUnsafe(
  "SELECT column_name, data_type FROM information_schema.columns WHERE table_name='Booking' ORDER BY ordinal_position"
).then((rows) => {
  console.table(rows);
  return p.$disconnect();
});
