import {NextFunction, Request, Response} from "express";
import {injectable, inject} from "tsyringe";
import {TOKENS} from "../../../lib/di/tokens";
import {requireUserId} from "../../../lib/auth/guard";
import {sendSuccess} from "../../../lib/http/response";
import {validateBody} from "../../../lib/validation/validate";
import {UserService} from "../service/user.service";
import {UpdateUserDTO} from "../dto/user.dto";

@injectable()
export class UserController {
    constructor(@inject(TOKENS.UserService) private readonly userService: UserService) {}

    getMe = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await this.userService.getByUserId(requireUserId(req));
            sendSuccess(res, user);
        } catch (err) {
            next(err);
        }
    }

    updateMe = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await validateBody(UpdateUserDTO, req.body);
            const user = await this.userService.updateProfile(requireUserId(req), data);
            sendSuccess(res, user);
        } catch (err) {
            next(err);
        }
    }
}
