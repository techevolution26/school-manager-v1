import { NextResponse } from 'next/server'


export async function GET(_req: Request, { params }: { params: { id: string } }) {
    const { id } = await params
    const mock = {
        primary: [{ id: 1, name: 'Alice' }, { id: 2, name: 'Ben' }],
        secondary: [{ id: 1, name: 'Charles' }, { id: 2, name: 'Diana' }],
        university: [{ id: 1, name: 'Eve' }, { id: 2, name: 'Frank' }],
    }
    return NextResponse.json(mock[id] ?? [])
}