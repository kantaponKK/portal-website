const res = {
    "message": "get user",
    "results": {
        "enabled": true,
        "userData": {
            "id": "e7b96737-1178-43b0-afc8-cdcdb62cb772",
            "credential_id": "9daf0600-6398-494c-bfa0-8aa555e7d6ff",
            "email": "test.07@gmail.com",
            "status": "active",
            "note": "",
            "agency_id": "cac02fb0-a907-43d0-a40d-8a3159b849e9",
            "first_name": "firstName",
            "last_name": "lastName",
            "citizen_id": "5878518534307",
            "phone_number": "2885731480",
            "is_developer": false,
            "created_at": "2025-03-24T19:59:00.664Z",
            "updated_at": "2025-03-24T12:59:00.472Z"
        },
        "agencyData": {
            "id": "cac02fb0-a907-43d0-a40d-8a3159b849e9",
            "agency_type": "private_company",
            "government_agency_name": null,
            "private_agency_name": "privateAgencyName",
            "company_tax_id": "companyTaxId",
            "phone_number": "4057350380",
            "internal_contact_number": "4413"
        },
        "coordinatorData": {
            "id": "f0bb6ef4-8104-4f52-89e0-5562787a26fc",
            "user_id": "e7b96737-1178-43b0-afc8-cdcdb62cb772",
            "first_name": "coordinatorName",
            "last_name": "lastName",
            "citizen_id": "2945420149054",
            "email": "testcoor.01@gmail.com",
            "phone_number": "9689948043"
        },
        "documentsData": [
            {
                "url": "http://localhost:30001/documents/25-03-2025_02%3A58%3A51_ba239610-347e-4bbd-a512-12c20ab3b189.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio%2F20250325%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250325T082352Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=234f23183a407051417ffc9b6e004264468f0589cf0baa53f728a966eb774a9c",
                "id": "838f1d41-b214-4bc1-abdf-c1fa2642fdf4",
                "user_id": "e7b96737-1178-43b0-afc8-cdcdb62cb772",
                "type": "apiAccessRequest",
                "object_name": "25-03-2025_02:58:51_ba239610-347e-4bbd-a512-12c20ab3b189.pdf",
                "file_type": "pdf",
                "original_name": "inverterDocs.pdf",
                "size": "16878",
                "created_at": "2025-03-24T19:58:52.006Z"
            },
            {
                "url": "http://localhost:30001/documents/25-03-2025_02%3A58%3A52_0256f03c-b5c9-4711-ab70-1967e4877ddf.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio%2F20250325%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250325T082352Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=29252c221011f9a9c696eabd3e4d635bb323969d88fd7f1b1e6f8df36bbbf9de",
                "id": "3ddaf5d8-6e60-4da9-8962-e40f627189da",
                "user_id": "e7b96737-1178-43b0-afc8-cdcdb62cb772",
                "type": "companyRegistrationCertificateSignedAndStamped",
                "object_name": "25-03-2025_02:58:52_0256f03c-b5c9-4711-ab70-1967e4877ddf.pdf",
                "file_type": "pdf",
                "original_name": "housePhoto.pdf",
                "size": "16878",
                "created_at": "2025-03-24T19:58:52.029Z"
            },
            {
                "url": "http://localhost:30001/documents/25-03-2025_02%3A58%3A52_62ffc617-94f5-478c-beca-e763bd5659ff.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio%2F20250325%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250325T082352Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=e8ce5d2eb6b58194f4bb8aeda3d48a9406c3c58b604592fe30a5fd6f0e8df839",
                "id": "42bd2680-5af1-46bb-b929-df04676c2363",
                "user_id": "e7b96737-1178-43b0-afc8-cdcdb62cb772",
                "type": "companyRepresentativeCertificatePowerOfAttorney",
                "object_name": "25-03-2025_02:58:52_62ffc617-94f5-478c-beca-e763bd5659ff.pdf",
                "file_type": "pdf",
                "original_name": "idCardCopy.pdf",
                "size": "16878",
                "created_at": "2025-03-24T19:58:52.047Z"
            },
            {
                "url": "http://localhost:30001/documents/25-03-2025_02%3A58%3A52_bd36c01b-f647-45b9-810f-f483d8dd2014.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio%2F20250325%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250325T082352Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=841c65a0cf9d705eb6d54d234dec615f7c10ec320c5bd993dd6a9e5e77eb040a",
                "id": "31f5dabf-e427-4469-9904-50fe06555b0b",
                "user_id": "e7b96737-1178-43b0-afc8-cdcdb62cb772",
                "type": "companyRepresentativeCertificatePowerOfAttorney",
                "object_name": "25-03-2025_02:58:52_bd36c01b-f647-45b9-810f-f483d8dd2014.pdf",
                "file_type": "pdf",
                "original_name": "idCardCopy.pdf",
                "size": "16878",
                "created_at": "2025-03-24T19:58:52.065Z"
            },
            {
                "url": "http://localhost:30001/documents/25-03-2025_02%3A58%3A52_02d4a78c-ec84-4dca-b9ea-7982d2d6dac5.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio%2F20250325%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250325T082352Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=3b35e44d68ac35aa18efc12a11b5bc00831a3d293e6a6527384d539707927e7c",
                "id": "4c6c7fbc-9f02-43f9-ac61-e71852f7c8ef",
                "user_id": "e7b96737-1178-43b0-afc8-cdcdb62cb772",
                "type": "companyRegistrationForm20",
                "object_name": "25-03-2025_02:58:52_02d4a78c-ec84-4dca-b9ea-7982d2d6dac5.pdf",
                "file_type": "pdf",
                "original_name": "idCardCopy.pdf",
                "size": "16878",
                "created_at": "2025-03-24T19:58:52.083Z"
            },
            {
                "url": "http://localhost:30001/documents/25-03-2025_02%3A58%3A52_7b17fc51-442e-425a-bdb9-be21a9d651bf.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio%2F20250325%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250325T082352Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=6a14eb5fda38c159fb536ec3f7d616b5694b9ec1ce4268a28ac5a9417ddca56a",
                "id": "d7a1be60-2370-4d5b-be55-e502f89aa15c",
                "user_id": "e7b96737-1178-43b0-afc8-cdcdb62cb772",
                "type": "approvalByDcpForApiUsage",
                "object_name": "25-03-2025_02:58:52_7b17fc51-442e-425a-bdb9-be21a9d651bf.pdf",
                "file_type": "pdf",
                "original_name": "inverterDocs.pdf",
                "size": "16878",
                "created_at": "2025-03-24T19:58:52.153Z"
            }
        ]
    }
}