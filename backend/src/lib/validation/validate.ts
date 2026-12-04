import {plainToInstance} from "class-transformer";
import {validate, ValidationError as ClassValidatorError} from "class-validator";
import {ValidationError} from "../error/AppError";

interface FieldError {
    field: string;
    messages: string[];
}

function flatten(errors: ClassValidatorError[], parent = ""): FieldError[] {
    return errors.flatMap((error) => {
        const field = parent ? `${parent}.${error.property}` : error.property;
        const own = error.constraints ? [{field, messages: Object.values(error.constraints)}] : [];
        return [...own, ...flatten(error.children ?? [], field)];
    });
}

/** Validates and strips unknown properties from an untrusted request body. */
export async function validateBody<T extends object>(cls: new () => T, body: unknown): Promise<T> {
    const instance = plainToInstance(cls, body ?? {});
    const errors = await validate(instance, {whitelist: true, forbidNonWhitelisted: true});

    if (errors.length > 0) {
        throw new ValidationError("Request validation failed", flatten(errors));
    }
    return instance;
}
