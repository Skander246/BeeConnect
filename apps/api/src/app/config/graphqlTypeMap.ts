import { GraphQLObjectType } from "graphql";

import { PrismaModels } from "@libs/db/types";
import { TokenType } from "@modules/token/token.type";
import { UserType } from "@modules/user/user.type";

const typeMap = {
  user: [UserType],
  token: [TokenType],
} as Partial<Record<PrismaModels, GraphQLObjectType[]>>;

export default typeMap as Record<string, GraphQLObjectType[]>;
