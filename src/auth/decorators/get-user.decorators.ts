import { createParamDecorator, ExecutionContext, InternalServerErrorException } from "@nestjs/common";

export const GetUser = createParamDecorator(
    (data: string, ctx: ExecutionContext)=> {
        const req = ctx.switchToHttp().getRequest()
        const user = req.user

        if(!user)
            throw new InternalServerErrorException('User not found (request)')

        //Ternario: sino resivo la data, retorna todo el user, sino regresa el email
        return (!data) ? user : user[data]
    }
)