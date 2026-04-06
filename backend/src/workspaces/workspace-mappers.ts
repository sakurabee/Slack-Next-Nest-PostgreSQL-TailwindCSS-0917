export function mapMember(m: any) {
    return {
        id: m.id,
        name: m.name,
        display_name: m.display_name,
        email: m.email,
        avatar: m.avatar,
        status: m.status,
    };
}

export function mapWorkspace(w: any) {
    return {
        id: w.id,
        name: w.name,
        avatar: w.avatar,
        creator_id: w.creator?.id ?? w.creator_id,
        creator_email: w.creator?.email ?? null,
        creator_name: w.creator?.display_name ?? w.creator?.name ?? null,
        memberCount: (w.members ?? []).length,
        members: (w.members ?? []).map(mapMember),
        created_at: w.created_at,
    };
}
