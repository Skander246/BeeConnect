import {
  GraphQLBoolean,
  GraphQLEnumType,
  GraphQLFloat,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { CompanyType } from '@modules/company/company.type';
import { CourierType } from '@modules/courier/courier.type';
import { Employment } from '@prisma/client';
import { TaskType } from '@modules/task/task.type';

export const EmployementType: GraphQLObjectType<Employment> =
  new GraphQLObjectType({
    name: 'employment',
    fields: () => ({
      id: { type: GraphQLID },
      startDate: { type: GraphQLFloat },
      endDate: { type: GraphQLFloat },
      approved: { type: GraphQLBoolean },
      status: { type: EmploymentStatusEnum },
      courierId: { type: GraphQLID },
      courier: { type: CourierType },
      companyId: { type: GraphQLID },
      company: { type: CompanyType },
      tasks: { type: new GraphQLList(TaskType) },
    }),
  });
export const EmploymentStatusEnum = new GraphQLEnumType({
  name: 'EmploymentStatusEnum',
  values: {
    PENDING: { value: 'PENDING' },
    ONGOING: { value: 'ONGOING' },
    COMPLETED: { value: 'COMPLETED' },
    REFUSED: { value: 'REFUSED' },
  },
});
