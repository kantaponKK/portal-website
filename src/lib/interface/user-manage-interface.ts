export interface UserInfoLogRespond {
    id: string,
    firstName: string,
    lastName: string,
    agency: string,
    idCardNumber: string,
    phoneNumber: string,
    email: string,
    createAt: Date,
    status: string,
}

export interface UserInfoRespond {
    id: string,
    firstName: string,
    lastName: string,
    agency: string,
    idCardNumber: string,
    phoneNumber: string,
    email: string,
    createAt: Date,
    status: string,
}

export interface UsermanageAllRequest {
    take: number;
    skip: number;
    sort: unknown;
    bodyfilter: unknown;
}

export interface UsermanageDetailRequest {
    id: string
}

export interface UsermanageLogRequestResponse {
    results: {
        total: number;
        users: UserInfoLogRespond[];
    };
}

export interface UsermanageRequestResponse {
    results: UserInfoRespond;
}

const mockresponse: UserInfoLogRespond[] = [
    {
        id: "_id",
        firstName: "firstName",
        lastName: "lastName",
        agency: "agency",
        idCardNumber: "1234567890123",
        phoneNumber: "0912345678",
        email: "user@email.com",
        createAt: new Date(),
        status: "active",
    },
    {
        id: "_id",
        firstName: "firstName",
        lastName: "lastName",
        agency: "agency",
        idCardNumber: "1234567890123",
        phoneNumber: "0912345678",
        email: "user@email.com",
        createAt: new Date(),
        status: "active",
    },
    {
        id: "_id",
        firstName: "firstName",
        lastName: "lastName",
        agency: "agency",
        idCardNumber: "1234567890123",
        phoneNumber: "0912345678",
        email: "user@email.com",
        createAt: new Date(),
        status: "active",
    },
    {
        id: "_id",
        firstName: "firstName",
        lastName: "lastName",
        agency: "agency",
        idCardNumber: "1234567890123",
        phoneNumber: "0912345678",
        email: "user@email.com",
        createAt: new Date(),
        status: "active",
    },
    {
        id: "_id",
        firstName: "firstName",
        lastName: "lastName",
        agency: "agency",
        idCardNumber: "1234567890123",
        phoneNumber: "0912345678",
        email: "user@email.com",
        createAt: new Date(),
        status: "active",
    },
];
