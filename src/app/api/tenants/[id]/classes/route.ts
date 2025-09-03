import { NextResponse } from 'next/server'


export async function GET(_req: Request, { params }: { params: { id: string } }) {
    const { id } = await params
    const mock = {
        primary: [{ id: 1, name: 'P1' }, { id: 2, name: 'P2' }],
        secondary: [{ id: 1, name: 'Form 1' }, { id: 2, name: 'Form 2' }],
        university: [{ id: 1, name: 'Year 1' }, { id: 2, name: 'Year 2' }],
    }
    return NextResponse.json(mock[id] ?? [])
}