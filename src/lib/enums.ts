export const egyptian_governorate = [
    'Cairo', 'Giza', 'Alexandria', 'Dakahlia', 'Red Sea', 'Beheira', 'Faiyum',
    'Gharbia', 'Ismailia', 'Menofia', 'Minya', 'Qaliubiya', 'New Valley',
    'Suez', 'Aswan', 'Assiut', 'Beni Suef', 'Port Said', 'Damietta', 'Sharkia',
    'Sohag', 'Kafr El Sheikh', 'Matrouh', 'Luxor', 'Qena', 'North Sinai', 'South Sinai'
] as const;

export const client_status = ['active', 'inactive', 'prospect'] as const;

export const order_status = ['pending', 'confirmed', 'in_transit', 'delivered', 'cancelled'] as const;

export const payment_method = ['cash', 'bank_transfer', 'cheque'] as const;

export const visit_status = ['planned', 'completed', 'cancelled'] as const;

export const user_role = ['sales_rep', 'manager', 'admin'] as const;
