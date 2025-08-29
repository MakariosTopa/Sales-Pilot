import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import ClientForm, { ClientFormData } from "@/components/clients/ClientForm";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthProvider";

const fetchClientById = async (id: string) => {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

const updateClient = async ({ id, clientData }: { id: string, clientData: ClientFormData }) => {
    const { data, error } = await supabase
        .from('clients')
        .update(clientData)
        .eq('id', id)
        .select();

    if (error) {
        throw new Error(error.message);
    }
    return data;
}

export default function EditClientPage() {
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

  const mutation = useMutation({
    mutationFn: updateClient,
    onSuccess: () => {
      toast({
        title: "Client updated",
        description: "The client details have been saved.",
      });
      queryClient.invalidateQueries({ queryKey: ["clients", user?.id] });
      queryClient.invalidateQueries({ queryKey: ["client", id] });
      navigate("/clients");
    },
    onError: (error) => {
      toast({
        title: "Error updating client",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: ClientFormData) => {
    mutation.mutate({ id: id!, clientData: data });
  };

  if (isLoading) return <div>Loading client details...</div>;
  if (error) return <div className="text-red-500">Error: {error.message}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Client</h1>
      </div>
      <ClientForm onSubmit={handleSubmit} isSubmitting={mutation.isPending} initialData={client} />
    </div>
  );
}
