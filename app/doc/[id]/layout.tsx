import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import React from 'react'
import RoomProvider from '../../../components/RoomProvider';

async function DocLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
    const { id } = await params
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in")
    }

    return (
        <RoomProvider roomId={id}>{children}</RoomProvider>
    )
}

export default DocLayout