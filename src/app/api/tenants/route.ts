import { NextResponse } from 'next/server'


const tenants = [
    { id: 'primary', name: 'Primary School' },
    { id: 'secondary', name: 'Secondary School' },
    { id: 'university', name: 'University' },
]


export async function GET() {
    return NextResponse.json(tenants)
}