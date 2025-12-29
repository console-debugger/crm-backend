import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities';
import { Repository } from 'typeorm';
import { RegisterDto } from '../auth/dto';
import { I18nService } from 'nestjs-i18n';
import { convertPasswordHash, throwHttpException } from 'src/common';

@Injectable()
export class UsersService {
    constructor(
        private readonly i18n: I18nService,
        @InjectRepository(UserEntity)
        private readonly userRepo: Repository<UserEntity>
    ) { }

    async createUser(userDto: RegisterDto) {
        const dataExist = await this.userRepo.findOne({ where: [{ username: userDto.username }, { email: userDto.email }, { mobile: userDto.mobile }] })
        if (dataExist) throwHttpException(this.i18n.t('locale.USER_ALREADY_EXIST'))

        const user = this.userRepo.create({
            ...userDto,
            password: await convertPasswordHash(userDto.password)
        })

        return this.userRepo.save(user)
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        return this.userRepo.findOne({ where: { email } })
    }

    async ensureUserExists(email: string): Promise<UserEntity | null> {
        const dataExist = await this.findByEmail(email)
        if (dataExist) return dataExist
        throw throwHttpException(this.i18n.t('locale.EMAIL_DOES_NOT_EXIST'))
    }
}
