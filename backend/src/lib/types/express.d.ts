import type {SystemRole} from "../../app/user/enums";

declare global {
    namespace Express {
        interface Request {
            correlationId?: string;
            user?: {
                userId: number;
                role: SystemRole;
                email: string;
            };
        }
    }
}

export {};
