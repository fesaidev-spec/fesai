import { ModelInit, MutableModel } from "@aws-amplify/datastore";
// @ts-ignore
import { LazyLoading, LazyLoadingDisabled } from "@aws-amplify/datastore";

type SinalMetaData = {
  readOnlyFields: 'createdAt' | 'updatedAt';
}

type EagerSinal = {
  readonly id: string;
  readonly name: string;
  readonly videos?: string[] | null;
  readonly avatar: string;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

type LazySinal = {
  readonly id: string;
  readonly name: string;
  readonly videos?: string[] | null;
  readonly avatar: string;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

export declare type Sinal = LazyLoading extends LazyLoadingDisabled ? EagerSinal : LazySinal

export declare const Sinal: (new (init: ModelInit<Sinal, SinalMetaData>) => Sinal) & {
  copyOf(source: Sinal, mutator: (draft: MutableModel<Sinal, SinalMetaData>) => MutableModel<Sinal, SinalMetaData> | void): Sinal;
}