import { CompanyType } from '@modules/company/company.type';
import { CourierType } from '@modules/courier/courier.type';
import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

export const ReportType: any = new GraphQLObjectType({
  name: 'reportCategory',
  fields: () => ({
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    company: { type: CompanyType },
    companyId: { type: GraphQLID },
    courier: { type: CourierType },
    courierId: { type: GraphQLID },
    reportCategory: { type: GraphQLID },
    content: { type: GraphQLString },
  }),
});
