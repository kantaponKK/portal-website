export interface StandardResponse {
    message: string,
}

export interface GetUserProfileResponse extends StandardResponse {
    results: GetUserProfileInterface
}

export interface GetUserProfileInterface {
    enabled: boolean, 
    userData: UserData,
    documentsData: DocumentArrayInterface[],
    agencyData: AgencyData,
    coordinatorData: CoordinatorData
}

export interface CoordinatorData {
    id: string,
    user_id: string,
    first_name: string,
    last_name: string,
    citizen_id: string,
    email: string,
    phone_number: string
}

export interface AgencyData {
    id: string,
    agency_type: string,
    government_agency_name: string,
    private_agency_name: string,
    company_tax_id: string,
    phone_number: string,
    internal_contact_number: string
}

export interface UserData {
    id: string,
    credential_id: string,
    email: string,
    status: string,
    note: string,
    agency_id: string,
    first_name: string,
    last_name: string,
    citizen_id: string,
    phone_number: string,
    is_developer: boolean
    created_at: Date,
    updated_at: Date,
}

export interface DocumentArrayInterface {
    url: string,
    id: string,
    user_id: string,
    type: string,
    object_name: string,
    file_type: string,
    original_name: string,
    size: number,
    created_at: Date,
}