import type { NextFunction, Request, Response } from "express";
import {
  clearSessionCookie,
  getSessionUsername,
  setSessionCookie,
  verifyCredentials,
} from "../services/auth.service";

export function login(req: Request, res: Response) {
  const { username, password, remember } = req.body ?? {};
  if (typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Nama pengguna dan kata sandi wajib diisi." });
  }

  if (!verifyCredentials(username, password)) {
    return res.status(401).json({ message: "Nama pengguna atau kata sandi salah." });
  }

  setSessionCookie(res, username, remember === true);
  return res.json({ data: { username } });
}

export function me(req: Request, res: Response) {
  const username = getSessionUsername(req);
  if (!username) return res.status(401).json({ message: "Sesi login tidak valid." });
  return res.json({ data: { username } });
}

export function logout(_req: Request, res: Response) {
  clearSessionCookie(res);
  return res.status(204).send();
}

export function requireAuthentication(req: Request, res: Response, next: NextFunction) {
  if (!getSessionUsername(req)) {
    return res.status(401).json({ message: "Silakan login untuk melanjutkan." });
  }

  return next();
}
