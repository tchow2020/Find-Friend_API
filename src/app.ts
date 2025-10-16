import fastify from "fastify";
import { env } from "./env";
import { ZodError } from "node_modules/zod/v4/classic/index.cjs";
import { orgRoutes } from "./http/controllers/org/routes";
import fastifyJwt from "@fastify/jwt";
import { PetRoutes } from "./http/controllers/pet/routes";

export const app = fastify();

app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
    sign: {
        expiresIn: '10m',
    }
})

app.register(orgRoutes);
app.register(PetRoutes);

app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ZodError) {
        return reply.status(400).send({
            message: 'Validation error', issue: error.format(),
        })
    }

    if (env.NODE_ENV !== 'prod') {
        console.error(error)
    } else {
        // TODO: Here we should log to a external tool like DataDog/NewRelic/Sentry
    }

    return reply.status(500).send({
        message: 'Internal server error'
    })
})