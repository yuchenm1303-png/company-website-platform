import Fastify from "fastify";
import cors from "@fastify/cors";
import { z } from "zod";

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });

const appointmentSchema = z.object({
  visitorName: z.string().min(2).max(50),
  mobile: z.string().min(7).max(20),
  hostName: z.string().min(2).max(50),
  visitReason: z.string().min(2).max(300),
  scheduledAt: z.string().datetime()
});

app.get("/health", async () => ({ status: "ok", service: "company-platform-api", timestamp: new Date().toISOString() }));

app.get("/api/v1/site", async () => ({
  companyName: "企业名称",
  navigation: ["关于我们", "产业与服务", "专业优势", "新闻中心", "联系我们"]
}));

app.post("/api/v1/appointments", async (request, reply) => {
  const result = appointmentSchema.safeParse(request.body);
  if (!result.success) return reply.code(400).send({ message: "预约信息格式不正确", errors: result.error.flatten() });

  return reply.code(201).send({
    id: crypto.randomUUID(),
    status: "pending",
    message: "预约申请已提交，等待审批",
    data: result.data
  });
});

const port = Number(process.env.API_PORT ?? 4000);
await app.listen({ port, host: "0.0.0.0" });
