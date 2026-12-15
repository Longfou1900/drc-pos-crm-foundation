import { Body, Controller, Get, HttpCode, Post, Req, Res } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Response } from 'express';
import { CurrentUser, AuthUser, Public, ReqMeta } from '../../common/decorators';
import { AuthService } from './auth.service';
import { EmailDto, LoginDto, RegisterDto, ResetPasswordDto, TokenDto } from './dto/auth.dto';

const COOKIE = 'refresh_token';
const cookieOpts = () => ({
  httpOnly: true, secure: process.env.COOKIE_SECURE === 'true', sameSite: 'lax' as const,
  path: '/api/v1/auth', maxAge: Number(process.env.REFRESH_TTL_DAYS ?? 14) * 86400e3,
});

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Public() @Post('register') @Throttle({ default: { limit: 5, ttl: 60_000 } })
  register(@Body() dto: RegisterDto, @ReqMeta() meta: any) { return this.auth.register(dto, meta); }

  @Public() @Post('verify-email') @HttpCode(200)
  verify(@Body() dto: TokenDto) { return this.auth.verifyEmail(dto.token); }

  @Public() @Post('login') @HttpCode(200) @Throttle({ default: { limit: 10, ttl: 60_000 } })
  async login(@Body() dto: LoginDto, @ReqMeta() meta: any, @Res({ passthrough: true }) res: Response) {
    const { accessToken, refresh } = await this.auth.login(dto.email, dto.password, meta);
    res.cookie(COOKIE, refresh, cookieOpts());
    return { accessToken };
  }

  @Public() @Post('refresh') @HttpCode(200)
  async refresh(@Req() req: any, @ReqMeta() meta: any, @Res({ passthrough: true }) res: Response) {
    // CSRF: cookie endpoint requires same allowed Origin
    const origin = req.headers.origin;
    if (origin && origin !== process.env.WEB_ORIGIN) { res.status(403); return { message: 'Bad origin' }; }
    const { accessToken, refresh } = await this.auth.refresh(req.cookies?.[COOKIE], meta);
    res.cookie(COOKIE, refresh, cookieOpts());
    return { accessToken };
  }

  @Post('logout') @HttpCode(204)
  async logout(@Req() req: any, @CurrentUser() u: AuthUser, @ReqMeta() meta: any, @Res({ passthrough: true }) res: Response) {
    await this.auth.logout(req.cookies?.[COOKIE], u.id, meta);
    res.clearCookie(COOKIE, { path: '/api/v1/auth' });
  }

  @Public() @Post('forgot-password') @HttpCode(200) @Throttle({ default: { limit: 3, ttl: 60_000 } })
  forgot(@Body() dto: EmailDto) { return this.auth.requestPasswordReset(dto.email); }

  @Public() @Post('reset-password') @HttpCode(200)
  reset(@Body() dto: ResetPasswordDto) { return this.auth.resetPassword(dto.token, dto.password); }

  @Get('me') me(@CurrentUser() u: AuthUser) { return this.auth.me(u.id); }
}
