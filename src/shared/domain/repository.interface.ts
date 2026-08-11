export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

/**
 * Port implémenté par la couche infrastructure (Prisma, ...).
 * La couche application ne dépend que de cette interface, jamais d'un détail technique.
 */
export interface BaseRepository<T, CreateProps, UpdateProps> {
  create(props: CreateProps): Promise<T>;
  update(id: string, props: UpdateProps): Promise<T>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<T | null>;
  findAll(params: PaginationParams): Promise<Paginated<T>>;
}
