import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { PrismaModule } from './prisma/prisma.module';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { ActivitiesModule } from './observability/activities/activities.module';
import { MonitoringModule } from './observability/monitoring/monitoring.module';
import { HealthModule } from './observability/health/health.module';
import { StatsModule } from './observability/stats/stats.module';
import { ResourcesModule } from './observability/resources/resources.module';

import { RegionsModule } from './regions/regions.module';
import { CountriesModule } from './countries/countries.module';
import { LocationsModule } from './locations/locations.module';
import { DepartmentsModule } from './departments/departments.module';
import { JobsModule } from './jobs/jobs.module';
import { EmployeeProfilesModule } from './employee-profiles/employee-profiles.module';
import { DependentsModule } from './dependents/dependents.module';

@Module({
  imports: [
    PrismaModule,

    UsersModule,
    AuthModule,

    RegionsModule,
    CountriesModule,
    LocationsModule,
    DepartmentsModule,
    JobsModule,
    EmployeeProfilesModule,
    DependentsModule,

    AuditLogsModule,
    HealthModule,
    StatsModule,
    ActivitiesModule,
    MonitoringModule,
    ResourcesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
