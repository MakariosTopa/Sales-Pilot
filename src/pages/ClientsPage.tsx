import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthProvider";
import { Database } from "@/types/supabase";

type Client = Database["public"]["Tables"]["clients"]["Row"];

const fetchClients = async (userId: string) => {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("sales_rep_id", userId);

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

const columns: ColumnDef<Client>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
        const status = row.getValue("status") as string;
        // Here you could add colored badges based on status
        return <span className="capitalize">{status}</span>
    }
  },
  {
    accessorKey: "governorate",
    header: "Governorate",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const client = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(client.id.toString())}
            >
              Copy client ID
            </DropdownMenuItem>
            <DropdownMenuItem>
                <Link to={`/clients/${client.id}`}>View details</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
                <Link to={`/clients/${client.id}/edit`}>Edit client</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function ClientsPage() {
  const { user } = useAuth();
  const { data: clients, isLoading, error } = useQuery<Client[]>({
    queryKey: ["clients", user?.id],
    queryFn: () => fetchClients(user!.id),
    enabled: !!user,
  });

  if (isLoading) {
    // TODO: Create a proper skeleton loader
    return <div>Loading clients...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error fetching clients: {error.message}</div>;
  }

  if (!clients || clients.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-full">
            <h2 className="text-xl font-semibold mb-2">No clients found</h2>
            <p className="text-muted-foreground mb-4">Get started by adding your first client.</p>
            <Button asChild>
                <Link to="/clients/new">Add New Client</Link>
            </Button>
        </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Clients</h1>
        <Button asChild>
          <Link to="/clients/new">Add New Client</Link>
        </Button>
      </div>
      <DataTable columns={columns} data={clients} />
    </div>
  );
}
