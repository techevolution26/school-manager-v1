// src/msw/handlers.ts
import { rest } from 'msw'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || '/api'

export const handlers = [
  rest.get(`${API_BASE}/tenants`, (req, res, ctx) => {
    return res(
      ctx.json([
        { id: 'primary', name: 'Primary School' },
        { id: 'secondary', name: 'Secondary School' },
        { id: 'university', name: 'University' },
      ])
    )
  }),

  rest.post(`${API_BASE}/auth/login`, async (req, res, ctx) => {
    const body = await req.json()
    const username = body?.username ?? 'dev-user'
    const tenant = body?.tenant ?? 'primary'
    const role = body?.role ?? 'admin'
    return res(
      ctx.cookie('token', 'mock-token'),
      ctx.cookie('tenant', tenant),
      ctx.json({ ok: true, user: { username, tenant, role } })
    )
  }),

  rest.post(`${API_BASE}/auth/logout`, (_req, res, ctx) => {
    return res(ctx.cookie('token', ''), ctx.cookie('tenant', ''), ctx.json({ ok: true }))
  }),
]
