import {
  GraphQLBoolean,
  GraphQLEnumType,
  GraphQLInt,
  GraphQLID,
  GraphQLObjectType,
  GraphQLString,
  GraphQLFloat,
} from 'graphql/type';

import { Mission, Task } from '@prisma/client';
import { CourierType } from '@modules/courier/courier.type';
import { EmployementType } from '@modules/employement/employement.type';
import { CompanyType } from '@modules/company/company.type';

export const MissionType: GraphQLObjectType<Mission> = new GraphQLObjectType({
  name: 'mission',
  fields: () => ({
    id: { type: GraphQLID },
    courierId: { type: GraphQLID },
    courier: { type: CourierType },
    companyId: { type: GraphQLID },
    company: { type: CompanyType },
    date: { type: GraphQLFloat },
    description: { type: GraphQLString },
    latitude: { type: GraphQLFloat },
    longitude: { type: GraphQLFloat },

    quantity: { type: GraphQLInt },
    status: { type: TaskStatusEnum },
    address: { type: GraphQLString },
    accepted: { type: GraphQLBoolean },
  }),
});

export const TaskStatusEnum = new GraphQLEnumType({
  name: 'TaskStatusEnum',
  values: {
    PENDING: { value: 'PENDING' },
    ONGOING: { value: 'ONGOING' },
    COMPLETED: { value: 'COMPLETED' },
    REFUSED: { value: 'REFUSED' },
  },
});
