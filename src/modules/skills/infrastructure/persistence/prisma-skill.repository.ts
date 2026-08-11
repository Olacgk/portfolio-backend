import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/infrastructure/prisma/prisma.service';
import { Paginated } from '../../../../shared/domain/repository.interface';
import { Skill } from '../../domain/entities/skill.entity';
import {
  CreateSkillProps,
  ListSkillsParams,
  SkillRepository,
  UpdateSkillProps,
} from '../../domain/repositories/skill.repository';
import { SkillMapper } from './skill.mapper';

@Injectable()
export class PrismaSkillRepository implements SkillRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(props: CreateSkillProps): Promise<Skill> {
    const record = await this.prisma.skill.create({
      data: {
        name: props.name,
        category: props.category,
        level: props.level ?? 1,
        iconUrl: props.iconUrl,
      },
    });
    return SkillMapper.toDomain(record);
  }

  async update(id: string, props: UpdateSkillProps): Promise<Skill> {
    const record = await this.prisma.skill.update({
      where: { id },
      data: {
        name: props.name,
        category: props.category,
        level: props.level,
        iconUrl: props.iconUrl,
      },
    });
    return SkillMapper.toDomain(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.skill.delete({ where: { id } });
  }

  async findById(id: string): Promise<Skill | null> {
    const record = await this.prisma.skill.findUnique({ where: { id } });
    return record ? SkillMapper.toDomain(record) : null;
  }

  async findByName(name: string): Promise<Skill | null> {
    const record = await this.prisma.skill.findUnique({ where: { name } });
    return record ? SkillMapper.toDomain(record) : null;
  }

  async findAll(params: ListSkillsParams): Promise<Paginated<Skill>> {
    const where = params.category !== undefined ? { category: params.category } : {};

    const [records, total] = await this.prisma.$transaction([
      this.prisma.skill.findMany({
        where,
        skip: (params.page - 1) * params.limit,
        take: params.limit,
        orderBy: [{ category: 'asc' }, { name: 'asc' }],
      }),
      this.prisma.skill.count({ where }),
    ]);

    return {
      items: records.map(SkillMapper.toDomain),
      total,
      page: params.page,
      limit: params.limit,
    };
  }
}
