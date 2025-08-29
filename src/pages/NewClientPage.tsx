import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import ClientForm, { ClientFormData } from "@/components/clients/ClientForm";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthProvider";

const createClient = async ({ clientData, userId }: { clientData: ClientFormData, userId: string }) => {
  const { data, error } = await supabase
    .from("clients")
    .insert([{ ...clientData, sales_rep_id: userId }])
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export default function NewClientPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createClient,
    onSuccess: () => {
      toast({
        title: "Client created",
        description: "The new client has been added successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["clients", user?.id] });
      navigate("/clients");
    },
    onError: (error) => {
      toast({
        title: "Error creating client",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: ClientFormData) => {
    if (!user) {
        toast({ title: "Authentication Error", description: "You must be logged in to create a client.", variant: "destructive" });
        return;
    }
    mutation.mutate({ clientData: data, userId: user.id });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Add New Client</h1>
      </div>
      <ClientForm onSubmit={handleSubmit} isSubmitting={mutation.isPending} />
    </div>
  );
}
