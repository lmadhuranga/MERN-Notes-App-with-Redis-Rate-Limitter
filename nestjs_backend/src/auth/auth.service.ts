import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import * as jwt from 'jsonwebtoken';
import { Model } from 'mongoose';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { User } from './schemas/user.schema';

interface TokenResponse {
  token: string;
  user: { id: string; email: string };
}

@Injectable()
export class AuthService {
  private readonly jwtSecret: string;
  private readonly jwtExpiresIn: string;

  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    configService: ConfigService,
  ) {
    this.jwtSecret = configService.get<string>('JWT_SECRET');
    this.jwtExpiresIn = configService.get<string>('JWT_EXPIRES_IN') || '1d';
  }

  private signToken(userId: string): string {
    return jwt.sign({ id: userId }, this.jwtSecret, { expiresIn: this.jwtExpiresIn });
  }

  async register(registerDto: RegisterDto): Promise<TokenResponse> {
    const existing = await this.userModel.findOne({ email: registerDto.email });
    if (existing) {
      throw new ConflictException('Email already in use');
    }

    const user = await this.userModel.create(registerDto);
    const token = this.signToken(user._id.toString());
    return { token, user: { id: user._id.toString(), email: user.email } };
  }

  async login(loginDto: LoginDto): Promise<TokenResponse> {
    const user = await this.userModel.findOne({ email: loginDto.email });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await user.comparePassword(loginDto.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.signToken(user._id.toString());
    return { token, user: { id: user._id.toString(), email: user.email } };
  }
}
