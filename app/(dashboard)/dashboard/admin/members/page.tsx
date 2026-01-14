import { getMembersAdmin } from "@/app/actions/members";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { BeltRankSelect } from "@/components/features/admin/BeltRankSelect";

export default async function AdminMembersPage() {
    const members = await getMembersAdmin();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-black italic uppercase">Team <span className="text-primary">Roster</span></h1>
                    <p className="text-muted-foreground">Manage members and belt rankings.</p>
                </div>
            </div>

            <div className="border border-border rounded-lg overflow-hidden bg-card/50">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-muted/50">
                            <TableHead className="w-[80px]">Avatar</TableHead>
                            <TableHead className="font-bold uppercase">Name</TableHead>
                            <TableHead className="font-bold uppercase">Role</TableHead>
                            <TableHead className="font-bold uppercase">Belt Rank</TableHead>
                            <TableHead className="text-center font-bold uppercase">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {members.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    No members found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            members.map((member: any) => (
                                <TableRow key={member.id} className="hover:bg-muted/50">
                                    <TableCell>
                                        <Avatar className="h-10 w-10 border border-border">
                                            <AvatarImage src={member.avatar_url} />
                                            <AvatarFallback>{member.full_name?.[0] || "U"}</AvatarFallback>
                                        </Avatar>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-bold">{member.full_name || "Unknown"}</span>
                                            <span className="text-xs text-muted-foreground">{member.email}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="capitalize">{member.role}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <BeltRankSelect userId={member.id} currentRank={member.belt_rank} />
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {member.subscriptions || member.subscription ? (
                                            <Badge className={
                                                (member.subscription?.status === 'active' || member.subscriptions?.[0]?.status === 'active')
                                                    ? "bg-green-600 hover:bg-green-700"
                                                    : "bg-yellow-600 hover:bg-yellow-700"
                                            }>
                                                {(member.subscription?.status || member.subscriptions?.[0]?.status).replace('_', ' ')}
                                            </Badge>
                                        ) : (
                                            <Badge variant="secondary">No Plan</Badge>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
