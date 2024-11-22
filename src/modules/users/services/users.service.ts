import { EntityManager, EntityRepository } from '@mikro-orm/mysql';
import { UserCreateDto, UserUpdateDto } from '@modules/users/dto';
import { InjectRepository } from '@mikro-orm/nestjs';
import { User } from '@modules/users/entities';
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: EntityRepository<User>,
    private readonly em: EntityManager,
  ) {}

  public async findAll(): Promise<User[]> {
    return this.userRepo.findAll();
  }

  public async create(body: UserCreateDto): Promise<void> {
    const hashesPassword = await bcrypt.hash(body.password, 10);

    const newUser = this.userRepo.create({
      ...body,
      password: hashesPassword,
    });

    await this.em.persistAndFlush(newUser);
  }

  public findById(id: string): Promise<User> {
    return this.userRepo.findOne({ id });
  }

  public findByEmail(email: string): Promise<User> {
    return this.userRepo.findOne({ email });
  }

  public async update(id: string, updateData: UserUpdateDto): Promise<User> {
    const user = await this.findById(id);

    this.userRepo.assign(user, updateData);
    await this.em.persistAndFlush(user);
    return user;
  }

  public async delete(id: string): Promise<User> {
    const user = await this.findById(id);
    await this.em.removeAndFlush(user);
    return user;
  }
}
