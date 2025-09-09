import { Strategy, ExtractJwt } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // ✅ Đọc từ header
            ignoreExpiration: false,
            secretOrKey: 'my_super_secret_token_key', // ✅ Phải trùng với key ở JwtModule
        });
    }

    async validate(payload: any) {
        return { userId: payload.sub, username: payload.username };
    }
}
