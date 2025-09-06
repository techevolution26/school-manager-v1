//src/app/api/auth/login/route.ts
import { NextResponse } from 'next/server'


export async function POST(req: Request) {
    try {
        const body = await req.json()
        const username = body.username ?? 'dev-user'
        const tenant = body.tenant ?? 'primary'
        const role = body.role ?? 'admin'


        const user = { username, tenant, role }


        const res = NextResponse.json({ ok: true, user })


        // setting a mock httpOnly token cookie that server-side pages could read
        res.cookies.set('token', 'mock-token', { httpOnly: true, path: '/', sameSite: 'lax' })
        // also set a readable cookie with the tenant so middleware can pick it up easily in examples
        res.cookies.set('tenant', tenant, { path: '/', sameSite: 'lax' })


        return res
    } catch (err) {
        return NextResponse.json({ ok: false, message: 'invalid body' }, { status: 400 })
    }
}