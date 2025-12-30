import { Router } from "express";
import { sendToNELC } from "../services/nelc-client.service";

import { buildRegisteredStatement } from "../mappers/registered.mapper";
import { buildAttendedStatement } from "../mappers/attended.mapper";
import { buildCompletedStatement } from "../mappers/completed.mapper";
import { buildProgressedStatement } from "../mappers/progressed.mapper";
import { buildEarnedStatement } from "../mappers/earned.mapper";

const router = Router();

router.post("/registered", async (req, res) => {
  const stmt = buildRegisteredStatement(req.body);
  const resp = await sendToNELC(stmt);
  res.json({ success: true, nelcResponse: resp.data });
});

router.post("/attended", async (req, res) => {
  const stmt = buildAttendedStatement(req.body);
  const resp = await sendToNELC(stmt);
  res.json({ success: true, nelcResponse: resp.data });
});

router.post("/completed", async (req, res) => {
  const stmt = buildCompletedStatement(req.body);
  const resp = await sendToNELC(stmt);
  res.json({ success: true, nelcResponse: resp.data });
});

router.post("/progressed", async (req, res) => {
  const stmt = buildProgressedStatement(req.body);
  const resp = await sendToNELC(stmt);
  res.json({ success: true, nelcResponse: resp.data });
});

router.post("/earned", async (req, res) => {
  const stmt = buildEarnedStatement(req.body);
  const resp = await sendToNELC(stmt);
  res.json({ success: true, nelcResponse: resp.data });
});

export default router;
