import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams, Link } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"; // I need to create this Card component
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/AlertDialog";
import { useAuth } from "@/contexts/AuthProvider";

const fetchClientById = async (id: string) => {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
};

const deleteClient = async (id: string) => {
  const { error } = await supabase.from("clients").delete().eq("id", id);
  if (error) throw new Error(error.message);
};

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: client, isLoading, error } = useQuery({
    queryKey: ["client", id],
    queryFn: () => fetchClientById(id!),
    enabled: !!id,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteClient,
    onSuccess: () => {
      toast({ title: "Client deleted", description: "The client has been successfully deleted." });
      queryClient.invalidateQueries({ queryKey: ["clients", user?.id] });
      navigate("/clients");
    },
    onError: (error) => {
      toast({ title: "Error deleting client", description: error.message, variant: "destructive" });
    },
  });

  if (isLoading) return <div>Loading client details...</div>;
  if (error) return <div className="text-red-500">Error: {error.message}</div>;
  if (!client) return <div>Client not found.</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Client Details</h1>
        <div className="space-x-2">
            <Button asChild variant="outline">
                <Link to={`/clients/${client.id}/edit`}>Edit</Link>
            </Button>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive">Delete</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete this client and all their associated data.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteMutation.mutate(id!)}>
                            Yes, delete client
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{client.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <p className="font-semibold">Status</p>
                <p className="capitalize">{client.status}</p>
            </div>
            <div>
                <p className="font-semibold">Address</p>
                <p>{client.address}</p>
            </div>
            <div>
                <p className="font-semibold">Governorate</p>
                <p>{client.governorate}</p>
            </div>
            {client.gps_lat && client.gps_lon && (
                <div>
                    <p className="font-semibold">GPS Location</p>
                    <p>Lat: {client.gps_lat}, Lon: {client.gps_lon}</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
