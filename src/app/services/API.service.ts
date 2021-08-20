/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.
import { Injectable } from "@angular/core";
import API, { graphqlOperation, GraphQLResult } from "@aws-amplify/api-graphql";
import { Observable } from "zen-observable-ts";

export interface SubscriptionResponse<T> {
  value: GraphQLResult<T>;
}

export type CreateSinalInput = {
  id?: string | null;
  name: string;
  videos: string;
  avatar: string;
};

export type ModelSinalConditionInput = {
  name?: ModelStringInput | null;
  videos?: ModelStringInput | null;
  avatar?: ModelStringInput | null;
  and?: Array<ModelSinalConditionInput | null> | null;
  or?: Array<ModelSinalConditionInput | null> | null;
  not?: ModelSinalConditionInput | null;
};

export type ModelStringInput = {
  ne?: string | null;
  eq?: string | null;
  le?: string | null;
  lt?: string | null;
  ge?: string | null;
  gt?: string | null;
  contains?: string | null;
  notContains?: string | null;
  between?: Array<string | null> | null;
  beginsWith?: string | null;
  attributeExists?: boolean | null;
  attributeType?: ModelAttributeTypes | null;
  size?: ModelSizeInput | null;
};

export enum ModelAttributeTypes {
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
  _null = "_null"
}

export type ModelSizeInput = {
  ne?: number | null;
  eq?: number | null;
  le?: number | null;
  lt?: number | null;
  ge?: number | null;
  gt?: number | null;
  between?: Array<number | null> | null;
};

