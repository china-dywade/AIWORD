import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { UsersService } from '../users/users.service'
import * as bcrypt from 'bcryptjs'
import { CreateUserDto } from '../users/dto/create-user.dto'

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email)
    if (user && await bcrypt.compare(password, user.password)) {
      const { password: _, ...result } = user
      return result
    }
    return null
  }

  async login(user: any) {
    const payload = { 
      email: user.email, 
      sub: user.id,
      cefrLevel: user.cefrLevel
    }
    
    return {
      access_token: this.jwtService.sign(payload),
      refresh_token: this.jwtService.sign(payload, { expiresIn: '7d' }),
      user
    }
  }

  async register(createUserDto: CreateUserDto) {
    // 检查用户是否已存在
    const existingUser = await this.usersService.findByEmail(createUserDto.email)
    if (existingUser) {
      throw new UnauthorizedException('用户已存在')
    }

    // 密码加密
    const hashedPassword = await bcrypt.hash(createUserDto.password, 12)
    
    // 创建用户
    const user = await this.usersService.create({
      ...createUserDto,
      password: hashedPassword
    })

    const { password, ...result } = user
    return this.login(result)
  }

  async refreshToken(user: any) {
    const payload = { 
      email: user.email, 
      sub: user.id,
      cefrLevel: user.cefrLevel
    }
    
    return {
      access_token: this.jwtService.sign(payload),
      user
    }
  }

  async logout(userId: string) {
    // TODO: 实现token黑名单
    return { message: '退出登录成功' }
  }
}