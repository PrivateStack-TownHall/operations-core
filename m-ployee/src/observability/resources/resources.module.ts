import { Module } from '@nestjs/common';

import { PublicEmployeeProfilesModule } from './employee-profiles/public-employee-profiles.module';
import { PublicDependentsModule } from './dependents/public-dependents.module';
import { PublicDepartmentsModule } from './departments/public-departments.module';
import { PublicJobsModule } from './jobs/public-jobs.module';
import { PublicAuditLogsModule } from './audit-logs/public-audit-logs.module';

@Module({
  imports: [
    PublicEmployeeProfilesModule,
    PublicDependentsModule,
    PublicDepartmentsModule,
    PublicJobsModule,
    PublicAuditLogsModule,
  ],
})
export class ResourcesModule {}
