import "reflect-metadata";
import * as dotenv from "dotenv";
import { DataSource } from "typeorm";
import { Personnel, PersonnelSection } from "../database/entities/personnel.entity";
import { AttendanceRecord, AttendanceType, AttendanceStatus } from "../database/entities/attendance.entity";
import { ActivityLog } from "../database/entities/activity-log.entity";
import { Station } from "../stations/station.entity";
import { User } from "../database/entities/user.entity";

dotenv.config();

const dataSource = new DataSource({
  type: "better-sqlite3",
  database: process.env.DB_PATH ?? "./data/attendance.db",
  entities: [Personnel, AttendanceRecord, ActivityLog, Station, User],
  synchronize: true,
  logging: false,
});

// ─── BFP Ranks ───────────────────────────────────────────────────────────────
const RANKS = [
  "Fire Officer I",
  "Fire Officer II",
  "Fire Officer III",
  "Senior Fire Officer I",
  "Senior Fire Officer II",
  "Senior Fire Officer III",
  "Senior Fire Officer IV",
  "Fire Inspector I",
  "Fire Inspector II",
  "Senior Fire Inspector I",
  "Chief Fire Inspector",
  "Fire Superintendent",
];

// ─── Filipino Personnel Data ──────────────────────────────────────────────────
const PERSONNEL_DATA: Array<{
  firstName: string;
  lastName: string;
  rank: string;
  section: PersonnelSection;
  gender: string;
  address: string;
  contactNumber: string;
  stationKey: string; // CENTRAL | TALISAY | BACON | ABUYOG
}> = [
  // === SORSOGON CENTRAL ===
  { firstName: "Eduardo", lastName: "Santos", rank: "Fire Superintendent", section: PersonnelSection.ADMIN, gender: "Male", address: "Brgy. Polvorista, Sorsogon City", contactNumber: "09171234501", stationKey: "CENTRAL" },
  { firstName: "Marites", lastName: "Reyes", rank: "Chief Fire Inspector", section: PersonnelSection.ADMIN, gender: "Female", address: "Brgy. Tugos, Sorsogon City", contactNumber: "09181234502", stationKey: "CENTRAL" },
  { firstName: "Ramon", lastName: "dela Cruz", rank: "Senior Fire Inspector I", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Balogo, Sorsogon City", contactNumber: "09191234503", stationKey: "CENTRAL" },
  { firstName: "Jonalyn", lastName: "Aquino", rank: "Senior Fire Officer IV", section: PersonnelSection.OPERATION, gender: "Female", address: "Brgy. Cambulaga, Sorsogon City", contactNumber: "09201234504", stationKey: "CENTRAL" },
  { firstName: "Rolando", lastName: "Bautista", rank: "Senior Fire Officer III", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Macabog, Sorsogon City", contactNumber: "09211234505", stationKey: "CENTRAL" },
  { firstName: "Cristina", lastName: "Villanueva", rank: "Senior Fire Officer II", section: PersonnelSection.ADMIN, gender: "Female", address: "Brgy. Salog, Sorsogon City", contactNumber: "09221234506", stationKey: "CENTRAL" },
  { firstName: "Arnel", lastName: "Mendoza", rank: "Senior Fire Officer I", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Bibincahan, Sorsogon City", contactNumber: "09231234507", stationKey: "CENTRAL" },
  { firstName: "Miraflor", lastName: "Tolentino", rank: "Fire Officer III", section: PersonnelSection.OPERATION, gender: "Female", address: "Brgy. Almendras-Cogon, Sorsogon City", contactNumber: "09241234508", stationKey: "CENTRAL" },
  { firstName: "Gilbert", lastName: "Ocampo", rank: "Fire Officer II", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Pangpang, Sorsogon City", contactNumber: "09251234509", stationKey: "CENTRAL" },
  { firstName: "Natividad", lastName: "Flores", rank: "Fire Officer I", section: PersonnelSection.OPERATION, gender: "Female", address: "Brgy. Cabid-an, Sorsogon City", contactNumber: "09261234510", stationKey: "CENTRAL" },

  // === TALISAY ===
  { firstName: "Nestor", lastName: "Garcia", rank: "Chief Fire Inspector", section: PersonnelSection.ADMIN, gender: "Male", address: "Brgy. Talisay, Sorsogon City", contactNumber: "09271234511", stationKey: "TALISAY" },
  { firstName: "Teresita", lastName: "Ramos", rank: "Fire Inspector II", section: PersonnelSection.ADMIN, gender: "Female", address: "Brgy. Talisay, Sorsogon City", contactNumber: "09281234512", stationKey: "TALISAY" },
  { firstName: "Dennis", lastName: "Magno", rank: "Senior Fire Officer III", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Talisay, Sorsogon City", contactNumber: "09291234513", stationKey: "TALISAY" },
  { firstName: "Lourdes", lastName: "Domingo", rank: "Senior Fire Officer I", section: PersonnelSection.OPERATION, gender: "Female", address: "Brgy. Talisay, Sorsogon City", contactNumber: "09301234514", stationKey: "TALISAY" },
  { firstName: "Roel", lastName: "Pascual", rank: "Fire Officer III", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Talisay, Sorsogon City", contactNumber: "09311234515", stationKey: "TALISAY" },
  { firstName: "Maricel", lastName: "Soriano", rank: "Fire Officer II", section: PersonnelSection.OPERATION, gender: "Female", address: "Brgy. Talisay, Sorsogon City", contactNumber: "09321234516", stationKey: "TALISAY" },
  { firstName: "Danilo", lastName: "Espiritu", rank: "Fire Officer I", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Talisay, Sorsogon City", contactNumber: "09331234517", stationKey: "TALISAY" },

  // === BACON ===
  { firstName: "Fernando", lastName: "Torres", rank: "Fire Inspector I", section: PersonnelSection.ADMIN, gender: "Male", address: "Brgy. Bacon, Sorsogon City", contactNumber: "09341234518", stationKey: "BACON" },
  { firstName: "Remedios", lastName: "Legaspi", rank: "Senior Fire Officer II", section: PersonnelSection.ADMIN, gender: "Female", address: "Brgy. Bacon, Sorsogon City", contactNumber: "09351234519", stationKey: "BACON" },
  { firstName: "Rodrigo", lastName: "Guevara", rank: "Senior Fire Officer II", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Bacon, Sorsogon City", contactNumber: "09361234520", stationKey: "BACON" },
  { firstName: "Ana", lastName: "Gonzales", rank: "Senior Fire Officer I", section: PersonnelSection.OPERATION, gender: "Female", address: "Brgy. Bacon, Sorsogon City", contactNumber: "09371234521", stationKey: "BACON" },
  { firstName: "Marcelino", lastName: "Dizon", rank: "Fire Officer III", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Bacon, Sorsogon City", contactNumber: "09381234522", stationKey: "BACON" },
  { firstName: "Elsa", lastName: "Castro", rank: "Fire Officer I", section: PersonnelSection.OPERATION, gender: "Female", address: "Brgy. Bacon, Sorsogon City", contactNumber: "09391234523", stationKey: "BACON" },

  // === ABUYOG ===
  { firstName: "Reynaldo", lastName: "Delos Reyes", rank: "Fire Inspector I", section: PersonnelSection.ADMIN, gender: "Male", address: "Brgy. Abuyog, Sorsogon City", contactNumber: "09401234524", stationKey: "ABUYOG" },
  { firstName: "Cecilia", lastName: "Alvarado", rank: "Senior Fire Officer I", section: PersonnelSection.ADMIN, gender: "Female", address: "Brgy. Abuyog, Sorsogon City", contactNumber: "09411234525", stationKey: "ABUYOG" },
  { firstName: "Ernesto", lastName: "Aguilar", rank: "Senior Fire Officer I", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Abuyog, Sorsogon City", contactNumber: "09421234526", stationKey: "ABUYOG" },
  { firstName: "Janine", lastName: "Macaraeg", rank: "Fire Officer II", section: PersonnelSection.OPERATION, gender: "Female", address: "Brgy. Abuyog, Sorsogon City", contactNumber: "09431234527", stationKey: "ABUYOG" },
  { firstName: "Benjamin", lastName: "Alcantara", rank: "Fire Officer I", section: PersonnelSection.OPERATION, gender: "Male", address: "Brgy. Abuyog, Sorsogon City", contactNumber: "09441234528", stationKey: "ABUYOG" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function randBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60_000);
}

function isWeekend(date: Date): boolean {
  const d = date.getDay();
  return d === 0 || d === 6;
}

// Generate dates from March 1 of current year to today
function getWorkdays(): Date[] {
  const days: Date[] = [];
  const today = new Date();
  const start = new Date(today.getFullYear(), 2, 1); // March 1
  for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
    if (!isWeekend(d)) days.push(new Date(d));
  }
  return days;
}

const ACTIVITY_LOG_SAMPLES = [
  { title: "Logged in", description: "User logged into the system" },
  { title: "Added personnel", description: "New personnel record was added" },
  { title: "Updated personnel", description: "Personnel record was updated" },
  { title: "Approved attendance", description: "Pending attendance record was approved" },
  { title: "Generated report", description: "Monthly attendance report was generated" },
  { title: "Manual time-in recorded", description: "Admin manually recorded a time-in" },
  { title: "Manual time-out recorded", description: "Admin manually recorded a time-out" },
  { title: "Rejected attendance", description: "Pending attendance record was rejected" },
];

// ─── Main ─────────────────────────────────────────────────────────────────────
async function run() {
  console.log("Connecting to SQLite database...");
  await dataSource.initialize();

  const stationRepo = dataSource.getRepository(Station);
  const personnelRepo = dataSource.getRepository(Personnel);
  const attendanceRepo = dataSource.getRepository(AttendanceRecord);
  const activityRepo = dataSource.getRepository(ActivityLog);
  const userRepo = dataSource.getRepository(User);

  // Build station map
  const stations = await stationRepo.find();
  const stationMap = new Map<string, number>();
  for (const s of stations) {
    stationMap.set(s.location, s.id);
  }
  console.log(`Found stations: ${stations.map(s => s.name).join(", ")}`);

  // Get admin user for activity logs
  const adminUser = await userRepo.findOne({ where: { username: "admin" } });
  if (!adminUser) throw new Error("Run pnpm seed first to create admin user");

  // ─── Clear existing mock data ───────────────────────────────────────────────
  console.log("Clearing existing personnel & attendance data...");
  const qr = dataSource.createQueryRunner();
  await qr.connect();
  await qr.query("PRAGMA foreign_keys = OFF");
  await qr.query("DELETE FROM attendance_record");
  await qr.query("DELETE FROM activity_log");
  await qr.query("DELETE FROM face_embeddings");
  await qr.query("DELETE FROM pending_approval");
  await qr.query("DELETE FROM schedule");
  await qr.query("DELETE FROM personnel");
  await qr.query("PRAGMA foreign_keys = ON");
  await qr.release();

  // ─── Insert Personnel ───────────────────────────────────────────────────────
  console.log(`Inserting ${PERSONNEL_DATA.length} personnel...`);
  const insertedPersonnel: Personnel[] = [];

  for (const p of PERSONNEL_DATA) {
    const stationId = stationMap.get(p.stationKey);
    if (!stationId) {
      console.warn(`Station not found: ${p.stationKey}`);
      continue;
    }
    const record = personnelRepo.create({
      firstName: p.firstName,
      lastName: p.lastName,
      rank: p.rank,
      section: p.section,
      gender: p.gender,
      address: p.address,
      contactNumber: p.contactNumber,
      stationId,
      isActive: true,
      dateCreated: new Date(),
    });
    const saved = await personnelRepo.save(record);
    insertedPersonnel.push(saved);
    console.log(`  ✓ ${p.rank} ${p.firstName} ${p.lastName} → ${p.stationKey}`);
  }

  // ─── Insert Attendance Records (raw SQL to override CreateDateColumn) ─────
  console.log("\nGenerating attendance records...");
  const workdays = getWorkdays();
  let totalRecords = 0;

  const db = (dataSource.driver as any).databaseConnection;

  const insertAttendance = db.prepare(
    `INSERT INTO attendance_record (personnel_id, type, status, confidence, image_path, is_manual, created_by, created_at, modified_by, modified_at)
     VALUES (?, ?, ?, ?, NULL, 0, NULL, ?, NULL, NULL)`
  );

  for (const personnel of insertedPersonnel) {
    for (const day of workdays) {
      // 5% chance of absent
      if (Math.random() < 0.05) continue;

      // Time-in: 7:30 AM – 8:45 AM
      const timeIn = new Date(day);
      timeIn.setHours(7, randBetween(30, 80), randBetween(0, 59), 0);

      insertAttendance.run(
        personnel.id,
        AttendanceType.TimeIn,
        AttendanceStatus.Confirmed,
        parseFloat((0.82 + Math.random() * 0.17).toFixed(3)),
        timeIn.toISOString().replace("T", " ").substring(0, 19),
      );
      totalRecords++;

      // 8% chance of no time-out
      if (Math.random() < 0.08) continue;

      // Time-out: 4:45 PM – 6:00 PM
      const timeOut = new Date(day);
      timeOut.setHours(16, randBetween(45, 120), randBetween(0, 59), 0);

      insertAttendance.run(
        personnel.id,
        AttendanceType.TimeOut,
        AttendanceStatus.Confirmed,
        parseFloat((0.80 + Math.random() * 0.19).toFixed(3)),
        timeOut.toISOString().replace("T", " ").substring(0, 19),
      );
      totalRecords++;
    }
  }

  console.log(`  ✓ ${totalRecords} attendance records created`);

  // ─── Insert Activity Logs ───────────────────────────────────────────────────
  console.log("\nGenerating activity logs...");
  const activityLogs: Partial<ActivityLog>[] = [];
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d;
  });

  for (const day of last30Days) {
    const count = randBetween(1, 4);
    for (let i = 0; i < count; i++) {
      const sample = ACTIVITY_LOG_SAMPLES[randBetween(0, ACTIVITY_LOG_SAMPLES.length - 1)];
      const ts = new Date(day);
      ts.setHours(randBetween(7, 17), randBetween(0, 59), 0, 0);
      activityLogs.push({
        userId: adminUser.id,
        title: sample.title,
        description: sample.description,
        timestamp: ts,
      });
    }
  }

  await activityRepo.save(activityRepo.create(activityLogs as any));
  console.log(`  ✓ ${activityLogs.length} activity log entries created`);

  await dataSource.destroy();

  console.log("\n════════════════════════════════════════");
  console.log(`✅ Mock data seeded successfully!`);
  console.log(`   Personnel : ${insertedPersonnel.length}`);
  console.log(`   Attendance: ${totalRecords}`);
  console.log(`   Logs      : ${activityLogs.length}`);
  console.log("════════════════════════════════════════");
}

run().catch((err) => {
  console.error("Mock seed failed:", err);
  process.exit(1);
});
