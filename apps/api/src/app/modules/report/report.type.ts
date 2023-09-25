import { CompanyType } from '@modules/company/company.type';
import { CourierType } from '@modules/courier/courier.type';
import { ReportTypeType } from '@modules/reportType/reportType.type';

import {
  GraphQLEnumType,
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

export const ReportType: any = new GraphQLObjectType({
  name: 'report',
  fields: () => ({
    id: { type: GraphQLID },
    company: { type: CompanyType },
    companyId: { type: GraphQLID },
    courier: { type: CourierType },
    status: { type: ReportStatusEnum },
    courierId: { type: GraphQLID },
    reportType: { type: ReportTypeType },
    reportTypeId: { type: GraphQLID },
    content: { type: GraphQLString },
  }),
});

export const ReportStatusEnum = new GraphQLEnumType({
  name: 'REPORT_STATUS',
  values: {
    PENDING: { value: 'PENDING' },
    RESOLVED: { value: 'RESOLVED' },
    ARCHIVED: { value: 'ARCHIVED' },
  },
});
