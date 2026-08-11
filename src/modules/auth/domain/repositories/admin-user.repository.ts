import { AdminUser } from '../entities/admin-user.entity';

export const ADMIN_USER_REPOSITORY = Symbol('ADMIN_USER_REPOSITORY');

/**
 * Port du domaine: la couche application dépend de cette abstraction,
 * jamais de Prisma directement.
 */
export interface AdminUserRepository {
  findByEmail(email: string): Promise<AdminUser | null>;
  findById(id: string): Promise<AdminUser | null>;
}