export type Sinal = {
  __typename: "Sinal";
  id: string;
  name: string;
  videos: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

export type UpdateSinalInput = {
  id: string;
  name?: string | null;
  videos?: string | null;
  avatar?: string | null;
};

export type DeleteSinalInput = {
  id: string;
};

export type ModelSinalFilterInput = {
  id?: ModelIDInput | null;
  name?: ModelStringInput | null;
  videos?: ModelStringInput | null;
  avatar?: ModelStringInput | null;
  and?: Array<ModelSinalFilterInput | null> | null;
  or?: Array<ModelSinalFilterInput | null> | null;
  not?: ModelSinalFilterInput | null;
};

export type ModelIDInput = {
  ne?: string | null;
  eq?: string | null;
  le?: string | null;
  lt?: string | null;
  ge?: string | null;
  gt?: string | null;
  contains?: string | null;
  notContains?: string | null;
  between?: Array<string | null> | null;
  beginsWith?: string | null;
  attributeExists?: boolean | null;
  attributeType?: ModelAttributeTypes | null;
  size?: ModelSizeInput | null;
};

export type ModelSinalConnection = {
  __typename: "ModelSinalConnection";
  items?: Array<Sinal | null> | null;
  nextToken?: string | null;
};

export type CreateSinalMutation = {
  __typename: "Sinal";
  id: string;
  name: string;
  videos: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

export type UpdateSinalMutation = {
  __typename: "Sinal";
  id: string;
  name: string;
  videos: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

export type DeleteSinalMutation = {
  __typename: "Sinal";
  id: string;
  name: string;
  videos: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

export type GetSinalQuery = {
  __typename: "Sinal";
  id: string;
  name: string;
  videos: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

export type ListSinalsQuery = {
  __typename: "ModelSinalConnection";
  items?: Array<{
    __typename: "Sinal";
    id: string;
    name: string;
    videos: string;
    avatar: string;
    createdAt: string;
    updatedAt: string;
  } | null> | null;
  nextToken?: string | null;
};

export type OnCreateSinalSubscription = {
  __typename: "Sinal";
  id: string;
  name: string;
  videos: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

export type OnUpdateSinalSubscription = {
  __typename: "Sinal";
  id: string;
  name: string;
  videos: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

export type OnDeleteSinalSubscription = {
  __typename: "Sinal";
  id: string;
  name: string;
  videos: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

@Injectable({
  providedIn: "root"
})
export class APIService {
  async CreateSinal(
    input: CreateSinalInput,
    condition?: ModelSinalConditionInput
  ): Promise<CreateSinalMutation> {
    const statement = `mutation CreateSinal($input: CreateSinalInput!, $condition: ModelSinalConditionInput) {
        createSinal(input: $input, condition: $condition) {
          __typename
          id
          name
          videos
          avatar
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {
      input
    };
    if (condition) {
      gqlAPIServiceArguments.condition = condition;
    }
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <CreateSinalMutation>response.data.createSinal;
  }
  async UpdateSinal(
    input: UpdateSinalInput,
    condition?: ModelSinalConditionInput
  ): Promise<UpdateSinalMutation> {
    const statement = `mutation UpdateSinal($input: UpdateSinalInput!, $condition: ModelSinalConditionInput) {
        updateSinal(input: $input, condition: $condition) {
          __typename
          id
          name
          videos
          avatar
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {
      input
    };
    if (condition) {
      gqlAPIServiceArguments.condition = condition;
    }
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <UpdateSinalMutation>response.data.updateSinal;
  }
  async DeleteSinal(
    input: DeleteSinalInput,
    condition?: ModelSinalConditionInput
  ): Promise<DeleteSinalMutation> {
    const statement = `mutation DeleteSinal($input: DeleteSinalInput!, $condition: ModelSinalConditionInput) {
        deleteSinal(input: $input, condition: $condition) {
          __typename
          id
          name
          videos
          avatar
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {
      input
    };
    if (condition) {
      gqlAPIServiceArguments.condition = condition;
    }
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <DeleteSinalMutation>response.data.deleteSinal;
  }
  async GetSinal(id: string): Promise<GetSinalQuery> {
    const statement = `query GetSinal($id: ID!) {
        getSinal(id: $id) {
          __typename
          id
          name
          videos
          avatar
          createdAt
          updatedAt
        }
      }`;
    const gqlAPIServiceArguments: any = {
      id
    };
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <GetSinalQuery>response.data.getSinal;
  }
  async ListSinals(
    filter?: ModelSinalFilterInput,
    limit?: number,
    nextToken?: string
  ): Promise<ListSinalsQuery> {
    const statement = `query ListSinals($filter: ModelSinalFilterInput, $limit: Int, $nextToken: String) {
        listSinals(filter: $filter, limit: $limit, nextToken: $nextToken) {
          __typename
          items {
            __typename
            id
            name
            videos
            avatar
            createdAt
            updatedAt
          }
          nextToken
        }
      }`;
    const gqlAPIServiceArguments: any = {};
    if (filter) {
      gqlAPIServiceArguments.filter = filter;
    }
    if (limit) {
      gqlAPIServiceArguments.limit = limit;
    }
    if (nextToken) {
      gqlAPIServiceArguments.nextToken = nextToken;
    }
    const response = (await API.graphql(
      graphqlOperation(statement, gqlAPIServiceArguments)
    )) as any;
    return <ListSinalsQuery>response.data.listSinals;
  }
  OnCreateSinalListener: Observable<
    SubscriptionResponse<OnCreateSinalSubscription>
  > = API.graphql(
    graphqlOperation(
      `subscription OnCreateSinal {
        onCreateSinal {
          __typename
          id
          name
          videos
          avatar
          createdAt
          updatedAt
        }
      }`
    )
  ) as Observable<SubscriptionResponse<OnCreateSinalSubscription>>;

  OnUpdateSinalListener: Observable<
    SubscriptionResponse<OnUpdateSinalSubscription>
  > = API.graphql(
    graphqlOperation(
      `subscription OnUpdateSinal {
        onUpdateSinal {
          __typename
          id
          name
          videos
          avatar
          createdAt
          updatedAt
        }
      }`
    )
  ) as Observable<SubscriptionResponse<OnUpdateSinalSubscription>>;

  OnDeleteSinalListener: Observable<
    SubscriptionResponse<OnDeleteSinalSubscription>
  > = API.graphql(
    graphqlOperation(
      `subscription OnDeleteSinal {
        onDeleteSinal {
          __typename
          id
          name
          videos
          avatar
          createdAt
          updatedAt
        }
      }`
    )
  ) as Observable<SubscriptionResponse<OnDeleteSinalSubscription>>;
}
