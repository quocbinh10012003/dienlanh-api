// jwt-auth.guard.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';


@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    handleRequest(err, user, info, context) {
        const request = context.switchToHttp().getRequest();

        // Lấy token từ cookie thay vì header
        const token = request.cookies?.token;

        if (!token) {
            throw err || new UnauthorizedException('Token không hợp lệ hoặc thiếu');
        }

        return user;
    }
}
