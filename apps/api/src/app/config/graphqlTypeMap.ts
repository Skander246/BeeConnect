import { GraphQLObjectType } from 'graphql';

import { PrismaModels } from '@libs/db/types';
import { CompanyType } from '@modules/company/company.type';
import { CourierType } from '@modules/courier/courier.type';
import { EmployementType } from '@modules/employement/employement.type';
import { TokenType } from '@modules/token/token.type';
import { UserType } from '@modules/user/user.type';
import { TaskType } from '@modules/task/task.type';
import { GovernorateType } from '@modules/governorate/governorate.type';
import { CityType } from '@modules/city/city.type';
import { LocalityType } from '@modules/locality/locality.type';
import { AgencyType } from '@modules/agency/agency.type';
import { ModelType } from '@modules/model/model.type';
import { BrandType } from '@modules/brand/brand.type';
import { VehicleType } from '@modules/vehicle/vehicle.type';
import { RatingType } from '@modules/rating/rating.type';
import { ReportType } from '@modules/report/report.type';
import { ReportCategoryType } from '@modules/reportCategory/reportCategory.type';
import { NotificationType } from '@modules/notification/notification.type';
import { ReportTypeType } from '@modules/reportType/reportType.type';
import { MissionType } from '@modules/mission/mission.type';

const typeMap = {
  user: [UserType],
  token: [TokenType],
  mission: [MissionType],
  company: [CompanyType],
  courier: [CourierType],
  task: [TaskType],
  governorate: [GovernorateType],
  model: [ModelType],
  notification: [NotificationType],
  brand: [BrandType],
  reportType: [ReportTypeType],
  city: [CityType],
  report: [ReportType],
  reportCategory: [ReportCategoryType],
  rating: [RatingType],
  vehicle: [VehicleType],
  agency: [AgencyType],
  locality: [LocalityType],
  employment: [EmployementType],
} as Partial<Record<PrismaModels, GraphQLObjectType[]>>;

export default typeMap as Record<string, GraphQLObjectType[]>;
