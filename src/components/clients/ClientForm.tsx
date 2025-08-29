import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { Database } from "@/types/supabase";
import { client_status, egyptian_governorate } from '@/lib/enums'; // I will create this enum file

type Client = Database["public"]["Tables"]["clients"]["Row"];
export type ClientFormData = Omit<Client, "id" | "created_at" | "updated_at" | "sales_rep_id">;

interface ClientFormProps {
  onSubmit: (data: ClientFormData) => void;
  initialData?: Client;
  isSubmitting: boolean;
}

const clientSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  governorate: z.enum(egyptian_governorate),
  status: z.enum(client_status),
  gps_lat: z.number().nullable(),
  gps_lon: z.number().nullable(),
});


export default function ClientForm({ onSubmit, initialData, isSubmitting }: ClientFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      ...initialData,
      gps_lat: initialData?.gps_lat ?? null,
      gps_lon: initialData?.gps_lon ?? null,
    } || {
      status: 'active',
      gps_lat: null,
      gps_lon: null,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-lg mx-auto">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
        <Input id="name" {...register("name")} />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="address" className="block text-sm font-medium mb-1">Address</label>
        <Input id="address" {...register("address")} />
        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
      </div>
      <div>
        <label htmlFor="governorate" className="block text-sm font-medium mb-1">Governorate</label>
        <Controller
            name="governorate"
            control={control}
            render={({ field }) => (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a governorate" />
                    </SelectTrigger>
                    <SelectContent>
                        {egyptian_governorate.map(gov => <SelectItem key={gov} value={gov}>{gov}</SelectItem>)}
                    </SelectContent>
                </Select>
            )}
        />
        {errors.governorate && <p className="text-red-500 text-xs mt-1">{errors.governorate.message}</p>}
      </div>
      <div>
        <label htmlFor="status" className="block text-sm font-medium mb-1">Status</label>
        <Controller
            name="status"
            control={control}
            render={({ field }) => (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                    <SelectContent>
                        {client_status.map(stat => <SelectItem key={stat} value={stat}>{stat}</SelectItem>)}
                    </SelectContent>
                </Select>
            )}
        />
        {errors.status && <p className="text-red-500 text-xs mt-1">{errors.status.message}</p>}
      </div>
      {/* GPS fields are optional and can be improved later with a map picker */}
      <div>
        <label htmlFor="gps_lat" className="block text-sm font-medium mb-1">GPS Latitude (Optional)</label>
        <Input id="gps_lat" type="number" step="any" {...register("gps_lat", { valueAsNumber: true })} />
        {errors.gps_lat && <p className="text-red-500 text-xs mt-1">{errors.gps_lat.message}</p>}
      </div>
      <div>
        <label htmlFor="gps_lon" className="block text-sm font-medium mb-1">GPS Longitude (Optional)</label>
        <Input id="gps_lon" type="number" step="any" {...register("gps_lon", { valueAsNumber: true })} />
        {errors.gps_lon && <p className="text-red-500 text-xs mt-1">{errors.gps_lon.message}</p>}
      </div>
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Client"}
      </Button>
    </form>
  );
}
