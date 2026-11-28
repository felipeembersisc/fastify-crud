import Fastify, { FastifyRequest, FastifyReply } from "fastify";

const fastify = Fastify({
  logger: true,
});

const users = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Harry Potter" },
  { id: 3, name: "Frodo" },
];

fastify.get("/users", async () => {
  return { users };
});

fastify.post("/users", async (request: FastifyRequest, reply: FastifyReply) => {
  const newUser = request.body as { id: number; name: string };
  users.push(newUser);

  return reply.code(201).send({ users });
});

fastify.patch("/users/:id", async (request: FastifyRequest, reply: FastifyReply) => {
  const { id } = request.params as { id: string };

  users.map((user) => {
    if (user.id === Number.parseInt(id)) {
      user.name = "Papaleguas";
    }
  });

  return reply.code(200).send();
});

fastify.delete("/users/:id", async (request: FastifyRequest, reply: FastifyReply) => {
  const { id } = request.params as { id: string };

  const findedUser = users.findIndex((u) => u.id === Number.parseInt(id));
  users.splice(findedUser, 1);

  return reply.code(200).send();
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
