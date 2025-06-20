import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { User } from "./entities/user.entity";
import { Personnel } from "./entities/personnel.entity";
import { AttendanceRecord } from "./entities/attendance.entity";
import { PendingApproval } from "./entities/pending-attendance.entity";
import { FaceEmbedding } from "./entities/face-data.entity";
import { ActivityLog } from "./entities/activity-log.entity";
import { Schedule } from "./entities/schedule.entity";
import { Station } from "../stations/station.entity";

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: "better-sqlite3",
        database: configService.get<string>("database.path"),
        entities: [
          Station,
          User,
          Personnel,
          AttendanceRecord,
          PendingApproval,
          FaceEmbedding,
          ActivityLog,
          Schedule,
        ],
        synchronize: true,
        logging: process.env.NODE_ENV === "development",
        prepareDatabase: (db: any) => {
          db.pragma("foreign_keys = ON");
          db.pragma("journal_mode = WAL");
        },
      }),
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
